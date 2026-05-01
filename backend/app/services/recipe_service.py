from sqlalchemy.orm import Session
from app.models import Recipe as RecipeModel
from app.schemas import Recipe, Ingredient, Nutrition
from typing import List, Dict, Any
import json

class RecipeService:
    def __init__(self, db: Session):
        self.db = db
    
    def get_all_recipes(self, skip: int = 0, limit: int = 100) -> List[Dict[str, Any]]:
        """
        Get all recipes from database and convert to frontend format
        """
        recipes = self.db.query(RecipeModel).offset(skip).limit(limit).all()
        
        result = []
        for recipe in recipes:
            # Convert database format to frontend format
            recipe_dict = {
                "id": recipe.id,
                "name": recipe.name,
                "ingredients": recipe.ingredients if isinstance(recipe.ingredients, list) else json.loads(recipe.ingredients) if isinstance(recipe.ingredients, str) else [],
                "nutrition": recipe.nutrition if isinstance(recipe.nutrition, dict) else json.loads(recipe.nutrition) if isinstance(recipe.nutrition, str) else {},
                "dietary_tags": recipe.dietary_tags if isinstance(recipe.dietary_tags, list) else json.loads(recipe.dietary_tags) if isinstance(recipe.dietary_tags, str) else [],
                "prepTime": recipe.prep_time,
                "servings": recipe.servings,
                "instructions": recipe.instructions if hasattr(recipe, 'instructions') and recipe.instructions else None
            }
            result.append(recipe_dict)
        
        return result
    
    def get_recipe_by_id(self, recipe_id: str) -> Dict[str, Any] | None:
        """
        Get a recipe by ID
        """
        recipe = self.db.query(RecipeModel).filter(RecipeModel.id == recipe_id).first()
        if not recipe:
            return None
        
        return {
            "id": recipe.id,
            "name": recipe.name,
            "ingredients": recipe.ingredients if isinstance(recipe.ingredients, list) else json.loads(recipe.ingredients) if isinstance(recipe.ingredients, str) else [],
            "nutrition": recipe.nutrition if isinstance(recipe.nutrition, dict) else json.loads(recipe.nutrition) if isinstance(recipe.nutrition, str) else {},
            "dietary_tags": recipe.dietary_tags if isinstance(recipe.dietary_tags, list) else json.loads(recipe.dietary_tags) if isinstance(recipe.dietary_tags, str) else [],
            "prepTime": recipe.prep_time,
            "servings": recipe.servings
        }
    
    def seed_recipes(self, recipes: List[Dict[str, Any]]):
        """
        Seed recipes into database
        """
        for recipe_data in recipes:
            existing = self.db.query(RecipeModel).filter(RecipeModel.id == recipe_data["id"]).first()
            if not existing:
                recipe = RecipeModel(
                    id=recipe_data["id"],
                    name=recipe_data["name"],
                    ingredients=json.dumps(recipe_data["ingredients"]),
                    nutrition=json.dumps(recipe_data["nutrition"]),
                    dietary_tags=json.dumps(recipe_data["dietary_tags"]),
                    prep_time=recipe_data["prepTime"],
                    servings=recipe_data["servings"],
                    instructions=recipe_data.get("instructions")
                )
                self.db.add(recipe)
        
        self.db.commit()

