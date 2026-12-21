/* ==========================================================================
   NutriTrack — Body Composition & Nutrition Calculation Engine
   BMI, Body Fat % (U.S. Navy + Deurenberg fallback), BMR, TDEE, Macros
   ========================================================================== */

window.NT_CALC = (function () {
  function round(n, decimals = 1) {
    const f = Math.pow(10, decimals);
    return Math.round((Number(n) || 0) * f) / f;
  }

  // Unit conversions
  function kgToLb(kg) { return round(kg * 2.20462, 1); }
  function lbToKg(lb) { return round(lb / 2.20462, 1); }
  function cmToIn(cm) { return round(cm / 2.54, 1); }
  function inToCm(inch) { return round(inch * 2.54, 1); }
  function cmToFtIn(cm) {
    const totalIn = cm / 2.54;
    const ft = Math.floor(totalIn / 12);
    const inch = Math.round(totalIn % 12);
    return `${ft}'${inch}"`;
  }

  /** BMI = kg / m² */
  function calcBMI(weightKg, heightCm) {
    if (!weightKg || !heightCm) return 0;
    const m = heightCm / 100;
    return round(weightKg / (m * m), 1);
  }

  function bmiCategory(bmi) {
    if (bmi <= 0) return { label: '—', tone: 'neutral', desc: 'Enter height and weight' };
    if (bmi < 18.5) return { label: 'Underweight', tone: 'warning', desc: 'Consider a nutrient-dense surplus' };
    if (bmi < 25) return { label: 'Healthy', tone: 'success', desc: 'Optimal healthy BMI range' };
    if (bmi < 30) return { label: 'Overweight', tone: 'warning', desc: 'A moderate deficit supports fat loss' };
    return { label: 'Obese', tone: 'danger', desc: 'Prioritize sustainable lifestyle habits' };
  }

  /**
   * Body Fat % — Supports 3 modes:
   * 1. Visual Body Type selection (no measuring tape required)
   * 2. U.S. Navy Circumference Method (when useTapeMeasurements is true or circumferences provided without visual choice)
   * 3. Deurenberg BMI-Age-Sex fallback
   */
  function calcBodyFat({ gender, age, heightCm, weightKg, neckCm, waistCm, hipsCm, bodyFatEstimate, bodyFatSource }) {
    const h = Number(heightCm);
    const n = Number(neckCm);
    const w = Number(waistCm);
    const hi = Number(hipsCm);
    const isFemale = String(gender).toLowerCase() === 'female';
    const visualVal = Number(bodyFatEstimate);

    // 1. Visual avatar selection (default for users without measuring tape)
    if (bodyFatSource === 'visual' && visualVal >= 4 && visualVal <= 55) {
      return { value: round(visualVal, 1), method: 'Visual Selection' };
    }

    // 2. U.S. Navy formula (when user explicitly opts into tape or has full circumferences)
    if (h > 0 && n > 0 && w > 0 && bodyFatSource !== 'bmi') {
      let bf = 0;
      if (isFemale && hi > 0 && (w + hi - n) > 0) {
        bf = 495 / (1.29579 - 0.35004 * Math.log10(w + hi - n) + 0.22100 * Math.log10(h)) - 450;
      } else if (!isFemale && (w - n) > 0) {
        bf = 495 / (1.0324 - 0.19077 * Math.log10(w - n) + 0.15456 * Math.log10(h)) - 450;
      }
      if (bf >= 3 && bf <= 60) {
        return { value: round(bf, 1), method: 'U.S. Navy' };
      }
    }

    // Fallback to visual estimate if present even when source omitted
    if (visualVal >= 4 && visualVal <= 55) {
      return { value: round(visualVal, 1), method: 'Visual Selection' };
    }

    // 3. Deurenberg fallback
    const bmi = calcBMI(weightKg, heightCm);
    const sexVal = isFemale ? 0 : 1;
    const est = (1.20 * bmi) + (0.23 * Number(age || 26)) - (10.8 * sexVal) - 5.4;
    return {
      value: round(Math.max(5, Math.min(55, est)), 1),
      method: 'Estimated (BMI)'
    };
  }

  function bodyFatCategory(bf, gender) {
    const isFemale = String(gender).toLowerCase() === 'female';
    if (isFemale) {
      if (bf < 14) return { label: 'Essential', tone: 'warning' };
      if (bf < 21) return { label: 'Athletic', tone: 'teal' };
      if (bf < 25) return { label: 'Fitness', tone: 'success' };
      if (bf < 32) return { label: 'Average', tone: 'warning' };
      return { label: 'High', tone: 'danger' };
    }
    if (bf < 6) return { label: 'Essential', tone: 'warning' };
    if (bf < 14) return { label: 'Athletic', tone: 'teal' };
    if (bf < 18) return { label: 'Fitness', tone: 'success' };
    if (bf < 25) return { label: 'Average', tone: 'warning' };
    return { label: 'High', tone: 'danger' };
  }

  /** BMR — Mifflin-St Jeor Equation */
  function calcBMR({ gender, age, heightCm, weightKg }) {
    const isFemale = String(gender).toLowerCase() === 'female';
    const base = (10 * Number(weightKg)) + (6.25 * Number(heightCm)) - (5 * Number(age));
    return Math.round(isFemale ? base - 161 : base + 5);
  }

  /** TDEE = BMR × activity multiplier */
  function calcTDEE(bmr, activityId) {
    const match = window.NT_CONFIG.ACTIVITY_LEVELS.find((a) => a.id === activityId);
    const factor = match ? match.factor : 1.55;
    return Math.round(bmr * factor);
  }

  /** Daily Calories + Macros (P/C/F grams) */
  function calcFullProfile(input) {
    const bmi = calcBMI(input.weightKg, input.heightCm);
    const bmiCat = bmiCategory(bmi);
    const bfRes = calcBodyFat(input);
    const bfCat = bodyFatCategory(bfRes.value, input.gender);
    const bmr = calcBMR(input);
    const tdee = calcTDEE(bmr, input.activityLevel);

    const goal = window.NT_CONFIG.GOALS.find((g) => g.id === input.goal) || window.NT_CONFIG.GOALS[0];
    const isFemale = String(input.gender).toLowerCase() === 'female';
    const floor = isFemale ? window.NT_CONFIG.MIN_CALORIES_FEMALE : window.NT_CONFIG.MIN_CALORIES_MALE;
    const rawTarget = tdee + goal.delta;
    const targetCalories = Math.max(floor, Math.round(rawTarget));
    const floored = rawTarget < floor;

    const proteinG = Math.round((targetCalories * goal.split.p) / 4);
    const carbsG = Math.round((targetCalories * goal.split.c) / 4);
    const fatG = Math.round((targetCalories * goal.split.f) / 9);
    const fiberG = Math.round((targetCalories / 1000) * 14);

    // Lean mass & fat mass
    const fatMassKg = round(input.weightKg * (bfRes.value / 100), 1);
    const leanMassKg = round(input.weightKg - fatMassKg, 1);

    // Healthy weight range (BMI 18.5 – 24.9)
    const m = Number(input.heightCm) / 100;
    const idealMinKg = round(18.5 * m * m, 1);
    const idealMaxKg = round(24.9 * m * m, 1);

    // Recommended water intake (~35 ml/kg + activity buffer)
    const actBonus = ['very', 'athlete'].includes(input.activityLevel) ? 500 : input.activityLevel === 'moderate' ? 250 : 0;
    const waterGoalMl = Math.round(((Number(input.weightKg) * 35) + actBonus) / 50) * 50;

    return {
      bmi,
      bmiCategory: bmiCat,
      bodyFatPct: bfRes.value,
      bodyFatMethod: bfRes.method,
      bodyFatCategory: bfCat,
      bmr,
      tdee,
      goal,
      targetCalories,
      floored,
      proteinG,
      carbsG,
      fatG,
      fiberG,
      fatMassKg,
      leanMassKg,
      idealMinKg,
      idealMaxKg,
      waterGoalMl
    };
  }

  function formatWeight(kg, unit = 'metric') {
    if (unit === 'imperial') return `${kgToLb(kg)} lb`;
    return `${round(kg, 1)} kg`;
  }

  function formatLength(cm, unit = 'metric') {
    if (unit === 'imperial') return `${cmToIn(cm)} in`;
    return `${round(cm, 1)} cm`;
  }

  return {
    round,
    kgToLb, lbToKg, cmToIn, inToCm, cmToFtIn,
    calcBMI, bmiCategory,
    calcBodyFat, bodyFatCategory,
    calcBMR, calcTDEE,
    calcFullProfile,
    formatWeight, formatLength
  };
})();
