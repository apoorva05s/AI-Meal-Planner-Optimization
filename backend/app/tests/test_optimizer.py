from app.services.optimizer_service import OptimizerService

optimizer = OptimizerService()

def test_filter_safe_recipes_diabetes():
    sample_recipes = [
        {
            "name": "Sugar Rice",
            "ingredients": [
                {"name": "rice", "allergens": []},
                {"name": "sugar", "allergens": []}
            ],
            "allergens": [],
            "dietary_tags": ["vegan"],
            "nutrition": {"carbs": 150, "protein": 5, "fat": 1},
            "cost": 20,
            "carbonFootprint": 1.2
        },
        {
            "name": "Salad",
            "ingredients": [
                {"name": "lettuce", "allergens": []},
                {"name": "tomato", "allergens": []}
            ],
            "allergens": [],
            "dietary_tags": ["vegan"],
            "nutrition": {"carbs": 20, "protein": 4, "fat": 1},
            "cost": 15,
            "carbonFootprint": 0.5
        }
    ]

    user_profile = {
        "allergens": [],
        "dietary_preference": "vegan",
        "health_constraints": ["Diabetes"]
    }

    pantry = []

    safe = optimizer.filter_safe_recipes(sample_recipes, user_profile, pantry)

    # Expect only the low-carb recipe to remain
    assert len(safe) == 1
    assert safe[0]["name"] == "Salad"
