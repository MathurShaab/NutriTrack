/* ==========================================================================
   NutriTrack — 100% Purely Indian Meal Catalog (Veg / Eggetarian / Non-Veg)
   Includes authentic home-cookable Indian recipes & goal suitability tags.
   ========================================================================== */

window.NT_SEED = (function () {
  const FOODS = [
    /* ================= BREAKFAST (Indian) ================= */
    {
      id: 'in-b01',
      name: 'Vegetable Kanda Poha',
      category: 'Indian Breakfast',
      mealSlot: 'Breakfast',
      dietType: 'veg',
      goals: ['fat_loss', 'recomp', 'maintain'],
      serving: '1 bowl (220g)',
      prepMins: 18,
      calories: 320,
      protein: 9,
      carbs: 52,
      fat: 8,
      fiber: 6,
      image: 'assets/images/meal_poha_breakfast.jpg',
      status: 'active',
      ingredients: [
        '1 cup thick poha (flattened rice), rinsed & drained',
        '1 medium onion, finely chopped',
        '1/4 cup green peas & finely diced carrot',
        '1.5 tbsp roasted peanuts',
        '1/2 tsp mustard seeds, 6 curry leaves, 1/4 tsp haldi (turmeric)',
        '1 tsp cold-pressed groundnut oil, fresh coriander & nimbu (lime)'
      ],
      steps: [
        'Rinse poha lightly in a strainer and let soften for 5 minutes with a pinch of salt and haldi.',
        'Heat oil in a kadhai; crackle mustard seeds, green chili, and curry leaves.',
        'Sauté onion and peas for 3–4 minutes until tender.',
        'Fold in poha gently on low flame for 3 minutes. Finish with peanuts, coriander, and fresh nimbu juice.'
      ]
    },
    {
      id: 'in-b02',
      name: 'Moong Dal Chilla with Mint Chutney',
      category: 'High-Protein Indian Breakfast',
      mealSlot: 'Breakfast',
      dietType: 'veg',
      goals: ['fat_loss', 'recomp', 'maintain'],
      serving: '2 medium chillas + 2 tbsp chutney',
      prepMins: 16,
      calories: 300,
      protein: 19,
      carbs: 38,
      fat: 7,
      fiber: 8,
      image: 'assets/images/meal_idli_sambar.jpg',
      status: 'active',
      ingredients: [
        '1/2 cup soaked yellow moong dal (soaked 2 hrs)',
        '1/2 inch ginger, 1 green chili, 1/4 tsp jeera (cumin)',
        '2 tbsp finely chopped onion, tomato & dhaniya',
        '50g grated low-fat paneer (optional stuffing)',
        '1 tsp cow ghee for roasting + pudina-dhaniya chutney'
      ],
      steps: [
        'Blend soaked moong dal with ginger, green chili, jeera, and minimal water into a smooth batter.',
        'Spread a ladle of batter thin on a hot non-stick tawa like a dosa.',
        'Sprinkle chopped veggies (and grated paneer if desired) and drizzle a few drops of ghee.',
        'Roast both sides until golden crisp and serve hot with fresh pudina chutney.'
      ]
    },
    {
      id: 'in-b03',
      name: 'Steamed Idli with Drumstick Sambar',
      category: 'South Indian Breakfast',
      mealSlot: 'Breakfast',
      dietType: 'veg',
      goals: ['fat_loss', 'maintain', 'recomp', 'lean_gain'],
      serving: '3 idlis + 1 katori sambar + chutney',
      prepMins: 20,
      calories: 350,
      protein: 13,
      carbs: 62,
      fat: 5,
      fiber: 7,
      image: 'assets/images/meal_idli_sambar.jpg',
      status: 'active',
      ingredients: [
        '3 soft fermented rice-urad dal steamed idlis',
        '1 katori vegetable drumstick sambar (toor dal base)',
        '1.5 tbsp fresh coconut chutney',
        'Tempering: mustard seeds, curry leaves, hing'
      ],
      steps: [
        'Pour fermented idli batter into greased moulds and steam for 10–12 minutes.',
        'Warm homemade vegetable sambar cooked with drumstick, carrot, onion, and tamarind.',
        'Serve hot idlis dipped in sambar with lightly tempered coconut chutney.'
      ]
    },
    {
      id: 'in-b04',
      name: 'Desi Masala Oats with Curd & Seeds',
      category: 'High-Fiber Breakfast',
      mealSlot: 'Breakfast',
      dietType: 'veg',
      goals: ['fat_loss', 'recomp', 'maintain'],
      serving: '1 bowl (260g)',
      prepMins: 12,
      calories: 330,
      protein: 14,
      carbs: 48,
      fat: 9,
      fiber: 9,
      image: 'assets/images/meal_oats_berries.jpg',
      status: 'active',
      ingredients: [
        '50g rolled oats',
        '1/2 cup mixed chopped onion, tomato, capsicum & peas',
        '1/2 tsp jeera, haldi, coriander powder & black pepper',
        '100g low-fat plain dahi (curd) on the side',
        '1 tbsp roasted flax or pumpkin seeds'
      ],
      steps: [
        'Sauté jeera, onion, tomato, and veggies in 1 tsp oil with Indian spices for 3 minutes.',
        'Add rolled oats and 1.25 cups water; simmer on medium-low for 5 minutes until creamy.',
        'Top with roasted seeds and pair with fresh dahi on the side.'
      ]
    },
    {
      id: 'in-b05',
      name: 'Paneer Paratha (Less Ghee) with Curd',
      category: 'Mass-Gain Indian Breakfast',
      mealSlot: 'Breakfast',
      dietType: 'veg',
      goals: ['lean_gain', 'maintain'],
      serving: '2 stuffed parathas + 1 katori dahi',
      prepMins: 22,
      calories: 520,
      protein: 24,
      carbs: 58,
      fat: 21,
      fiber: 7,
      image: 'assets/images/meal_roti_dal_paneer.jpg',
      status: 'active',
      ingredients: [
        '2 whole wheat atta dough balls',
        '100g crumbled paneer mixed with ajwain, green chili, ginger & dhaniya',
        '2 tsp cow ghee total for roasting',
        '1 katori chilled plain dahi with roasted jeera & sendha namak'
      ],
      steps: [
        'Mix crumbled paneer with ajwain, grated ginger, chili, salt, and chopped coriander.',
        'Stuff gently into whole wheat dough and roll into medium parathas.',
        'Roast on a hot tawa using 1 tsp ghee per paratha until crisp and golden.',
        'Serve hot with roasted-jeera dahi.'
      ]
    },
    {
      id: 'in-b06',
      name: 'Masala Egg Bhurji & 2 Phulka Rotis',
      category: 'High-Protein Eggetarian Breakfast',
      mealSlot: 'Breakfast',
      dietType: 'egg',
      goals: ['fat_loss', 'recomp', 'maintain', 'lean_gain'],
      serving: '3 eggs + 2 phulkas',
      prepMins: 14,
      calories: 420,
      protein: 26,
      carbs: 38,
      fat: 18,
      fiber: 6,
      image: 'assets/images/meal_egg_bhurji.jpg',
      status: 'active',
      ingredients: [
        '2 whole eggs + 2 egg whites',
        '1 small onion, 1 tomato, 1 green chili, fresh dhaniya',
        '1/4 tsp haldi, lal mirch, garam masala & black pepper',
        '1 tsp oil or ghee',
        '2 whole wheat phulka rotis'
      ],
      steps: [
        'Heat oil in a pan, sauté chopped onion until translucent, then add tomato, chili, and spices.',
        'Pour in whisked eggs and scramble softly on low flame until fluffy and moist.',
        'Garnish with fresh dhaniya and serve hot with 2 phulkas.'
      ]
    },
    {
      id: 'in-b07',
      name: 'Besan Chilla with Stuffed Paneer',
      category: 'High-Protein Indian Breakfast',
      mealSlot: 'Breakfast',
      dietType: 'veg',
      goals: ['fat_loss', 'recomp', 'lean_gain'],
      serving: '2 stuffed chillas + mint chutney',
      prepMins: 15,
      calories: 380,
      protein: 22,
      carbs: 36,
      fat: 16,
      fiber: 7,
      image: 'assets/images/meal_poha_breakfast.jpg',
      status: 'active',
      ingredients: [
        '60g besan (chickpea flour)',
        '1/4 tsp ajwain, haldi, red chili & salt',
        '70g crumbled low-fat paneer with onion & coriander',
        '1 tsp cold-pressed oil or ghee'
      ],
      steps: [
        'Whisk besan, spices, and water into a lump-free pouring batter.',
        'Cook thin pancakes on a greased tawa, top with spiced paneer mixture, and fold.',
        'Serve crisp with homemade green dhaniya-pudina chutney.'
      ]
    },

    /* ================= MID-MORNING SNACKS (Indian) ================= */
    {
      id: 'in-m01',
      name: 'Moong Sprouts Chaat Salad',
      category: 'Indian Mid-Morning Snack',
      mealSlot: 'Mid-Morning',
      dietType: 'veg',
      goals: ['fat_loss', 'recomp', 'maintain'],
      serving: '1 bowl (180g)',
      prepMins: 8,
      calories: 185,
      protein: 12,
      carbs: 26,
      fat: 4,
      fiber: 7,
      image: 'assets/images/meal_sprouts_salad.jpg',
      status: 'active',
      ingredients: [
        '1 cup lightly steamed green moong sprouts',
        '1/2 diced cucumber & 1 small chopped tomato',
        '2 tbsp finely chopped onion & pomegranate',
        '1 tbsp roasted peanuts, chaat masala, roasted jeera & nimbu'
      ],
      steps: [
        'Steam sprouts lightly for 3 minutes for easy digestion.',
        'Combine with cucumber, tomato, onion, pomegranate, and peanuts.',
        'Toss with chaat masala, roasted jeera powder, and fresh nimbu juice.'
      ]
    },
    {
      id: 'in-m02',
      name: 'Sattu Protein Sharbat (Namkeen)',
      category: 'Desi Cooling Protein Drink',
      mealSlot: 'Mid-Morning',
      dietType: 'veg',
      goals: ['recomp', 'maintain', 'lean_gain'],
      serving: '1 tall glass (350ml)',
      prepMins: 5,
      calories: 210,
      protein: 13,
      carbs: 31,
      fat: 4,
      fiber: 6,
      image: 'assets/images/meal_sprouts_salad.jpg',
      status: 'active',
      ingredients: [
        '40g roasted chana sattu flour',
        '300ml chilled water',
        '1/2 tsp roasted jeera powder, kala namak & fresh pudina',
        '1 tbsp finely chopped onion & 1/2 nimbu'
      ],
      steps: [
        'Whisk sattu smoothly into chilled water to remove any lumps.',
        'Stir in kala namak, roasted jeera, fresh mint, chopped onion, and lime juice.',
        'Serve chilled for steady natural energy.'
      ]
    },
    {
      id: 'in-m03',
      name: 'Boiled Egg Chaat (Kali Mirch)',
      category: 'Eggetarian Snack',
      mealSlot: 'Mid-Morning',
      dietType: 'egg',
      goals: ['fat_loss', 'recomp', 'lean_gain'],
      serving: '3 egg whites + 1 whole egg',
      prepMins: 10,
      calories: 170,
      protein: 19,
      carbs: 4,
      fat: 8,
      fiber: 1,
      image: 'assets/images/meal_egg_bhurji.jpg',
      status: 'active',
      ingredients: [
        '3 boiled egg whites + 1 boiled whole egg, halved',
        'Pinch of chaat masala, kali mirch (black pepper) & kala namak',
        'Chopped dhaniya, tomato & dash of nimbu'
      ],
      steps: [
        'Hard-boil eggs for 10 minutes, cool in water, peel and slice.',
        'Sprinkle black pepper, chaat masala, kala namak, lime juice, and coriander.'
      ]
    },
    {
      id: 'in-m04',
      name: 'Banana, Peanut & Roasted Chana Bowl',
      category: 'Mass-Gain Indian Snack',
      mealSlot: 'Mid-Morning',
      dietType: 'veg',
      goals: ['lean_gain', 'maintain'],
      serving: '1 banana + 35g roasted chana + 15g peanuts',
      prepMins: 3,
      calories: 310,
      protein: 12,
      carbs: 46,
      fat: 9,
      fiber: 6,
      image: 'assets/images/meal_oats_berries.jpg',
      status: 'active',
      ingredients: [
        '1 ripe elaichi or medium banana',
        '35g roasted bhuna chana',
        '15g unsalted roasted peanuts'
      ],
      steps: [
        'Pair a ripe banana with crunchy bhuna chana and roasted peanuts for instant clean carbs and calories.'
      ]
    },

    /* ================= LUNCH (Indian) ================= */
    {
      id: 'in-l01',
      name: 'Homestyle Rajma Chawal & Raita',
      category: 'North Indian Lunch',
      mealSlot: 'Lunch',
      dietType: 'veg',
      goals: ['maintain', 'recomp', 'lean_gain'],
      serving: '1 katori rajma + 1 cup rice + raita',
      prepMins: 30,
      calories: 495,
      protein: 20,
      carbs: 78,
      fat: 10,
      fiber: 13,
      image: 'assets/images/meal_rajma_chawal.jpg',
      status: 'active',
      ingredients: [
        '1 katori slow-cooked Punjabi rajma masala',
        '1 cup steamed basmati or hand-pounded brown rice',
        '1/2 katori chilled cucumber-pudina raita',
        'Sliced red onion, ginger juliennes & nimbu'
      ],
      steps: [
        'Cook soaked rajma until tender in a spiced tomato-onion-ginger-garlic masala with 1 tsp oil.',
        'Steam basmati rice separately until fluffy.',
        'Plate balanced with chilled cucumber-mint raita and onion rings.'
      ]
    },
    {
      id: 'in-l02',
      name: 'Palak Paneer, 2 Wheat Rotis & Salad',
      category: 'High-Protein Vegetarian Lunch',
      mealSlot: 'Lunch',
      dietType: 'veg',
      goals: ['fat_loss', 'recomp', 'maintain'],
      serving: '1 katori palak paneer + 2 rotis',
      prepMins: 26,
      calories: 470,
      protein: 26,
      carbs: 48,
      fat: 19,
      fiber: 9,
      image: 'assets/images/meal_roti_dal_paneer.jpg',
      status: 'active',
      ingredients: [
        '2 cups fresh blanched spinach pureed with garlic & green chili',
        '100g low-fat paneer cubes',
        '1 tsp cow ghee, jeera, garam masala & kasuri methi',
        '2 whole wheat phulka rotis + kachumber salad'
      ],
      steps: [
        'Blanch spinach for 2 minutes, shock in cold water, and blend smooth.',
        'Sauté garlic and jeera in ghee; add spinach puree, salt, and garam masala.',
        'Simmer paneer cubes gently for 4 minutes and serve hot with 2 phulkas and salad.'
      ]
    },
    {
      id: 'in-l03',
      name: 'Soya Chunks Pulao with Dahi',
      category: 'High-Protein Indian Lunch',
      mealSlot: 'Lunch',
      dietType: 'veg',
      goals: ['fat_loss', 'recomp', 'lean_gain'],
      serving: '1 large bowl pulao + 1/2 katori dahi',
      prepMins: 25,
      calories: 465,
      protein: 32,
      carbs: 62,
      fat: 9,
      fiber: 9,
      image: 'assets/images/meal_rajma_chawal.jpg',
      status: 'active',
      ingredients: [
        '50g dry soya chunks (boiled & squeezed)',
        '60g basmati rice',
        '1/2 cup mixed peas, carrot, beans & sliced onion',
        'Whole spices: tej patta, laung, jeera, garam masala',
        '1/2 katori fresh plain curd'
      ],
      steps: [
        'Boil soya chunks in salted water for 5 minutes, rinse cold, and squeeze dry.',
        'Temper whole spices in 1 tsp oil; sauté onion, veggies, and soya chunks.',
        'Add soaked rice, water, and salt; pressure cook 1 whistle and serve with curd.'
      ]
    },
    {
      id: 'in-l04',
      name: 'Punjabi Chole, Jeera Rice & Salad',
      category: 'North Indian Mass-Gain Lunch',
      mealSlot: 'Lunch',
      dietType: 'veg',
      goals: ['lean_gain', 'maintain'],
      serving: '1 katori chole + 1 cup jeera rice',
      prepMins: 32,
      calories: 540,
      protein: 19,
      carbs: 84,
      fat: 12,
      fiber: 12,
      image: 'assets/images/meal_rajma_chawal.jpg',
      status: 'active',
      ingredients: [
        '1 katori pressure-cooked Kabuli chana in homestyle onion-tomato gravy',
        '1 cup cumin-tempered jeera rice',
        'Fresh cucumber, tomato & onion rings with lime'
      ],
      steps: [
        'Simmer boiled chole with ginger, garlic, chole masala, and amchur until thick.',
        'Fluff jeera rice tempered with 1 tsp ghee and cumin seeds.',
        'Serve warm alongside fresh kachumber salad.'
      ]
    },
    {
      id: 'in-l05',
      name: 'Desi Anda Curry, 2 Rotis & Kachumber',
      category: 'Eggetarian Indian Lunch',
      mealSlot: 'Lunch',
      dietType: 'egg',
      goals: ['fat_loss', 'recomp', 'maintain', 'lean_gain'],
      serving: '2 eggs + 2 rotis + salad',
      prepMins: 26,
      calories: 485,
      protein: 24,
      carbs: 48,
      fat: 21,
      fiber: 7,
      image: 'assets/images/meal_roti_dal_paneer.jpg',
      status: 'active',
      ingredients: [
        '2 boiled eggs, lightly slit & sautéed with haldi',
        'Onion-tomato-ginger-garlic curry base with 1 tsp oil',
        'Coriander powder, jeera, garam masala & fresh dhaniya',
        '2 whole wheat phulkas + cucumber salad'
      ],
      steps: [
        'Prepare a homestyle bhuna masala from onion, ginger, garlic, tomato, and dry spices.',
        'Add water to form a medium gravy and simmer boiled eggs for 5 minutes.',
        'Garnish with coriander and serve with 2 hot phulkas and crisp salad.'
      ]
    },
    {
      id: 'in-l06',
      name: 'Homestyle Chicken Curry & Jeera Rice',
      category: 'Non-Veg Indian Lunch',
      mealSlot: 'Lunch',
      dietType: 'non_veg',
      goals: ['recomp', 'maintain', 'lean_gain'],
      serving: '150g chicken curry + 1 cup rice',
      prepMins: 32,
      calories: 530,
      protein: 42,
      carbs: 52,
      fat: 16,
      fiber: 5,
      image: 'assets/images/meal_chicken_bowl.jpg',
      status: 'active',
      ingredients: [
        '150g skinless bone-in/boneless chicken marinated in curd & haldi',
        'Homestyle onion-tomato-ginger-garlic gravy (2 tsp oil)',
        '1 cup steamed jeera rice & onion-nimbu salad'
      ],
      steps: [
        'Bhuna sliced onion with ginger-garlic paste and whole spices until golden brown.',
        'Add tomato puree, dry masalas, and marinated chicken; cover and cook 18 minutes.',
        'Serve warm over fragrant jeera rice with sliced onion and lime.'
      ]
    },
    {
      id: 'in-l07',
      name: 'Tandoori Chicken & Cucumber Kachumber',
      category: 'Lean Fat-Loss Non-Veg Lunch',
      mealSlot: 'Lunch',
      dietType: 'non_veg',
      goals: ['fat_loss', 'recomp'],
      serving: '160g tandoori chicken + 1 roti + salad',
      prepMins: 25,
      calories: 410,
      protein: 44,
      carbs: 28,
      fat: 13,
      fiber: 5,
      image: 'assets/images/meal_chicken_bowl.jpg',
      status: 'active',
      ingredients: [
        '160g chicken breast marinated in hung curd, Kashmiri lal mirch, ajwain, ginger-garlic',
        '1 whole wheat phulka roti',
        'Crisp cucumber-tomato-onion kachumber & pudina chutney'
      ],
      steps: [
        'Marinate chicken pieces for 20+ minutes in hung curd and tandoori spices.',
        'Air-fry, oven-roast, or tawa-grill on high heat until juicy with light char marks.',
        'Serve hot with 1 phulka, pudina chutney, and lemon-dressed salad.'
      ]
    },

    /* ================= EVENING SNACKS (Indian) ================= */
    {
      id: 'in-e01',
      name: 'Roasted Makhana & Bhuna Chana',
      category: 'Light Indian Evening Snack',
      mealSlot: 'Evening Snack',
      dietType: 'veg',
      goals: ['fat_loss', 'recomp', 'maintain'],
      serving: '30g makhana + 25g bhuna chana',
      prepMins: 8,
      calories: 205,
      protein: 8,
      carbs: 34,
      fat: 4,
      fiber: 5,
      image: 'assets/images/meal_sprouts_salad.jpg',
      status: 'active',
      ingredients: [
        '30g lotus seeds (phool makhana)',
        '25g roasted chana',
        '1/2 tsp cow ghee, haldi, black pepper & kala namak'
      ],
      steps: [
        'Dry-roast makhana with 1/2 tsp ghee on low flame until crisp and crunchy.',
        'Toss with haldi, kali mirch, and kala namak; mix in bhuna chana.'
      ]
    },
    {
      id: 'in-e02',
      name: 'Masala Egg White Omelette & Chai',
      category: 'Eggetarian Evening Snack',
      mealSlot: 'Evening Snack',
      dietType: 'egg',
      goals: ['fat_loss', 'recomp'],
      serving: '4 egg whites + 1 whole egg',
      prepMins: 10,
      calories: 210,
      protein: 22,
      carbs: 8,
      fat: 9,
      fiber: 2,
      image: 'assets/images/meal_egg_bhurji.jpg',
      status: 'active',
      ingredients: [
        '4 egg whites + 1 whole egg',
        'Finely chopped onion, tomato, palak (spinach) & green chili',
        'Pinch of black pepper, jeera powder & dhaniya'
      ],
      steps: [
        'Whisk eggs vigorously with chopped Indian veggies and spices.',
        'Cook on a lightly oiled tawa for 2–3 minutes per side until fluffy.'
      ]
    },
    {
      id: 'in-e03',
      name: 'Peanut Chaat with Nimbu & Onion',
      category: 'Desi Energy Snack',
      mealSlot: 'Evening Snack',
      dietType: 'veg',
      goals: ['lean_gain', 'maintain', 'recomp'],
      serving: '1 small bowl (90g)',
      prepMins: 6,
      calories: 270,
      protein: 11,
      carbs: 17,
      fat: 18,
      fiber: 4,
      image: 'assets/images/meal_poha_breakfast.jpg',
      status: 'active',
      ingredients: [
        '40g boiled or dry-roasted peanuts',
        'Finely chopped onion, tomato, cucumber & dhaniya',
        'Chaat masala, kala namak & fresh nimbu juice'
      ],
      steps: [
        'Toss peanuts with fresh chopped veggies, chaat masala, salt, and lime juice right before serving.'
      ]
    },

    /* ================= DINNER (Indian) ================= */
    {
      id: 'in-d01',
      name: 'Whole Wheat Roti, Dal Tadka & Grilled Paneer',
      category: 'Balanced Indian Dinner',
      mealSlot: 'Dinner',
      dietType: 'veg',
      goals: ['fat_loss', 'recomp', 'maintain', 'lean_gain'],
      serving: '2 rotis + 1 katori dal + 100g paneer',
      prepMins: 28,
      calories: 530,
      protein: 30,
      carbs: 56,
      fat: 19,
      fiber: 11,
      image: 'assets/images/meal_roti_dal_paneer.jpg',
      status: 'active',
      ingredients: [
        '2 whole wheat phulka rotis',
        '1 katori yellow toor-moong dal tadka (garlic, jeera, hing)',
        '100g low-fat paneer marinated in dahi, haldi & lal mirch',
        'Fresh cucumber-tomato kachumber salad'
      ],
      steps: [
        'Marinate paneer cubes in curd, haldi, and cumin; grill on a hot cast-iron tawa.',
        'Simmer yellow dal and top with a 1 tsp ghee tadka of cumin, garlic, and red chili.',
        'Serve hot with 2 phulkas and fresh kachumber.'
      ]
    },
    {
      id: 'in-d02',
      name: 'Moong Dal Khichdi, Ghee & Curd',
      category: 'Light Gut-Friendly Dinner',
      mealSlot: 'Dinner',
      dietType: 'veg',
      goals: ['fat_loss', 'maintain'],
      serving: '1 large bowl + 1/2 katori dahi',
      prepMins: 22,
      calories: 380,
      protein: 15,
      carbs: 62,
      fat: 7,
      fiber: 9,
      image: 'assets/images/meal_rajma_chawal.jpg',
      status: 'active',
      ingredients: [
        '40g yellow moong dal + 40g rice',
        'Chopped lauki/carrot/peas & ginger',
        '1 tsp pure cow ghee, jeera, hing & haldi',
        '1/2 katori fresh plain curd'
      ],
      steps: [
        'Temper jeera, hing, and haldi in ghee inside a pressure cooker.',
        'Add washed moong dal, rice, veggies, and 3 cups water; cook 3 whistles.',
        'Serve comforting warm khichdi alongside cooling dahi.'
      ]
    },
    {
      id: 'in-d03',
      name: 'Kadai Paneer with 2 Jowar/Wheat Rotis',
      category: 'Rich Indian Protein Dinner',
      mealSlot: 'Dinner',
      dietType: 'veg',
      goals: ['recomp', 'lean_gain', 'maintain'],
      serving: '120g paneer sabzi + 2 rotis',
      prepMins: 26,
      calories: 515,
      protein: 27,
      carbs: 48,
      fat: 23,
      fiber: 8,
      image: 'assets/images/meal_roti_dal_paneer.jpg',
      status: 'active',
      ingredients: [
        '120g paneer cubes + diced capsicum & onion',
        'Freshly crushed kadai masala (coriander seeds, dry red chili, jeera)',
        'Tomato-ginger-garlic masala with 1.5 tsp oil',
        '2 jowar or whole wheat rotis'
      ],
      steps: [
        'Dry-roast whole coriander seeds and red chili, then crush coarsely.',
        'Sauté onion, capsicum, and tomato masala with crushed spices.',
        'Fold in paneer cubes for 3 minutes and enjoy with warm rotis.'
      ]
    },
    {
      id: 'in-d04',
      name: 'Chicken Tikka & Mint Salad Platter',
      category: 'High-Protein Fat-Loss Dinner',
      mealSlot: 'Dinner',
      dietType: 'non_veg',
      goals: ['fat_loss', 'recomp'],
      serving: '160g chicken tikka + 1 roti + salad',
      prepMins: 24,
      calories: 425,
      protein: 45,
      carbs: 26,
      fat: 14,
      fiber: 5,
      image: 'assets/images/meal_chicken_bowl.jpg',
      status: 'active',
      ingredients: [
        '160g boneless chicken breast in dahi-tikka marinade',
        '1 whole wheat phulka roti',
        'Onion-cucumber-tomato kachumber & green pudina chutney'
      ],
      steps: [
        'Grill marinated chicken tikka on high heat until lightly charred and tender.',
        'Plate beside crisp kachumber salad, fresh mint chutney, and 1 phulka.'
      ]
    },
    {
      id: 'in-d05',
      name: 'Tawa Fish Masala, Dal & Steamed Rice',
      category: 'Omega-3 Indian Dinner',
      mealSlot: 'Dinner',
      dietType: 'non_veg',
      goals: ['recomp', 'maintain', 'lean_gain'],
      serving: '150g fish + 1/2 katori dal + rice',
      prepMins: 25,
      calories: 495,
      protein: 38,
      carbs: 48,
      fat: 16,
      fiber: 6,
      image: 'assets/images/meal_chicken_bowl.jpg',
      status: 'active',
      ingredients: [
        '150g rohu, surmai, or salmon fillet marinated in haldi, lal mirch, ajwain & nimbu',
        '1/2 katori plain moong dal',
        '3/4 cup steamed rice & sliced onion'
      ],
      steps: [
        'Coat fish fillets with masala paste and rest 15 minutes.',
        'Shallow pan-sear on a cast-iron tawa in 1.5 tsp mustard oil until golden.',
        'Serve warm with simple yellow dal and steamed rice.'
      ]
    },

    /* ================= POST-WORKOUT (Indian) ================= */
    {
      id: 'in-p01',
      name: 'Masala Chaas & 30g Roasted Chana',
      category: 'Light Recovery Drink',
      mealSlot: 'Post-Workout',
      dietType: 'veg',
      goals: ['fat_loss', 'maintain'],
      serving: '1 glass chaas + 30g chana',
      prepMins: 5,
      calories: 165,
      protein: 11,
      carbs: 22,
      fat: 3,
      fiber: 4,
      image: 'assets/images/meal_sprouts_salad.jpg',
      status: 'active',
      ingredients: [
        '250ml whisked low-fat dahi + water (chaas)',
        'Roasted jeera, pudina, ginger & kala namak',
        '30g roasted bhuna chana'
      ],
      steps: [
        'Blend curd, chilled water, mint, and spices into refreshing chaas.',
        'Pair with roasted chana for quick recovery protein & electrolytes.'
      ]
    },
    {
      id: 'in-p02',
      name: 'Desi Banana Oats & Peanut Milkshake',
      category: 'Mass-Gain Recovery Shake',
      mealSlot: 'Post-Workout',
      dietType: 'veg',
      goals: ['lean_gain', 'recomp'],
      serving: '1 tall glass (400ml)',
      prepMins: 5,
      calories: 390,
      protein: 22,
      carbs: 54,
      fat: 10,
      fiber: 6,
      image: 'assets/images/meal_oats_berries.jpg',
      status: 'active',
      ingredients: [
        '300ml toned milk',
        '1 ripe banana + 35g rolled oats',
        '1 tbsp natural peanut butter & 1 pinch elaichi (cardamom)',
        'Optional: 1/2 scoop whey or plant protein'
      ],
      steps: [
        'Blend milk, banana, oats, peanut butter, and elaichi until smooth and creamy.',
        'Drink chilled within 45 minutes post workout.'
      ]
    },
    {
      id: 'in-p03',
      name: '3 Boiled Egg Whites & 1 Banana',
      category: 'Fast Recovery Eggetarian',
      mealSlot: 'Post-Workout',
      dietType: 'egg',
      goals: ['fat_loss', 'recomp', 'lean_gain'],
      serving: '3 whites + 1 medium banana',
      prepMins: 5,
      calories: 165,
      protein: 13,
      carbs: 28,
      fat: 1,
      fiber: 3,
      image: 'assets/images/meal_egg_bhurji.jpg',
      status: 'active',
      ingredients: [
        '3 boiled egg whites sprinkled with kali mirch',
        '1 ripe banana'
      ],
      steps: [
        'Simple, digest-fast muscle recovery fuel straight after training.'
      ]
    }
  ];

  const TODAY = new Date().toISOString().slice(0, 10);
  function daysAgo(n) {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d.toISOString().slice(0, 10);
  }

  function createDefaultState() {
    return {
      session: {
        loggedIn: true,
        userId: 'usr-arjun',
        role: 'user' // Normal users NEVER see Admin Console
      },
      user: {
        id: 'usr-arjun',
        name: 'Arjun Mehta',
        email: 'arjun.mehta@nutritrack.app',
        role: 'user',
        gender: 'male',
        age: 27,
        heightCm: 178,
        weightKg: 74.4,
        targetWeightKg: 70.0,
        activityLevel: 'moderate',
        goal: 'recomp',
        dietPref: 'veg',
        allergies: 'None',
        healthConditions: 'None',
        mealsPerDay: 6,
        unitSystem: 'metric',
        waterGoalMl: 3000,
        bodyFatSource: 'visual',
        bodyTypeId: 'male_fit',
        bodyFatEstimate: 15,
        onboardingComplete: true,
        notifications: {
          meals: true,
          water: true,
          weeklyReport: true,
          weighIn: false
        },
        joinedAt: '2026-09-12'
      },
      measurements: [
        {
          id: 'ms-1', date: daysAgo(56), weightKg: 77.6, neckCm: 39.2, chestCm: 99.0,
          waistCm: 86.5, hipsCm: 98.5, armsCm: 33.4, thighsCm: 56.2, calvesCm: 36.8,
          shouldersCm: 114.5, notes: 'Starting baseline assessment'
        },
        {
          id: 'ms-2', date: daysAgo(42), weightKg: 76.5, neckCm: 39.0, chestCm: 99.2,
          waistCm: 85.0, hipsCm: 97.6, armsCm: 33.8, thighsCm: 56.0, calvesCm: 36.9,
          shouldersCm: 115.0, notes: 'Consistent morning walks + protein target'
        },
        {
          id: 'ms-3', date: daysAgo(28), weightKg: 75.7, neckCm: 38.8, chestCm: 99.6,
          waistCm: 83.4, hipsCm: 96.8, armsCm: 34.1, thighsCm: 55.8, calvesCm: 37.0,
          shouldersCm: 115.5, notes: 'Energy levels higher, strength improving'
        },
        {
          id: 'ms-4', date: daysAgo(14), weightKg: 75.0, neckCm: 38.6, chestCm: 100.0,
          waistCm: 82.0, hipsCm: 96.2, armsCm: 34.5, thighsCm: 55.6, calvesCm: 37.1,
          shouldersCm: 116.0, notes: 'Down 4.5 cm on waist since start'
        },
        {
          id: 'ms-5', date: TODAY, weightKg: 74.4, neckCm: 38.5, chestCm: 100.4,
          waistCm: 80.8, hipsCm: 95.6, armsCm: 34.8, thighsCm: 55.5, calvesCm: 37.2,
          shouldersCm: 116.5, notes: 'Feeling leaner & strong — recomp on track'
        }
      ],
      foods: FOODS,
      mealLogs: [
        { id: 'ml-1', date: TODAY, mealSlot: 'Breakfast', foodId: 'in-b01', name: 'Vegetable Kanda Poha', servings: 1, calories: 320, protein: 9, carbs: 52, fat: 8, image: 'assets/images/meal_poha_breakfast.jpg', time: '08:15 AM' },
        { id: 'ml-2', date: TODAY, mealSlot: 'Mid-Morning', foodId: 'in-m01', name: 'Moong Sprouts Chaat Salad', servings: 1, calories: 185, protein: 12, carbs: 26, fat: 4, image: 'assets/images/meal_sprouts_salad.jpg', time: '11:00 AM' },
        { id: 'ml-3', date: TODAY, mealSlot: 'Lunch', foodId: 'in-l02', name: 'Palak Paneer, 2 Wheat Rotis & Salad', servings: 1, calories: 470, protein: 26, carbs: 48, fat: 19, image: 'assets/images/meal_roti_dal_paneer.jpg', time: '01:30 PM' }
      ],
      waterLogs: [
        { id: 'wl-1', date: TODAY, amountMl: 500, time: '07:20 AM', note: 'Morning warm water' },
        { id: 'wl-2', date: TODAY, amountMl: 500, time: '10:00 AM', note: 'Mid-morning bottle' },
        { id: 'wl-3', date: TODAY, amountMl: 750, time: '01:10 PM', note: 'Pre & post lunch' },
        { id: 'wl-4', date: TODAY, amountMl: 500, time: '04:00 PM', note: 'Afternoon refill' }
      ],
      dietPlan: null,
      dietPlanMeta: null,
      adminUsers: [
        { id: 'u1', name: 'Arjun Mehta', email: 'arjun.mehta@nutritrack.app', diet: 'veg', goal: 'Recomp', status: 'active', streak: 19 },
        { id: 'u2', name: 'Priya Sharma', email: 'priya.sharma@example.com', diet: 'veg', goal: 'Fat Loss', status: 'active', streak: 14 },
        { id: 'u3', name: 'Rohan Nair', email: 'rohan.nair@example.com', diet: 'non_veg', goal: 'Lean Gain', status: 'active', streak: 27 },
        { id: 'u4', name: 'Kavya Verma', email: 'kavya.verma@example.com', diet: 'egg', goal: 'Maintain', status: 'pending', streak: 6 },
        { id: 'u5', name: 'Siddharth Rao', email: 'sid.rao@example.com', diet: 'non_veg', goal: 'Fat Loss', status: 'active', streak: 11 }
      ]
    };
  }

  return {
    FOODS,
    TODAY,
    daysAgo,
    createDefaultState
  };
})();
