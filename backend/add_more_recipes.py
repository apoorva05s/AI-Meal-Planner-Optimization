"""
Script to add more diverse recipes to expand the dataset
This helps with better meal plan generation when the model is trained on a small dataset
"""
import sys
from pathlib import Path
sys.path.append(str(Path(__file__).parent))

from app.database import SessionLocal, Base, engine
from app.services.recipe_service import RecipeService

# Additional diverse recipes
ADDITIONAL_RECIPES = [
    {
        "id": "r16",
        "name": "Mediterranean Quinoa Bowl",
        "ingredients": [
            {"name": "Quinoa", "quantity": 0.4, "unit": "lbs", "cost": 2.0, "carbonFootprint": 1.6, "allergens": []},
            {"name": "Cucumber", "quantity": 0.3, "unit": "lbs", "cost": 0.8, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Tomatoes", "quantity": 0.3, "unit": "lbs", "cost": 0.8, "carbonFootprint": 1.1, "allergens": []},
            {"name": "Olives", "quantity": 0.1, "unit": "lbs", "cost": 1.0, "carbonFootprint": 1.7, "allergens": []},
            {"name": "Feta Cheese", "quantity": 0.15, "unit": "lbs", "cost": 1.9, "carbonFootprint": 6.0, "allergens": ["Milk"]},
            {"name": "Olive Oil", "quantity": 2, "unit": "tbsp", "cost": 0.5, "carbonFootprint": 0.4, "allergens": []}
        ],
        "nutrition": {"protein": 18, "carbs": 52, "fat": 16, "calories": 420},
        "dietary_tags": ["vegetarian", "gluten-free"],
        "prepTime": 30,
        "servings": 2
    },
    {
        "id": "r17",
        "name": "Black Bean Burgers",
        "ingredients": [
            {"name": "Black Beans", "quantity": 0.5, "unit": "lbs", "cost": 1.5, "carbonFootprint": 1.3, "allergens": []},
            {"name": "Bread Crumbs", "quantity": 0.15, "unit": "lbs", "cost": 0.75, "carbonFootprint": 1.2, "allergens": ["Wheat"]},
            {"name": "Onions", "quantity": 0.2, "unit": "lbs", "cost": 0.3, "carbonFootprint": 0.2, "allergens": []},
            {"name": "Garlic", "quantity": 2, "unit": "cloves", "cost": 0.2, "carbonFootprint": 0.1, "allergens": []},
            {"name": "Eggs", "quantity": 1, "unit": "pieces", "cost": 0.3, "carbonFootprint": 1.9, "allergens": ["Eggs"]},
            {"name": "Bread", "quantity": 4, "unit": "slices", "cost": 0.8, "carbonFootprint": 0.6, "allergens": ["Wheat"]}
        ],
        "nutrition": {"protein": 24, "carbs": 58, "fat": 8, "calories": 380},
        "dietary_tags": ["vegetarian"],
        "prepTime": 40,
        "servings": 2
    },
    {
        "id": "r18",
        "name": "Thai Green Curry with Tofu",
        "ingredients": [
            {"name": "Tofu", "quantity": 0.6, "unit": "lbs", "cost": 2.4, "carbonFootprint": 2.4, "allergens": ["Soy"]},
            {"name": "Coconut Milk", "quantity": 1.5, "unit": "cups", "cost": 2.7, "carbonFootprint": 5.3, "allergens": ["Tree Nuts"]},
            {"name": "Bell Peppers", "quantity": 2, "unit": "pieces", "cost": 2.0, "carbonFootprint": 0.7, "allergens": []},
            {"name": "Broccoli", "quantity": 0.3, "unit": "lbs", "cost": 1.0, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Rice", "quantity": 0.5, "unit": "lbs", "cost": 0.6, "carbonFootprint": 2.7, "allergens": []},
            {"name": "Lime", "quantity": 1, "unit": "pieces", "cost": 0.3, "carbonFootprint": 0.2, "allergens": []}
        ],
        "nutrition": {"protein": 28, "carbs": 55, "fat": 22, "calories": 510},
        "dietary_tags": ["vegan", "vegetarian"],
        "prepTime": 30,
        "servings": 3
    },
    {
        "id": "r19",
        "name": "Grilled Fish Tacos",
        "ingredients": [
            {"name": "White Fish", "quantity": 0.5, "unit": "lbs", "cost": 6.0, "carbonFootprint": 8.5, "allergens": ["Fish"]},
            {"name": "Tortillas", "quantity": 6, "unit": "pieces", "cost": 1.5, "carbonFootprint": 1.2, "allergens": ["Wheat"]},
            {"name": "Cabbage", "quantity": 0.25, "unit": "lbs", "cost": 0.6, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Avocado", "quantity": 1, "unit": "pieces", "cost": 1.5, "carbonFootprint": 0.8, "allergens": []},
            {"name": "Lime", "quantity": 2, "unit": "pieces", "cost": 0.6, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Cilantro", "quantity": 0.05, "unit": "lbs", "cost": 0.3, "carbonFootprint": 0.1, "allergens": []}
        ],
        "nutrition": {"protein": 32, "carbs": 38, "fat": 16, "calories": 420},
        "dietary_tags": ["pescatarian", "gluten-free"],
        "prepTime": 25,
        "servings": 2
    },
    {
        "id": "r20",
        "name": "Mushroom Risotto",
        "ingredients": [
            {"name": "Arborio Rice", "quantity": 0.5, "unit": "lbs", "cost": 1.8, "carbonFootprint": 2.7, "allergens": []},
            {"name": "Mushrooms", "quantity": 0.4, "unit": "lbs", "cost": 2.5, "carbonFootprint": 0.8, "allergens": []},
            {"name": "Onions", "quantity": 0.25, "unit": "lbs", "cost": 0.3, "carbonFootprint": 0.3, "allergens": []},
            {"name": "Garlic", "quantity": 3, "unit": "cloves", "cost": 0.3, "carbonFootprint": 0.15, "allergens": []},
            {"name": "Parmesan", "quantity": 0.15, "unit": "lbs", "cost": 2.3, "carbonFootprint": 8.0, "allergens": ["Milk"]},
            {"name": "Olive Oil", "quantity": 2, "unit": "tbsp", "cost": 0.5, "carbonFootprint": 0.4, "allergens": []}
        ],
        "nutrition": {"protein": 16, "carbs": 62, "fat": 14, "calories": 410},
        "dietary_tags": ["vegetarian", "gluten-free"],
        "prepTime": 45,
        "servings": 3
    },
    {
        "id": "r21",
        "name": "Vegetable Pad Thai",
        "ingredients": [
            {"name": "Rice Noodles", "quantity": 0.4, "unit": "lbs", "cost": 1.2, "carbonFootprint": 1.8, "allergens": []},
            {"name": "Tofu", "quantity": 0.4, "unit": "lbs", "cost": 1.6, "carbonFootprint": 1.6, "allergens": ["Soy"]},
            {"name": "Carrots", "quantity": 0.2, "unit": "lbs", "cost": 0.4, "carbonFootprint": 0.2, "allergens": []},
            {"name": "Bean Sprouts", "quantity": 0.2, "unit": "lbs", "cost": 0.8, "carbonFootprint": 0.3, "allergens": []},
            {"name": "Peanuts", "quantity": 0.1, "unit": "lbs", "cost": 0.9, "carbonFootprint": 1.2, "allergens": ["Peanuts"]},
            {"name": "Lime", "quantity": 1, "unit": "pieces", "cost": 0.3, "carbonFootprint": 0.2, "allergens": []}
        ],
        "nutrition": {"protein": 20, "carbs": 68, "fat": 14, "calories": 450},
        "dietary_tags": ["vegan", "vegetarian"],
        "prepTime": 30,
        "servings": 2
    },
    {
        "id": "r22",
        "name": "Chicken and Vegetable Skewers",
        "ingredients": [
            {"name": "Chicken Breast", "quantity": 0.5, "unit": "lbs", "cost": 3.5, "carbonFootprint": 6.9, "allergens": []},
            {"name": "Bell Peppers", "quantity": 2, "unit": "pieces", "cost": 2.0, "carbonFootprint": 0.7, "allergens": []},
            {"name": "Zucchini", "quantity": 0.3, "unit": "lbs", "cost": 1.2, "carbonFootprint": 0.5, "allergens": []},
            {"name": "Onions", "quantity": 0.2, "unit": "lbs", "cost": 0.3, "carbonFootprint": 0.2, "allergens": []},
            {"name": "Olive Oil", "quantity": 2, "unit": "tbsp", "cost": 0.5, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Lemon", "quantity": 1, "unit": "pieces", "cost": 0.5, "carbonFootprint": 0.3, "allergens": []}
        ],
        "nutrition": {"protein": 36, "carbs": 18, "fat": 12, "calories": 320},
        "dietary_tags": ["gluten-free"],
        "prepTime": 30,
        "servings": 2
    },
    {
        "id": "r23",
        "name": "Sweet Potato and Black Bean Bowl",
        "ingredients": [
            {"name": "Sweet Potatoes", "quantity": 0.6, "unit": "lbs", "cost": 1.2, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Black Beans", "quantity": 0.4, "unit": "lbs", "cost": 1.2, "carbonFootprint": 1.1, "allergens": []},
            {"name": "Corn", "quantity": 0.3, "unit": "lbs", "cost": 0.8, "carbonFootprint": 0.5, "allergens": []},
            {"name": "Avocado", "quantity": 1, "unit": "pieces", "cost": 1.5, "carbonFootprint": 0.8, "allergens": []},
            {"name": "Lime", "quantity": 1, "unit": "pieces", "cost": 0.3, "carbonFootprint": 0.2, "allergens": []},
            {"name": "Cilantro", "quantity": 0.05, "unit": "lbs", "cost": 0.3, "carbonFootprint": 0.1, "allergens": []}
        ],
        "nutrition": {"protein": 18, "carbs": 72, "fat": 12, "calories": 460},
        "dietary_tags": ["vegan", "vegetarian", "gluten-free"],
        "prepTime": 35,
        "servings": 2
    },
    {
        "id": "r24",
        "name": "Baked Cod with Vegetables",
        "ingredients": [
            {"name": "Cod", "quantity": 0.5, "unit": "lbs", "cost": 5.5, "carbonFootprint": 7.2, "allergens": ["Fish"]},
            {"name": "Potatoes", "quantity": 0.5, "unit": "lbs", "cost": 0.6, "carbonFootprint": 0.3, "allergens": []},
            {"name": "Carrots", "quantity": 0.3, "unit": "lbs", "cost": 0.6, "carbonFootprint": 0.3, "allergens": []},
            {"name": "Broccoli", "quantity": 0.3, "unit": "lbs", "cost": 1.0, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Olive Oil", "quantity": 2, "unit": "tbsp", "cost": 0.5, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Lemon", "quantity": 1, "unit": "pieces", "cost": 0.5, "carbonFootprint": 0.3, "allergens": []}
        ],
        "nutrition": {"protein": 38, "carbs": 42, "fat": 8, "calories": 380},
        "dietary_tags": ["pescatarian", "gluten-free"],
        "prepTime": 40,
        "servings": 2
    },
    {
        "id": "r25",
        "name": "Red Lentil Dal",
        "ingredients": [
            {"name": "Red Lentils", "quantity": 0.5, "unit": "lbs", "cost": 1.1, "carbonFootprint": 0.9, "allergens": []},
            {"name": "Onions", "quantity": 0.3, "unit": "lbs", "cost": 0.4, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Tomatoes", "quantity": 0.3, "unit": "lbs", "cost": 0.8, "carbonFootprint": 1.1, "allergens": []},
            {"name": "Garlic", "quantity": 4, "unit": "cloves", "cost": 0.4, "carbonFootprint": 0.2, "allergens": []},
            {"name": "Ginger", "quantity": 0.05, "unit": "lbs", "cost": 0.5, "carbonFootprint": 0.2, "allergens": []},
            {"name": "Rice", "quantity": 0.5, "unit": "lbs", "cost": 0.6, "carbonFootprint": 2.7, "allergens": []}
        ],
        "nutrition": {"protein": 26, "carbs": 68, "fat": 4, "calories": 410},
        "dietary_tags": ["vegan", "vegetarian", "gluten-free"],
        "prepTime": 40,
        "servings": 3
    }
]

if __name__ == "__main__":
    # Create tables if needed
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    try:
        from app.models import Recipe as RecipeModel
        service = RecipeService(db)
        service.seed_recipes(ADDITIONAL_RECIPES)
        total_count = db.query(RecipeModel).count()
        print(f"✓ Added {len(ADDITIONAL_RECIPES)} additional recipes successfully!")
        print(f"Total recipes in database: {total_count}")
    finally:
        db.close()

