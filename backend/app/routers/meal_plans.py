from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import MealPlanRequest, MealPlanResponse
from app.services.optimizer_service import OptimizerService
from app.services.recipe_service import RecipeService

router = APIRouter()

@router.post("/generate", response_model=MealPlanResponse)
async def generate_meal_plans(
    request: MealPlanRequest,
    db: Session = Depends(get_db)
):
    """
    Generate optimized meal plans using NSGA-II algorithm
    """
    try:
        optimizer_service = OptimizerService()
        recipe_service = RecipeService(db)
        
        # Get all recipes
        recipes = recipe_service.get_all_recipes()
        
        if not recipes:
            raise HTTPException(status_code=404, detail="No recipes found in database")
        
        # Convert user profile and pantry items
        user_profile_dict = {
            "allergens": request.user_profile.allergens,
            "dietary_preference": request.user_profile.dietary_preference,
            "health_constraints": request.user_profile.health_constraints
        }
        
        pantry_items_dict = [
            {
                "id": f"pantry_{i}",
                "name": item.name,
                "quantity": item.quantity,
                "unit": item.unit,
                "expirationDate": item.expiration_date
            }
            for i, item in enumerate(request.pantry_items)
        ]
        
        # Generate meal plans
        result = optimizer_service.generate_meal_plans(
            recipes=recipes,
            user_profile=user_profile_dict,
            pantry_items=pantry_items_dict,
            meals_per_plan=request.meals_per_plan,
            population_size=request.population_size,
            generations=request.generations
        )
        
        return result
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating meal plans: {str(e)}")

