/* ==========================================================================
   NutriTrack — Global Configuration
   Keep Google Apps Script (.gs) files strictly in the GAS online editor.
   Paste your deployed Web App URL below when ready to go live.
   ========================================================================== */

window.NT_CONFIG = {
  APP_NAME: 'NutriTrack',
  TAGLINE: 'Personalized Diet, Body Composition & Fitness Planner',
  VERSION: '1.0.0',

  // Paste your deployed Google Apps Script Web App URL here:
  // e.g. 'https://script.google.com/macros/s/AKfycb.../exec'
  GAS_WEB_APP_URL: 'https://script.google.com/macros/s/AKfycbypXERUNS0KgiWPrPNkD7gWfbpren16UPtYAIMvT5EjGxyAZD7FQA4f03BBCxAnW0fX/exec',

  // When GAS_WEB_APP_URL is empty, the app seamlessly uses the local
  // browser-persisted demo backend so every flow works out of the box.
  USE_MOCK_BACKEND: false,

  // Simulated latency (ms) in mock mode so YouTube-style skeleton loading shines
  MOCK_LATENCY_MS: 380,

  // Brand footer text (exact)
  FOOTER_CREDIT: 'Built with ❤️ by Jatin Mathur',
  FOOTER_COPYRIGHT: '© 2026 NutriTrack. All Rights Reserved.',

  // Nutrition Safety Bounds
  MIN_CALORIES_MALE: 1500,
  MIN_CALORIES_FEMALE: 1200,
  DEFAULT_WATER_GOAL_ML: 3000,

  // Activity Multipliers (Mifflin-St Jeor TDEE)
  ACTIVITY_LEVELS: [
    { id: 'sedentary', label: 'Sedentary', desc: 'Desk job, little or no exercise', factor: 1.2 },
    { id: 'light', label: 'Lightly Active', desc: 'Light exercise 1–3 days/week', factor: 1.375 },
    { id: 'moderate', label: 'Moderately Active', desc: 'Moderate exercise 3–5 days/week', factor: 1.55 },
    { id: 'very', label: 'Very Active', desc: 'Hard exercise 6–7 days/week', factor: 1.725 },
    { id: 'athlete', label: 'Extra Active', desc: 'Physical job or intense twice-daily training', factor: 1.9 }
  ],

  GOALS: [
    { id: 'fat_loss', label: 'Fat Loss', desc: 'Steady calorie deficit with high protein', delta: -450, split: { p: 0.35, c: 0.38, f: 0.27 } },
    { id: 'recomp', label: 'Body Recomposition', desc: 'Lose fat while building lean muscle', delta: -200, split: { p: 0.38, c: 0.37, f: 0.25 } },
    { id: 'maintain', label: 'Maintain Weight', desc: 'Balanced energy & optimal wellness', delta: 0, split: { p: 0.28, c: 0.45, f: 0.27 } },
    { id: 'lean_gain', label: 'Lean Muscle Gain', desc: 'Controlled surplus for clean muscle growth', delta: 320, split: { p: 0.30, c: 0.48, f: 0.22 } }
  ],

  DIET_TYPES: [
    { id: 'veg', label: 'Vegetarian', desc: 'Plant-based, dairy & paneer friendly' },
    { id: 'egg', label: 'Eggetarian', desc: 'Vegetarian + whole eggs & egg whites' },
    { id: 'non_veg', label: 'Non-Vegetarian', desc: 'Includes poultry, fish, eggs & veg meals' }
  ],

  MEAL_SLOTS: [
    'Breakfast',
    'Mid-Morning',
    'Lunch',
    'Evening Snack',
    'Dinner',
    'Post-Workout'
  ],

  // Visual Body Type / Body Fat % Presets (no measuring tape required)
  BODY_FAT_PRESETS: {
    male: [
      { id: 'male_lean', label: 'Lean', range: '10–12%', pct: 11, desc: 'Visible abs & sharp definition', waistScale: 0.87, hipScale: 0.94, chestScale: 1.03, armScale: 1.02 },
      { id: 'male_fit', label: 'Fitness', range: '13–17%', pct: 15, desc: 'Toned, athletic & balanced', waistScale: 0.95, hipScale: 0.98, chestScale: 1.04, armScale: 1.04 },
      { id: 'male_avg', label: 'Average', range: '18–23%', pct: 20, desc: 'Natural build, soft midsection', waistScale: 1.05, hipScale: 1.03, chestScale: 1.01, armScale: 1.02 },
      { id: 'male_soft', label: 'Full Build', range: '24–29%', pct: 26, desc: 'Rounded waist & softer torso', waistScale: 1.18, hipScale: 1.10, chestScale: 1.06, armScale: 1.08 },
      { id: 'male_high', label: 'Higher BF', range: '30%+', pct: 33, desc: 'Fuller midsection & wider frame', waistScale: 1.32, hipScale: 1.18, chestScale: 1.11, armScale: 1.14 }
    ],
    female: [
      { id: 'female_lean', label: 'Athletic', range: '16–20%', pct: 18, desc: 'Lean, toned & defined curves', waistScale: 0.88, hipScale: 0.95, chestScale: 0.98, armScale: 0.96 },
      { id: 'female_fit', label: 'Fitness', range: '21–25%', pct: 23, desc: 'Fit hourglass & subtle tone', waistScale: 0.95, hipScale: 1.00, chestScale: 1.01, armScale: 0.99 },
      { id: 'female_avg', label: 'Average', range: '26–31%', pct: 28, desc: 'Balanced soft natural shape', waistScale: 1.05, hipScale: 1.06, chestScale: 1.04, armScale: 1.03 },
      { id: 'female_soft', label: 'Full Build', range: '32–37%', pct: 34, desc: 'Curvier waist, hips & torso', waistScale: 1.17, hipScale: 1.14, chestScale: 1.09, armScale: 1.09 },
      { id: 'female_high', label: 'Higher BF', range: '38%+', pct: 41, desc: 'Fuller softer figure overall', waistScale: 1.30, hipScale: 1.22, chestScale: 1.14, armScale: 1.16 }
    ]
  }
};
