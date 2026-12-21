/* ==========================================================================
   NutriTrack — API Layer & Local Persistence
   Ready for live Google Apps Script (POST text/plain CORS-safe requests)
   while automatically falling back to localStorage demo backend when
   GAS_WEB_APP_URL is empty.
   ========================================================================== */

window.NT_API = (function () {
  const STATE_KEY = 'nt_state_v2';

  function loadState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.user && Array.isArray(parsed.foods)) return parsed;
      }
    } catch (_) {}
    const fresh = window.NT_SEED.createDefaultState();
    saveState(fresh);
    return fresh;
  }

  function saveState(state) {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch (_) {}
    return state;
  }

  function resetState() {
    const fresh = window.NT_SEED.createDefaultState();
    saveState(fresh);
    return fresh;
  }

  function isLiveGAS() {
    return Boolean(window.NT_CONFIG.GAS_WEB_APP_URL && !window.NT_CONFIG.USE_MOCK_BACKEND);
  }

  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  /**
   * CORS-safe POST to Google Apps Script Web App.
   * Uses Content-Type: text/plain;charset=utf-8 to avoid OPTIONS preflight.
   */
  async function callGAS(action, payload = {}) {
    const token = localStorage.getItem('nt_session_token') || '';
    const url = String(window.NT_CONFIG.GAS_WEB_APP_URL || '').trim();
    if (!url || !url.includes('/exec')) {
      throw new Error('Invalid GAS_WEB_APP_URL in js/config.js — paste the deployed /exec URL.');
    }
    const res = await fetch(url, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action, token, payload })
    });
    const raw = await res.text();
    let json;
    try {
      json = JSON.parse(raw);
    } catch (_) {
      throw new Error(
        'Google Apps Script returned HTML instead of JSON. Check: (1) Execute as: Me, (2) Who has access: Anyone, (3) Redeploy as a New Version.'
      );
    }
    if (!json.ok) {
      throw new Error((json.error && json.error.message) || 'Server error');
    }
    const data = json.data;
    if (data && data.token && (action === 'auth.login' || action === 'auth.register')) {
      try { localStorage.setItem('nt_session_token', data.token); } catch (_) {}
    }
    if (action === 'auth.logout') {
      try { localStorage.removeItem('nt_session_token'); } catch (_) {}
    }
    if (data && action === 'app.getState' && data.user) {
      saveState(data);
    } else if (data && typeof data === 'object') {
      const cached = loadState();
      let changed = false;
      ['user', 'dietPlan', 'mealLogs', 'waterLogs', 'measurements', 'foods', 'adminUsers'].forEach((k) => {
        if (Object.prototype.hasOwnProperty.call(data, k)) {
          cached[k] = data[k];
          changed = true;
        }
      });
      if (changed) saveState(cached);
    }
    return data;
  }

  /**
   * Smart Target-Based Indian 7-Day Diet Generator
   * Ranks dishes by goal suitability (Fat Loss / Recomp / Maintain / Mass Gain)
   * and dynamically scales portion multipliers (0.5x–2.25x) to match the user's
   * exact BMR, TDEE, BMI, Body Fat %, and Daily Calorie Target.
   */
  const SLOT_SHARES = {
    'Breakfast': 0.22,
    'Mid-Morning': 0.10,
    'Lunch': 0.27,
    'Evening Snack': 0.11,
    'Dinner': 0.22,
    'Post-Workout': 0.08
  };

  function roundPortion(raw) {
    const clamped = Math.max(0.5, Math.min(2.25, raw));
    return Math.round(clamped * 4) / 4; // nearest 0.25x
  }

  function generateWeeklyPlan(dietPrefOrUser, foods, latestMs) {
    const userObj = (typeof dietPrefOrUser === 'object' && dietPrefOrUser !== null)
      ? dietPrefOrUser
      : { dietPref: dietPrefOrUser || 'veg', goal: 'recomp', gender: 'male', age: 27, heightCm: 178, weightKg: 74, activityLevel: 'moderate' };
    const dietPref = userObj.dietPref || 'veg';
    const goal = userObj.goal || 'recomp';

    const targets = window.NT_CALC
      ? window.NT_CALC.calcFullProfile({
          gender: userObj.gender,
          age: userObj.age,
          heightCm: userObj.heightCm,
          weightKg: userObj.weightKg,
          activityLevel: userObj.activityLevel,
          goal,
          neckCm: latestMs && latestMs.neckCm,
          waistCm: latestMs && latestMs.waistCm,
          hipsCm: latestMs && latestMs.hipsCm,
          bodyFatEstimate: userObj.bodyFatEstimate,
          bodyFatSource: userObj.bodyFatSource || 'visual'
        })
      : { targetCalories: 2200, proteinG: 140, carbsG: 240, fatG: 65, bmr: 1700, tdee: 2400, bmi: 22.5, bodyFatPct: 18 };

    const allowed = foods.filter((f) => {
      if (f.status === 'disabled') return false;
      if (dietPref === 'veg') return f.dietType === 'veg';
      if (dietPref === 'egg') return f.dietType === 'veg' || f.dietType === 'egg';
      return true;
    });

    const poolBySlot = (slot) => {
      let exact = allowed.filter((f) => f.mealSlot === slot);
      if (!exact.length) exact = allowed;

      // Prioritize dishes suited to the user's goal (fat loss vs mass gain vs recomp)
      const goalMatched = exact.filter((f) => Array.isArray(f.goals) && f.goals.includes(goal));
      const pool = goalMatched.length ? goalMatched : exact;

      // Sort by goal fitness heuristic (protein density for fat loss/recomp, calorie density for lean gain)
      return [...pool].sort((a, b) => {
        if (goal === 'fat_loss') return (b.protein / Math.max(1, b.calories)) - (a.protein / Math.max(1, a.calories));
        if (goal === 'lean_gain') return b.calories - a.calories;
        return b.protein - a.protein;
      });
    };

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const slots = ['Breakfast', 'Mid-Morning', 'Lunch', 'Evening Snack', 'Dinner', 'Post-Workout'];
    const plan = {};

    days.forEach((day, dIdx) => {
      plan[day] = slots.map((slot, sIdx) => {
        const pool = poolBySlot(slot);
        const pick = pool[(dIdx + sIdx) % pool.length];
        const slotBudget = targets.targetCalories * (SLOT_SHARES[slot] || 0.16);
        const servings = roundPortion(slotBudget / Math.max(80, Number(pick.calories) || 300));
        return {
          slot,
          foodId: pick.id,
          name: pick.name,
          serving: pick.serving || '1 serving',
          servings,
          dietType: pick.dietType,
          calories: Math.round(pick.calories * servings),
          protein: Math.round(pick.protein * servings),
          carbs: Math.round(pick.carbs * servings),
          fat: Math.round(pick.fat * servings),
          image: pick.image,
          completed: dIdx === 0 && sIdx < 3
        };
      });
    });

    return plan;
  }

  function ensureDietPlan(state) {
    if (!state.dietPlan) {
      const latestMs = (state.measurements && state.measurements[state.measurements.length - 1]) || {};
      state.dietPlan = generateWeeklyPlan(state.user, state.foods, latestMs);
      saveState(state);
    }
    return state.dietPlan;
  }

  /** Unified async request helper with optional shimmer delay */
  async function request(action, payload = {}) {
    if (isLiveGAS()) {
      return callGAS(action, payload);
    }

    await sleep(window.NT_CONFIG.MOCK_LATENCY_MS);
    const state = loadState();
    ensureDietPlan(state);
    const latestMs = (state.measurements && state.measurements[state.measurements.length - 1]) || {};

    switch (action) {
      case 'app.getState':
        return state;

      case 'auth.login': {
        const email = String(payload.email || '').trim().toLowerCase();
        state.session = { loggedIn: true, userId: state.user.id, role: state.user.role || 'user' };
        if (email) state.user.email = email;
        saveState(state);
        return { user: state.user };
      }

      case 'auth.register': {
        state.user = Object.assign({}, state.user, {
          name: payload.name || 'New Member',
          email: payload.email || 'user@nutritrack.app',
          role: 'user',
          gender: payload.gender || 'male',
          age: Number(payload.age) || 26,
          heightCm: Number(payload.heightCm) || 174,
          weightKg: Number(payload.weightKg) || 72,
          dietPref: payload.dietPref || 'veg',
          onboardingComplete: false
        });
        state.session = { loggedIn: true, userId: state.user.id, role: 'user' };
        state.dietPlan = generateWeeklyPlan(state.user, state.foods, latestMs);
        saveState(state);
        return { user: state.user };
      }

      case 'auth.logout': {
        state.session.loggedIn = false;
        saveState(state);
        return { ok: true };
      }

      case 'profile.save': {
        const recalcKeys = ['dietPref', 'goal', 'weightKg', 'heightCm', 'age', 'gender', 'activityLevel', 'bodyFatEstimate', 'bodyFatSource'];
        const shouldRegen = recalcKeys.some((k) => payload[k] !== undefined && payload[k] !== state.user[k]);
        // Never allow client profile update to elevate role
        const safePayload = Object.assign({}, payload);
        delete safePayload.role;
        state.user = Object.assign({}, state.user, safePayload);
        if (shouldRegen) {
          state.dietPlan = generateWeeklyPlan(state.user, state.foods, latestMs);
        }
        saveState(state);
        return { user: state.user, dietPlan: state.dietPlan };
      }

      case 'diet.regenerate': {
        if (payload.dietPref) state.user.dietPref = payload.dietPref;
        if (payload.goal) state.user.goal = payload.goal;
        state.dietPlan = generateWeeklyPlan(state.user, state.foods, latestMs);
        saveState(state);
        return { dietPlan: state.dietPlan, user: state.user };
      }

      case 'diet.toggleComplete': {
        const { day, slot } = payload;
        const item = (state.dietPlan[day] || []).find((m) => m.slot === slot);
        if (item) {
          item.completed = !item.completed;
          // Mirror into today's meal logs when marking Monday/today completed
          if (item.completed) {
            const exists = state.mealLogs.some((l) => l.date === window.NT_SEED.TODAY && l.foodId === item.foodId && l.mealSlot === item.slot);
            if (!exists) {
              state.mealLogs.push({
                id: 'ml-' + Date.now(),
                date: window.NT_SEED.TODAY,
                mealSlot: item.slot,
                foodId: item.foodId,
                name: item.name,
                servings: 1,
                calories: item.calories,
                protein: item.protein,
                carbs: item.carbs,
                fat: item.fat,
                image: item.image,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              });
            }
          }
          saveState(state);
        }
        return { dietPlan: state.dietPlan, mealLogs: state.mealLogs };
      }

      case 'diet.swap': {
        const { day, slot, newFoodId } = payload;
        const food = state.foods.find((f) => f.id === newFoodId);
        const list = state.dietPlan[day] || [];
        const idx = list.findIndex((m) => m.slot === slot);
        if (food && idx !== -1) {
          list[idx] = {
            slot,
            foodId: food.id,
            name: food.name,
            dietType: food.dietType,
            calories: food.calories,
            protein: food.protein,
            carbs: food.carbs,
            fat: food.fat,
            image: food.image,
            completed: false
          };
          saveState(state);
        }
        return { dietPlan: state.dietPlan };
      }

      case 'meals.log': {
        const entry = Object.assign({
          id: 'ml-' + Date.now(),
          date: window.NT_SEED.TODAY,
          servings: 1,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }, payload);
        state.mealLogs.push(entry);
        saveState(state);
        return { mealLogs: state.mealLogs };
      }

      case 'meals.delete': {
        state.mealLogs = state.mealLogs.filter((m) => m.id !== payload.id);
        saveState(state);
        return { mealLogs: state.mealLogs };
      }

      case 'water.add': {
        const entry = {
          id: 'wl-' + Date.now(),
          date: payload.date || window.NT_SEED.TODAY,
          amountMl: Number(payload.amountMl) || 250,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          note: payload.note || 'Quick log'
        };
        state.waterLogs.push(entry);
        saveState(state);
        return { waterLogs: state.waterLogs };
      }

      case 'water.delete': {
        state.waterLogs = state.waterLogs.filter((w) => w.id !== payload.id);
        saveState(state);
        return { waterLogs: state.waterLogs };
      }

      case 'measurements.add': {
        const entry = Object.assign({
          id: 'ms-' + Date.now(),
          date: payload.date || window.NT_SEED.TODAY
        }, payload);
        state.measurements.push(entry);
        state.measurements.sort((a, b) => a.date.localeCompare(b.date));
        if (entry.weightKg) state.user.weightKg = Number(entry.weightKg);
        saveState(state);
        return { measurements: state.measurements, user: state.user };
      }

      case 'admin.saveFood': {
        if (payload.id) {
          const i = state.foods.findIndex((f) => f.id === payload.id);
          if (i !== -1) state.foods[i] = Object.assign({}, state.foods[i], payload);
        } else {
          state.foods.unshift(Object.assign({
            id: 'fd-' + Date.now(),
            image: 'assets/images/meal_roti_dal_paneer.jpg',
            ingredients: ['Custom nutritionist entry'],
            steps: ['Prepared per dietary guidelines'],
            status: 'active'
          }, payload));
        }
        saveState(state);
        return { foods: state.foods };
      }

      case 'admin.deleteFood': {
        state.foods = state.foods.filter((f) => f.id !== payload.id);
        saveState(state);
        return { foods: state.foods };
      }

      default:
        return state;
    }
  }

  return {
    loadState,
    saveState,
    resetState,
    isLiveGAS,
    generateWeeklyPlan,
    request
  };
})();
