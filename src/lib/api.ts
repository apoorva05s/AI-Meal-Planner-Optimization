const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export interface UserProfileData {
  allergens: string[];
  dietaryPreference: string;
  healthConstraints: string[];
}

export interface PantryItem {
  name: string;
  quantity: number;
  unit: string;
  expiration_date: string;
}

export interface MealPlanRequest {
  user_profile: UserProfileData;
  pantry_items: PantryItem[];
  meals_per_plan?: number;
  population_size?: number;
  generations?: number;
}

export interface MealPlanResponse {
  meal_plans: MealPlan[];
  safe_recipe_count: number;
  total_recipes: number;
}

export interface MealPlan {
  id: string;
  recipes: Recipe[];
  recipe_details?: RecipeDetail[];
  scores: {
    nutrition: number;
    cost: number;
    sustainability: number;
    waste: number;
  };
  explanation: string;
  priority?: string;
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: Ingredient[];
  nutrition: {
    protein: number;
    carbs: number;
    fat: number;
    calories: number;
  };
  dietary_tags: string[];
  prep_time: number;
  servings: number;
  instructions?: string;
}

export interface RecipeDetail {
  recipe: Recipe;
  ingredient_breakdown: {
    from_pantry: Ingredient[];
    need_to_buy: Ingredient[];
  };
}

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
  cost: number;
  carbon_footprint?: number;
  carbonFootprint?: number;
  allergens: string[];
}

export async function generateMealPlans(request: MealPlanRequest): Promise<MealPlanResponse> {
  const response = await fetch(`${API_BASE_URL}/api/meal-plans/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Failed to generate meal plans');
  }

  return response.json();
}

export async function getRecipes(): Promise<Recipe[]> {
  const response = await fetch(`${API_BASE_URL}/api/recipes/`);

  if (!response.ok) {
    throw new Error('Failed to fetch recipes');
  }

  return response.json();
}

