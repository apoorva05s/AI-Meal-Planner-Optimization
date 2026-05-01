from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import Recipe
from app.services.recipe_service import RecipeService

router = APIRouter()

@router.get("/", response_model=list[Recipe])
async def get_recipes(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """
    Get all recipes
    """
    recipe_service = RecipeService(db)
    recipes = recipe_service.get_all_recipes(skip=skip, limit=limit)
    return recipes

@router.get("/{recipe_id}", response_model=Recipe)
async def get_recipe(
    recipe_id: str,
    db: Session = Depends(get_db)
):
    """
    Get a specific recipe by ID
    """
    recipe_service = RecipeService(db)
    recipe = recipe_service.get_recipe_by_id(recipe_id)
    if not recipe:
        raise HTTPException(status_code=404, detail="Recipe not found")
    return recipe

