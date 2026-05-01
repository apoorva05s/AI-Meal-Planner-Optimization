import { Recipe } from '../App';

export const RECIPE_DATABASE: Recipe[] = [
  {
    id: 'r1',
    name: 'Grilled Chicken Salad',
    ingredients: [
      { name: 'Chicken Breast', quantity: 0.5, unit: 'lbs', cost: 3.5, carbonFootprint: 6.9, allergens: [] },
      { name: 'Spinach', quantity: 0.25, unit: 'lbs', cost: 1.2, carbonFootprint: 0.2, allergens: [] },
      { name: 'Tomatoes', quantity: 0.3, unit: 'lbs', cost: 0.8, carbonFootprint: 1.1, allergens: [] },
      { name: 'Olive Oil', quantity: 2, unit: 'tbsp', cost: 0.5, carbonFootprint: 0.4, allergens: [] },
      { name: 'Garlic', quantity: 2, unit: 'cloves', cost: 0.2, carbonFootprint: 0.1, allergens: [] }
    ],
    nutrition: { protein: 35, carbs: 12, fat: 18, calories: 350 },
    dietary_tags: ['gluten-free', 'pescatarian'],
    prepTime: 25,
    servings: 2
  },
  {
    id: 'r2',
    name: 'Vegan Buddha Bowl',
    ingredients: [
      { name: 'Rice', quantity: 0.5, unit: 'lbs', cost: 0.6, carbonFootprint: 2.7, allergens: [] },
      { name: 'Broccoli', quantity: 0.3, unit: 'lbs', cost: 1.0, carbonFootprint: 0.4, allergens: [] },
      { name: 'Carrots', quantity: 0.2, unit: 'lbs', cost: 0.4, carbonFootprint: 0.2, allergens: [] },
      { name: 'Chickpeas', quantity: 0.25, unit: 'lbs', cost: 0.8, carbonFootprint: 0.9, allergens: [] },
      { name: 'Tahini', quantity: 2, unit: 'tbsp', cost: 0.7, carbonFootprint: 0.3, allergens: ['Sesame'] }
    ],
    nutrition: { protein: 18, carbs: 65, fat: 12, calories: 420 },
    dietary_tags: ['vegan', 'vegetarian', 'gluten-free'],
    prepTime: 30,
    servings: 2
  },
  {
    id: 'r3',
    name: 'Beef Stir Fry',
    ingredients: [
      { name: 'Ground Beef', quantity: 0.5, unit: 'lbs', cost: 4.0, carbonFootprint: 27.0, allergens: [] },
      { name: 'Bell Peppers', quantity: 2, unit: 'pieces', cost: 2.0, carbonFootprint: 0.7, allergens: [] },
      { name: 'Onions', quantity: 0.25, unit: 'lbs', cost: 0.3, carbonFootprint: 0.3, allergens: [] },
      { name: 'Soy Sauce', quantity: 3, unit: 'tbsp', cost: 0.4, carbonFootprint: 0.5, allergens: ['Soy', 'Wheat'] },
      { name: 'Rice', quantity: 0.4, unit: 'lbs', cost: 0.5, carbonFootprint: 2.2, allergens: [] }
    ],
    nutrition: { protein: 32, carbs: 48, fat: 22, calories: 520 },
    dietary_tags: ['pescatarian'],
    prepTime: 20,
    servings: 2
  },
  {
    id: 'r4',
    name: 'Salmon with Roasted Vegetables',
    ingredients: [
      { name: 'Salmon', quantity: 0.5, unit: 'lbs', cost: 8.0, carbonFootprint: 11.9, allergens: ['Fish'] },
      { name: 'Potatoes', quantity: 0.5, unit: 'lbs', cost: 0.6, carbonFootprint: 0.3, allergens: [] },
      { name: 'Broccoli', quantity: 0.3, unit: 'lbs', cost: 1.0, carbonFootprint: 0.4, allergens: [] },
      { name: 'Olive Oil', quantity: 2, unit: 'tbsp', cost: 0.5, carbonFootprint: 0.4, allergens: [] },
      { name: 'Lemon', quantity: 1, unit: 'pieces', cost: 0.5, carbonFootprint: 0.3, allergens: [] }
    ],
    nutrition: { protein: 40, carbs: 35, fat: 20, calories: 480 },
    dietary_tags: ['gluten-free', 'pescatarian', 'keto'],
    prepTime: 35,
    servings: 2
  },
  {
    id: 'r5',
    name: 'Vegetarian Pasta Primavera',
    ingredients: [
      { name: 'Pasta', quantity: 0.5, unit: 'lbs', cost: 1.2, carbonFootprint: 1.5, allergens: ['Wheat'] },
      { name: 'Tomatoes', quantity: 0.4, unit: 'lbs', cost: 1.0, carbonFootprint: 1.5, allergens: [] },
      { name: 'Garlic', quantity: 3, unit: 'cloves', cost: 0.3, carbonFootprint: 0.15, allergens: [] },
      { name: 'Spinach', quantity: 0.2, unit: 'lbs', cost: 0.9, carbonFootprint: 0.15, allergens: [] },
      { name: 'Olive Oil', quantity: 3, unit: 'tbsp', cost: 0.7, carbonFootprint: 0.6, allergens: [] },
      { name: 'Parmesan', quantity: 0.1, unit: 'lbs', cost: 1.5, carbonFootprint: 5.3, allergens: ['Milk'] }
    ],
    nutrition: { protein: 15, carbs: 58, fat: 16, calories: 430 },
    dietary_tags: ['vegetarian'],
    prepTime: 25,
    servings: 2
  },
  {
    id: 'r6',
    name: 'Chicken Curry',
    ingredients: [
      { name: 'Chicken Breast', quantity: 0.6, unit: 'lbs', cost: 4.2, carbonFootprint: 8.3, allergens: [] },
      { name: 'Onions', quantity: 0.3, unit: 'lbs', cost: 0.4, carbonFootprint: 0.4, allergens: [] },
      { name: 'Tomatoes', quantity: 0.3, unit: 'lbs', cost: 0.8, carbonFootprint: 1.1, allergens: [] },
      { name: 'Coconut Milk', quantity: 1, unit: 'cups', cost: 1.8, carbonFootprint: 3.5, allergens: ['Tree Nuts'] },
      { name: 'Rice', quantity: 0.5, unit: 'lbs', cost: 0.6, carbonFootprint: 2.7, allergens: [] },
      { name: 'Garlic', quantity: 3, unit: 'cloves', cost: 0.3, carbonFootprint: 0.15, allergens: [] }
    ],
    nutrition: { protein: 38, carbs: 52, fat: 24, calories: 570 },
    dietary_tags: ['gluten-free'],
    prepTime: 40,
    servings: 3
  },
  {
    id: 'r7',
    name: 'Quinoa Stuffed Bell Peppers',
    ingredients: [
      { name: 'Bell Peppers', quantity: 4, unit: 'pieces', cost: 4.0, carbonFootprint: 1.4, allergens: [] },
      { name: 'Quinoa', quantity: 0.3, unit: 'lbs', cost: 1.5, carbonFootprint: 1.2, allergens: [] },
      { name: 'Black Beans', quantity: 0.3, unit: 'lbs', cost: 0.9, carbonFootprint: 0.8, allergens: [] },
      { name: 'Onions', quantity: 0.2, unit: 'lbs', cost: 0.3, carbonFootprint: 0.2, allergens: [] },
      { name: 'Tomatoes', quantity: 0.3, unit: 'lbs', cost: 0.8, carbonFootprint: 1.1, allergens: [] },
      { name: 'Cheese', quantity: 0.15, unit: 'lbs', cost: 1.8, carbonFootprint: 6.0, allergens: ['Milk'] }
    ],
    nutrition: { protein: 20, carbs: 48, fat: 14, calories: 390 },
    dietary_tags: ['vegetarian', 'gluten-free'],
    prepTime: 50,
    servings: 4
  },
  {
    id: 'r8',
    name: 'Egg Fried Rice',
    ingredients: [
      { name: 'Rice', quantity: 0.5, unit: 'lbs', cost: 0.6, carbonFootprint: 2.7, allergens: [] },
      { name: 'Eggs', quantity: 3, unit: 'pieces', cost: 0.9, carbonFootprint: 5.7, allergens: ['Eggs'] },
      { name: 'Carrots', quantity: 0.15, unit: 'lbs', cost: 0.3, carbonFootprint: 0.15, allergens: [] },
      { name: 'Peas', quantity: 0.2, unit: 'lbs', cost: 0.7, carbonFootprint: 0.9, allergens: [] },
      { name: 'Soy Sauce', quantity: 2, unit: 'tbsp', cost: 0.3, carbonFootprint: 0.3, allergens: ['Soy', 'Wheat'] },
      { name: 'Garlic', quantity: 2, unit: 'cloves', cost: 0.2, carbonFootprint: 0.1, allergens: [] }
    ],
    nutrition: { protein: 16, carbs: 54, fat: 12, calories: 380 },
    dietary_tags: ['vegetarian'],
    prepTime: 20,
    servings: 2
  },
  {
    id: 'r9',
    name: 'Lentil Soup',
    ingredients: [
      { name: 'Lentils', quantity: 0.5, unit: 'lbs', cost: 1.0, carbonFootprint: 0.9, allergens: [] },
      { name: 'Carrots', quantity: 0.3, unit: 'lbs', cost: 0.6, carbonFootprint: 0.3, allergens: [] },
      { name: 'Onions', quantity: 0.25, unit: 'lbs', cost: 0.3, carbonFootprint: 0.3, allergens: [] },
      { name: 'Tomatoes', quantity: 0.3, unit: 'lbs', cost: 0.8, carbonFootprint: 1.1, allergens: [] },
      { name: 'Garlic', quantity: 3, unit: 'cloves', cost: 0.3, carbonFootprint: 0.15, allergens: [] },
      { name: 'Olive Oil', quantity: 2, unit: 'tbsp', cost: 0.5, carbonFootprint: 0.4, allergens: [] }
    ],
    nutrition: { protein: 22, carbs: 45, fat: 8, calories: 330 },
    dietary_tags: ['vegan', 'vegetarian', 'gluten-free'],
    prepTime: 45,
    servings: 4
  },
  {
    id: 'r10',
    name: 'Shrimp Tacos',
    ingredients: [
      { name: 'Shrimp', quantity: 0.5, unit: 'lbs', cost: 7.0, carbonFootprint: 18.2, allergens: ['Shellfish'] },
      { name: 'Tortillas', quantity: 6, unit: 'pieces', cost: 1.5, carbonFootprint: 1.2, allergens: ['Wheat'] },
      { name: 'Cabbage', quantity: 0.2, unit: 'lbs', cost: 0.5, carbonFootprint: 0.3, allergens: [] },
      { name: 'Lime', quantity: 2, unit: 'pieces', cost: 0.6, carbonFootprint: 0.4, allergens: [] },
      { name: 'Avocado', quantity: 1, unit: 'pieces', cost: 1.5, carbonFootprint: 0.8, allergens: [] },
      { name: 'Cilantro', quantity: 0.05, unit: 'lbs', cost: 0.3, carbonFootprint: 0.1, allergens: [] }
    ],
    nutrition: { protein: 28, carbs: 42, fat: 18, calories: 440 },
    dietary_tags: ['pescatarian'],
    prepTime: 20,
    servings: 2
  },
  {
    id: 'r11',
    name: 'Vegetable Omelet',
    ingredients: [
      { name: 'Eggs', quantity: 4, unit: 'pieces', cost: 1.2, carbonFootprint: 7.6, allergens: ['Eggs'] },
      { name: 'Bell Peppers', quantity: 1, unit: 'pieces', cost: 1.0, carbonFootprint: 0.35, allergens: [] },
      { name: 'Onions', quantity: 0.1, unit: 'lbs', cost: 0.15, carbonFootprint: 0.1, allergens: [] },
      { name: 'Spinach', quantity: 0.1, unit: 'lbs', cost: 0.5, carbonFootprint: 0.08, allergens: [] },
      { name: 'Cheese', quantity: 0.1, unit: 'lbs', cost: 1.2, carbonFootprint: 4.0, allergens: ['Milk'] },
      { name: 'Butter', quantity: 1, unit: 'tbsp', cost: 0.3, carbonFootprint: 11.9, allergens: ['Milk'] }
    ],
    nutrition: { protein: 24, carbs: 8, fat: 28, calories: 360 },
    dietary_tags: ['vegetarian', 'gluten-free', 'keto'],
    prepTime: 15,
    servings: 2
  },
  {
    id: 'r12',
    name: 'Chickpea Curry',
    ingredients: [
      { name: 'Chickpeas', quantity: 0.5, unit: 'lbs', cost: 1.6, carbonFootprint: 1.8, allergens: [] },
      { name: 'Tomatoes', quantity: 0.4, unit: 'lbs', cost: 1.0, carbonFootprint: 1.5, allergens: [] },
      { name: 'Onions', quantity: 0.3, unit: 'lbs', cost: 0.4, carbonFootprint: 0.4, allergens: [] },
      { name: 'Coconut Milk', quantity: 1, unit: 'cups', cost: 1.8, carbonFootprint: 3.5, allergens: ['Tree Nuts'] },
      { name: 'Spinach', quantity: 0.2, unit: 'lbs', cost: 0.9, carbonFootprint: 0.15, allergens: [] },
      { name: 'Rice', quantity: 0.5, unit: 'lbs', cost: 0.6, carbonFootprint: 2.7, allergens: [] }
    ],
    nutrition: { protein: 20, carbs: 62, fat: 18, calories: 480 },
    dietary_tags: ['vegan', 'vegetarian', 'gluten-free'],
    prepTime: 35,
    servings: 3
  },
  {
    id: 'r13',
    name: 'Greek Salad with Feta',
    ingredients: [
      { name: 'Tomatoes', quantity: 0.5, unit: 'lbs', cost: 1.3, carbonFootprint: 1.9, allergens: [] },
      { name: 'Cucumber', quantity: 0.3, unit: 'lbs', cost: 0.8, carbonFootprint: 0.4, allergens: [] },
      { name: 'Onions', quantity: 0.15, unit: 'lbs', cost: 0.2, carbonFootprint: 0.2, allergens: [] },
      { name: 'Olives', quantity: 0.15, unit: 'lbs', cost: 1.5, carbonFootprint: 2.5, allergens: [] },
      { name: 'Feta Cheese', quantity: 0.2, unit: 'lbs', cost: 2.5, carbonFootprint: 8.0, allergens: ['Milk'] },
      { name: 'Olive Oil', quantity: 3, unit: 'tbsp', cost: 0.7, carbonFootprint: 0.6, allergens: [] }
    ],
    nutrition: { protein: 12, carbs: 15, fat: 22, calories: 290 },
    dietary_tags: ['vegetarian', 'gluten-free', 'keto'],
    prepTime: 15,
    servings: 2
  },
  {
    id: 'r14',
    name: 'Turkey Meatballs with Marinara',
    ingredients: [
      { name: 'Ground Turkey', quantity: 0.5, unit: 'lbs', cost: 3.0, carbonFootprint: 10.9, allergens: [] },
      { name: 'Bread Crumbs', quantity: 0.1, unit: 'lbs', cost: 0.5, carbonFootprint: 0.8, allergens: ['Wheat'] },
      { name: 'Eggs', quantity: 1, unit: 'pieces', cost: 0.3, carbonFootprint: 1.9, allergens: ['Eggs'] },
      { name: 'Tomatoes', quantity: 0.5, unit: 'lbs', cost: 1.3, carbonFootprint: 1.9, allergens: [] },
      { name: 'Garlic', quantity: 3, unit: 'cloves', cost: 0.3, carbonFootprint: 0.15, allergens: [] },
      { name: 'Pasta', quantity: 0.4, unit: 'lbs', cost: 1.0, carbonFootprint: 1.2, allergens: ['Wheat'] }
    ],
    nutrition: { protein: 30, carbs: 48, fat: 14, calories: 440 },
    dietary_tags: [],
    prepTime: 35,
    servings: 2
  },
  {
    id: 'r15',
    name: 'Tofu Stir Fry',
    ingredients: [
      { name: 'Tofu', quantity: 0.5, unit: 'lbs', cost: 2.0, carbonFootprint: 2.0, allergens: ['Soy'] },
      { name: 'Broccoli', quantity: 0.3, unit: 'lbs', cost: 1.0, carbonFootprint: 0.4, allergens: [] },
      { name: 'Bell Peppers', quantity: 2, unit: 'pieces', cost: 2.0, carbonFootprint: 0.7, allergens: [] },
      { name: 'Carrots', quantity: 0.2, unit: 'lbs', cost: 0.4, carbonFootprint: 0.2, allergens: [] },
      { name: 'Soy Sauce', quantity: 3, unit: 'tbsp', cost: 0.4, carbonFootprint: 0.5, allergens: ['Soy', 'Wheat'] },
      { name: 'Rice', quantity: 0.5, unit: 'lbs', cost: 0.6, carbonFootprint: 2.7, allergens: [] }
    ],
    nutrition: { protein: 22, carbs: 58, fat: 10, calories: 400 },
    dietary_tags: ['vegan', 'vegetarian'],
    prepTime: 25,
    servings: 2
  }
];
