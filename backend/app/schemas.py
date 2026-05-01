from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class UserProfileBase(BaseModel):
    allergens: List[str] = []
    dietary_preference: str = "none"
    health_constraints: List[str] = []

class UserProfileCreate(UserProfileBase):
    pass

class UserProfile(UserProfileBase):
    id: int
    
    class Config:
        from_attributes = True

class PantryItemBase(BaseModel):
    name: str
    quantity: float
    unit: str
    expiration_date: str

class PantryItemCreate(PantryItemBase):
    pass

class PantryItem(PantryItemBase):
    id: int
    
    class Config:
        from_attributes = True

class Ingredient(BaseModel):
    name: str
    quantity: float
    unit: str
    cost: float
    carbon_footprint: float
    allergens: List[str] = []

class Nutrition(BaseModel):
    protein: float
    carbs: float
    fat: float
    calories: float

class RecipeBase(BaseModel):
    id: str
    name: str
    ingredients: List[Ingredient]
    nutrition: Nutrition
    dietary_tags: List[str]
    prep_time: int
    servings: int
    instructions: Optional[str] = None

class Recipe(RecipeBase):
    class Config:
        from_attributes = True

class ObjectiveScores(BaseModel):
    nutrition: float
    cost: float
    sustainability: float
    waste: float

class IngredientBreakdown(BaseModel):
    from_pantry: List[Ingredient]
    need_to_buy: List[Ingredient]

class RecipeDetails(BaseModel):
    recipe: RecipeBase
    ingredient_breakdown: IngredientBreakdown

class MealPlanBase(BaseModel):
    id: str
    recipes: List[RecipeBase]
    recipe_details: Optional[List[RecipeDetails]] = None
    scores: ObjectiveScores
    explanation: str
    priority: Optional[str] = None  # e.g., "High Nutrition", "Low Cost", "Eco-Friendly"

class MealPlan(MealPlanBase):
    class Config:
        from_attributes = True

class MealPlanRequest(BaseModel):
    user_profile: UserProfileBase
    pantry_items: List[PantryItemBase]
    meals_per_plan: int = 3
    population_size: int = 50
    generations: int = 100

class MealPlanResponse(BaseModel):
    meal_plans: List[MealPlan]
    safe_recipe_count: int
    total_recipes: int

