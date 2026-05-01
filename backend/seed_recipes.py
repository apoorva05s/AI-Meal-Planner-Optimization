"""
Script to seed recipes into the database
"""
import sys
from pathlib import Path

# Add parent directory to path
sys.path.append(str(Path(__file__).parent.parent))

from app.database import SessionLocal
from app.services.recipe_service import RecipeService

# Recipe instructions mapping
RECIPE_INSTRUCTIONS = {
    "r1": "1. Season chicken breast with salt, pepper, and minced garlic. 2. Heat grill or pan to medium-high. 3. Grill chicken for 6-7 minutes per side until internal temperature reaches 165°F. 4. Let rest for 5 minutes, then slice. 5. In a large bowl, combine fresh spinach, sliced tomatoes, and olive oil. 6. Toss salad gently and top with grilled chicken slices. 7. Serve immediately.",
    "r2": "1. Cook rice according to package instructions and let cool to room temperature. 2. Steam broccoli and carrots until tender-crisp (about 5 minutes). 3. Drain and rinse chickpeas. 4. Arrange rice in bowls as the base. 5. Top with steamed vegetables and chickpeas. 6. Drizzle with tahini dressing (mix tahini with lemon juice and water). 7. Serve at room temperature.",
    "r3": "1. Heat a large wok or skillet over high heat. 2. Add ground beef and cook until browned (5-6 minutes). 3. Add sliced bell peppers and onions, stir-fry for 3 minutes. 4. Add soy sauce and continue cooking for 2 minutes. 5. Serve over cooked rice. 6. Garnish with green onions if desired.",
    "r4": "1. Preheat oven to 400°F. 2. Season salmon with salt, pepper, and lemon juice. 3. Toss potatoes and broccoli with olive oil, salt, and pepper. 4. Roast vegetables for 20 minutes, then add salmon and cook for 12-15 minutes. 5. Serve with lemon wedges.",
    "r5": "1. Cook pasta according to package directions. 2. Heat olive oil in a large pan, add garlic and cook until fragrant. 3. Add tomatoes and cook until softened (5 minutes). 4. Add spinach and cook until wilted. 5. Toss with cooked pasta and parmesan. 6. Season with salt and pepper.",
    "r6": "1. Heat oil in a large pot, add onions and cook until soft. 2. Add garlic and curry spices, cook for 1 minute. 3. Add chicken and cook until browned. 4. Add tomatoes and coconut milk, simmer for 20 minutes. 5. Serve over cooked rice.",
    "r7": "1. Preheat oven to 375°F. 2. Cook quinoa according to package directions. 3. Mix quinoa with black beans, onions, and tomatoes. 4. Stuff bell peppers with mixture. 5. Top with cheese and bake for 30 minutes. 6. Serve hot.",
    "r8": "1. Heat oil in a large wok. 2. Scramble eggs and set aside. 3. Add carrots and peas, stir-fry for 2 minutes. 4. Add cooked rice and soy sauce. 5. Add scrambled eggs back in. 6. Toss everything together and serve.",
    "r9": "1. Rinse lentils and set aside. 2. Heat oil in a pot, add onions and carrots, cook until soft. 3. Add garlic and cook for 1 minute. 4. Add lentils, tomatoes, and 4 cups water. 5. Simmer for 30-40 minutes until lentils are tender. 6. Season with salt and pepper. 7. Serve hot.",
    "r10": "1. Season shrimp with lime juice and spices. 2. Cook shrimp in a pan for 2-3 minutes per side. 3. Warm tortillas. 4. Assemble tacos with shrimp, shredded cabbage, avocado, and lime. 5. Garnish with cilantro.",
    "r11": "1. Beat eggs in a bowl. 2. Heat butter in a non-stick pan. 3. Add bell peppers, onions, and spinach, cook for 2 minutes. 4. Pour eggs over vegetables. 5. Add cheese and cook until set. 6. Fold omelet in half and serve.",
    "r12": "1. Heat oil in a pot, add onions and cook until golden. 2. Add garlic and ginger, cook for 1 minute. 3. Add chickpeas, tomatoes, and coconut milk. 4. Simmer for 20 minutes. 5. Add spinach and cook for 5 minutes. 6. Serve over rice.",
    "r13": "1. Dice tomatoes, cucumber, and onions. 2. Mix vegetables with olives and feta cheese. 3. Drizzle with olive oil and lemon juice. 4. Season with salt, pepper, and oregano. 5. Toss gently and serve.",
    "r14": "1. Mix ground turkey with breadcrumbs and egg. 2. Form into meatballs. 3. Bake at 375°F for 20 minutes. 4. Simmer tomatoes and garlic for marinara sauce. 5. Cook pasta. 6. Serve meatballs with marinara over pasta.",
    "r15": "1. Press tofu to remove excess water, then cube. 2. Heat oil in a wok, add tofu and cook until golden. 3. Add vegetables and stir-fry for 5 minutes. 4. Add soy sauce and cook for 2 more minutes. 5. Serve over rice.",
    "r16": "1. Cook quinoa according to package directions and let cool. 2. Dice cucumber and tomatoes. 3. Arrange quinoa in bowls. 4. Top with vegetables, olives, and feta cheese. 5. Drizzle with olive oil. 6. Serve at room temperature.",
    "r17": "1. Press and cube tofu. 2. Heat oil in a pan, cook tofu until golden. 3. Add bell peppers and broccoli, stir-fry for 3 minutes. 4. Add coconut milk and green curry paste. 5. Simmer for 10 minutes. 6. Serve over rice with lime.",
    "r18": "1. Heat oil in a large pan, add onions and cook until soft. 2. Add mushrooms and cook until browned. 3. Add rice and stir to coat. 4. Gradually add warm broth, stirring constantly. 5. Cook for 20 minutes until creamy. 6. Stir in parmesan and serve.",
    "r19": "1. Roast sweet potatoes at 400°F for 30 minutes. 2. Heat black beans in a pan. 3. Warm corn. 4. Arrange sweet potatoes in bowls. 5. Top with beans, corn, and sliced avocado. 6. Drizzle with lime juice and serve.",
    "r20": "1. Preheat oven to 400°F. 2. Season cod with salt, pepper, and lemon. 3. Toss vegetables with olive oil. 4. Roast vegetables for 20 minutes. 5. Add cod and cook for 12-15 minutes. 6. Serve with lemon wedges."
}

def get_instruction(recipe_id: str) -> str:
    return RECIPE_INSTRUCTIONS.get(recipe_id, "Follow standard cooking methods for this recipe type.")

# Import recipe database from frontend
RECIPE_DATABASE = [
    {
        "id": "r1",
        "name": "Grilled Chicken Salad",
        "ingredients": [
            {"name": "Chicken Breast", "quantity": 0.5, "unit": "lbs", "cost": 3.5, "carbonFootprint": 6.9, "allergens": []},
            {"name": "Spinach", "quantity": 0.25, "unit": "lbs", "cost": 1.2, "carbonFootprint": 0.2, "allergens": []},
            {"name": "Tomatoes", "quantity": 0.3, "unit": "lbs", "cost": 0.8, "carbonFootprint": 1.1, "allergens": []},
            {"name": "Olive Oil", "quantity": 2, "unit": "tbsp", "cost": 0.5, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Garlic", "quantity": 2, "unit": "cloves", "cost": 0.2, "carbonFootprint": 0.1, "allergens": []}
        ],
        "nutrition": {"protein": 35, "carbs": 12, "fat": 18, "calories": 350},
        "dietary_tags": ["gluten-free", "pescatarian"],
        "prepTime": 25,
        "servings": 2,
        "instructions": "1. Season chicken breast with salt, pepper, and garlic. 2. Grill chicken for 6-7 minutes per side until cooked through. 3. Let rest, then slice. 4. In a large bowl, combine fresh spinach, sliced tomatoes, and olive oil. 5. Toss salad and top with grilled chicken. 6. Serve immediately."
    },
    {
        "id": "r2",
        "name": "Vegan Buddha Bowl",
        "ingredients": [
            {"name": "Rice", "quantity": 0.5, "unit": "lbs", "cost": 0.6, "carbonFootprint": 2.7, "allergens": []},
            {"name": "Broccoli", "quantity": 0.3, "unit": "lbs", "cost": 1.0, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Carrots", "quantity": 0.2, "unit": "lbs", "cost": 0.4, "carbonFootprint": 0.2, "allergens": []},
            {"name": "Chickpeas", "quantity": 0.25, "unit": "lbs", "cost": 0.8, "carbonFootprint": 0.9, "allergens": []},
            {"name": "Tahini", "quantity": 2, "unit": "tbsp", "cost": 0.7, "carbonFootprint": 0.3, "allergens": ["Sesame"]}
        ],
        "nutrition": {"protein": 18, "carbs": 65, "fat": 12, "calories": 420},
        "dietary_tags": ["vegan", "vegetarian", "gluten-free"],
        "prepTime": 30,
        "servings": 2
    },
    {
        "id": "r3",
        "name": "Beef Stir Fry",
        "ingredients": [
            {"name": "Ground Beef", "quantity": 0.5, "unit": "lbs", "cost": 4.0, "carbonFootprint": 27.0, "allergens": []},
            {"name": "Bell Peppers", "quantity": 2, "unit": "pieces", "cost": 2.0, "carbonFootprint": 0.7, "allergens": []},
            {"name": "Onions", "quantity": 0.25, "unit": "lbs", "cost": 0.3, "carbonFootprint": 0.3, "allergens": []},
            {"name": "Soy Sauce", "quantity": 3, "unit": "tbsp", "cost": 0.4, "carbonFootprint": 0.5, "allergens": ["Soy", "Wheat"]},
            {"name": "Rice", "quantity": 0.4, "unit": "lbs", "cost": 0.5, "carbonFootprint": 2.2, "allergens": []}
        ],
        "nutrition": {"protein": 32, "carbs": 48, "fat": 22, "calories": 520},
        "dietary_tags": ["pescatarian"],
        "prepTime": 20,
        "servings": 2
    },
    {
        "id": "r4",
        "name": "Salmon with Roasted Vegetables",
        "ingredients": [
            {"name": "Salmon", "quantity": 0.5, "unit": "lbs", "cost": 8.0, "carbonFootprint": 11.9, "allergens": ["Fish"]},
            {"name": "Potatoes", "quantity": 0.5, "unit": "lbs", "cost": 0.6, "carbonFootprint": 0.3, "allergens": []},
            {"name": "Broccoli", "quantity": 0.3, "unit": "lbs", "cost": 1.0, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Olive Oil", "quantity": 2, "unit": "tbsp", "cost": 0.5, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Lemon", "quantity": 1, "unit": "pieces", "cost": 0.5, "carbonFootprint": 0.3, "allergens": []}
        ],
        "nutrition": {"protein": 40, "carbs": 35, "fat": 20, "calories": 480},
        "dietary_tags": ["gluten-free", "pescatarian", "keto"],
        "prepTime": 35,
        "servings": 2
    },
    {
        "id": "r5",
        "name": "Vegetarian Pasta Primavera",
        "ingredients": [
            {"name": "Pasta", "quantity": 0.5, "unit": "lbs", "cost": 1.2, "carbonFootprint": 1.5, "allergens": ["Wheat"]},
            {"name": "Tomatoes", "quantity": 0.4, "unit": "lbs", "cost": 1.0, "carbonFootprint": 1.5, "allergens": []},
            {"name": "Garlic", "quantity": 3, "unit": "cloves", "cost": 0.3, "carbonFootprint": 0.15, "allergens": []},
            {"name": "Spinach", "quantity": 0.2, "unit": "lbs", "cost": 0.9, "carbonFootprint": 0.15, "allergens": []},
            {"name": "Olive Oil", "quantity": 3, "unit": "tbsp", "cost": 0.7, "carbonFootprint": 0.6, "allergens": []},
            {"name": "Parmesan", "quantity": 0.1, "unit": "lbs", "cost": 1.5, "carbonFootprint": 5.3, "allergens": ["Milk"]}
        ],
        "nutrition": {"protein": 15, "carbs": 58, "fat": 16, "calories": 430},
        "dietary_tags": ["vegetarian"],
        "prepTime": 25,
        "servings": 2
    },
    {
        "id": "r6",
        "name": "Chicken Curry",
        "ingredients": [
            {"name": "Chicken Breast", "quantity": 0.6, "unit": "lbs", "cost": 4.2, "carbonFootprint": 8.3, "allergens": []},
            {"name": "Onions", "quantity": 0.3, "unit": "lbs", "cost": 0.4, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Tomatoes", "quantity": 0.3, "unit": "lbs", "cost": 0.8, "carbonFootprint": 1.1, "allergens": []},
            {"name": "Coconut Milk", "quantity": 1, "unit": "cups", "cost": 1.8, "carbonFootprint": 3.5, "allergens": ["Tree Nuts"]},
            {"name": "Rice", "quantity": 0.5, "unit": "lbs", "cost": 0.6, "carbonFootprint": 2.7, "allergens": []},
            {"name": "Garlic", "quantity": 3, "unit": "cloves", "cost": 0.3, "carbonFootprint": 0.15, "allergens": []}
        ],
        "nutrition": {"protein": 38, "carbs": 52, "fat": 24, "calories": 570},
        "dietary_tags": ["gluten-free"],
        "prepTime": 40,
        "servings": 3
    },
    {
        "id": "r7",
        "name": "Quinoa Stuffed Bell Peppers",
        "ingredients": [
            {"name": "Bell Peppers", "quantity": 4, "unit": "pieces", "cost": 4.0, "carbonFootprint": 1.4, "allergens": []},
            {"name": "Quinoa", "quantity": 0.3, "unit": "lbs", "cost": 1.5, "carbonFootprint": 1.2, "allergens": []},
            {"name": "Black Beans", "quantity": 0.3, "unit": "lbs", "cost": 0.9, "carbonFootprint": 0.8, "allergens": []},
            {"name": "Onions", "quantity": 0.2, "unit": "lbs", "cost": 0.3, "carbonFootprint": 0.2, "allergens": []},
            {"name": "Tomatoes", "quantity": 0.3, "unit": "lbs", "cost": 0.8, "carbonFootprint": 1.1, "allergens": []},
            {"name": "Cheese", "quantity": 0.15, "unit": "lbs", "cost": 1.8, "carbonFootprint": 6.0, "allergens": ["Milk"]}
        ],
        "nutrition": {"protein": 20, "carbs": 48, "fat": 14, "calories": 390},
        "dietary_tags": ["vegetarian", "gluten-free"],
        "prepTime": 50,
        "servings": 4
    },
    {
        "id": "r8",
        "name": "Egg Fried Rice",
        "ingredients": [
            {"name": "Rice", "quantity": 0.5, "unit": "lbs", "cost": 0.6, "carbonFootprint": 2.7, "allergens": []},
            {"name": "Eggs", "quantity": 3, "unit": "pieces", "cost": 0.9, "carbonFootprint": 5.7, "allergens": ["Eggs"]},
            {"name": "Carrots", "quantity": 0.15, "unit": "lbs", "cost": 0.3, "carbonFootprint": 0.15, "allergens": []},
            {"name": "Peas", "quantity": 0.2, "unit": "lbs", "cost": 0.7, "carbonFootprint": 0.9, "allergens": []},
            {"name": "Soy Sauce", "quantity": 2, "unit": "tbsp", "cost": 0.3, "carbonFootprint": 0.3, "allergens": ["Soy", "Wheat"]},
            {"name": "Garlic", "quantity": 2, "unit": "cloves", "cost": 0.2, "carbonFootprint": 0.1, "allergens": []}
        ],
        "nutrition": {"protein": 16, "carbs": 54, "fat": 12, "calories": 380},
        "dietary_tags": ["vegetarian"],
        "prepTime": 20,
        "servings": 2
    },
    {
        "id": "r9",
        "name": "Lentil Soup",
        "ingredients": [
            {"name": "Lentils", "quantity": 0.5, "unit": "lbs", "cost": 1.0, "carbonFootprint": 0.9, "allergens": []},
            {"name": "Carrots", "quantity": 0.3, "unit": "lbs", "cost": 0.6, "carbonFootprint": 0.3, "allergens": []},
            {"name": "Onions", "quantity": 0.25, "unit": "lbs", "cost": 0.3, "carbonFootprint": 0.3, "allergens": []},
            {"name": "Tomatoes", "quantity": 0.3, "unit": "lbs", "cost": 0.8, "carbonFootprint": 1.1, "allergens": []},
            {"name": "Garlic", "quantity": 3, "unit": "cloves", "cost": 0.3, "carbonFootprint": 0.15, "allergens": []},
            {"name": "Olive Oil", "quantity": 2, "unit": "tbsp", "cost": 0.5, "carbonFootprint": 0.4, "allergens": []}
        ],
        "nutrition": {"protein": 22, "carbs": 45, "fat": 8, "calories": 330},
        "dietary_tags": ["vegan", "vegetarian", "gluten-free"],
        "prepTime": 45,
        "servings": 4
    },
    {
        "id": "r10",
        "name": "Shrimp Tacos",
        "ingredients": [
            {"name": "Shrimp", "quantity": 0.5, "unit": "lbs", "cost": 7.0, "carbonFootprint": 18.2, "allergens": ["Shellfish"]},
            {"name": "Tortillas", "quantity": 6, "unit": "pieces", "cost": 1.5, "carbonFootprint": 1.2, "allergens": ["Wheat"]},
            {"name": "Cabbage", "quantity": 0.2, "unit": "lbs", "cost": 0.5, "carbonFootprint": 0.3, "allergens": []},
            {"name": "Lime", "quantity": 2, "unit": "pieces", "cost": 0.6, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Avocado", "quantity": 1, "unit": "pieces", "cost": 1.5, "carbonFootprint": 0.8, "allergens": []},
            {"name": "Cilantro", "quantity": 0.05, "unit": "lbs", "cost": 0.3, "carbonFootprint": 0.1, "allergens": []}
        ],
        "nutrition": {"protein": 28, "carbs": 42, "fat": 18, "calories": 440},
        "dietary_tags": ["pescatarian"],
        "prepTime": 20,
        "servings": 2
    },
    {
        "id": "r11",
        "name": "Vegetable Omelet",
        "ingredients": [
            {"name": "Eggs", "quantity": 4, "unit": "pieces", "cost": 1.2, "carbonFootprint": 7.6, "allergens": ["Eggs"]},
            {"name": "Bell Peppers", "quantity": 1, "unit": "pieces", "cost": 1.0, "carbonFootprint": 0.35, "allergens": []},
            {"name": "Onions", "quantity": 0.1, "unit": "lbs", "cost": 0.15, "carbonFootprint": 0.1, "allergens": []},
            {"name": "Spinach", "quantity": 0.1, "unit": "lbs", "cost": 0.5, "carbonFootprint": 0.08, "allergens": []},
            {"name": "Cheese", "quantity": 0.1, "unit": "lbs", "cost": 1.2, "carbonFootprint": 4.0, "allergens": ["Milk"]},
            {"name": "Butter", "quantity": 1, "unit": "tbsp", "cost": 0.3, "carbonFootprint": 11.9, "allergens": ["Milk"]}
        ],
        "nutrition": {"protein": 24, "carbs": 8, "fat": 28, "calories": 360},
        "dietary_tags": ["vegetarian", "gluten-free", "keto"],
        "prepTime": 15,
        "servings": 2
    },
    {
        "id": "r12",
        "name": "Chickpea Curry",
        "ingredients": [
            {"name": "Chickpeas", "quantity": 0.5, "unit": "lbs", "cost": 1.6, "carbonFootprint": 1.8, "allergens": []},
            {"name": "Tomatoes", "quantity": 0.4, "unit": "lbs", "cost": 1.0, "carbonFootprint": 1.5, "allergens": []},
            {"name": "Onions", "quantity": 0.3, "unit": "lbs", "cost": 0.4, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Coconut Milk", "quantity": 1, "unit": "cups", "cost": 1.8, "carbonFootprint": 3.5, "allergens": ["Tree Nuts"]},
            {"name": "Spinach", "quantity": 0.2, "unit": "lbs", "cost": 0.9, "carbonFootprint": 0.15, "allergens": []},
            {"name": "Rice", "quantity": 0.5, "unit": "lbs", "cost": 0.6, "carbonFootprint": 2.7, "allergens": []}
        ],
        "nutrition": {"protein": 20, "carbs": 62, "fat": 18, "calories": 480},
        "dietary_tags": ["vegan", "vegetarian", "gluten-free"],
        "prepTime": 35,
        "servings": 3
    },
    {
        "id": "r13",
        "name": "Greek Salad with Feta",
        "ingredients": [
            {"name": "Tomatoes", "quantity": 0.5, "unit": "lbs", "cost": 1.3, "carbonFootprint": 1.9, "allergens": []},
            {"name": "Cucumber", "quantity": 0.3, "unit": "lbs", "cost": 0.8, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Onions", "quantity": 0.15, "unit": "lbs", "cost": 0.2, "carbonFootprint": 0.2, "allergens": []},
            {"name": "Olives", "quantity": 0.15, "unit": "lbs", "cost": 1.5, "carbonFootprint": 2.5, "allergens": []},
            {"name": "Feta Cheese", "quantity": 0.2, "unit": "lbs", "cost": 2.5, "carbonFootprint": 8.0, "allergens": ["Milk"]},
            {"name": "Olive Oil", "quantity": 3, "unit": "tbsp", "cost": 0.7, "carbonFootprint": 0.6, "allergens": []}
        ],
        "nutrition": {"protein": 12, "carbs": 15, "fat": 22, "calories": 290},
        "dietary_tags": ["vegetarian", "gluten-free", "keto"],
        "prepTime": 15,
        "servings": 2
    },
    {
        "id": "r14",
        "name": "Turkey Meatballs with Marinara",
        "ingredients": [
            {"name": "Ground Turkey", "quantity": 0.5, "unit": "lbs", "cost": 3.0, "carbonFootprint": 10.9, "allergens": []},
            {"name": "Bread Crumbs", "quantity": 0.1, "unit": "lbs", "cost": 0.5, "carbonFootprint": 0.8, "allergens": ["Wheat"]},
            {"name": "Eggs", "quantity": 1, "unit": "pieces", "cost": 0.3, "carbonFootprint": 1.9, "allergens": ["Eggs"]},
            {"name": "Tomatoes", "quantity": 0.5, "unit": "lbs", "cost": 1.3, "carbonFootprint": 1.9, "allergens": []},
            {"name": "Garlic", "quantity": 3, "unit": "cloves", "cost": 0.3, "carbonFootprint": 0.15, "allergens": []},
            {"name": "Pasta", "quantity": 0.4, "unit": "lbs", "cost": 1.0, "carbonFootprint": 1.2, "allergens": ["Wheat"]}
        ],
        "nutrition": {"protein": 30, "carbs": 48, "fat": 14, "calories": 440},
        "dietary_tags": [],
        "prepTime": 35,
        "servings": 2
    },
    {
        "id": "r15",
        "name": "Tofu Stir Fry",
        "ingredients": [
            {"name": "Tofu", "quantity": 0.5, "unit": "lbs", "cost": 2.0, "carbonFootprint": 2.0, "allergens": ["Soy"]},
            {"name": "Broccoli", "quantity": 0.3, "unit": "lbs", "cost": 1.0, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Bell Peppers", "quantity": 2, "unit": "pieces", "cost": 2.0, "carbonFootprint": 0.7, "allergens": []},
            {"name": "Carrots", "quantity": 0.2, "unit": "lbs", "cost": 0.4, "carbonFootprint": 0.2, "allergens": []},
            {"name": "Soy Sauce", "quantity": 3, "unit": "tbsp", "cost": 0.4, "carbonFootprint": 0.5, "allergens": ["Soy", "Wheat"]},
            {"name": "Rice", "quantity": 0.5, "unit": "lbs", "cost": 0.6, "carbonFootprint": 2.7, "allergens": []}
        ],
        "nutrition": {"protein": 22, "carbs": 58, "fat": 10, "calories": 400},
        "dietary_tags": ["vegan", "vegetarian"],
        "prepTime": 25,
        "servings": 2
    },
    # Additional recipes to expand dataset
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
        "name": "Thai Green Curry with Tofu",
        "ingredients": [
            {"name": "Tofu", "quantity": 0.6, "unit": "lbs", "cost": 2.4, "carbonFootprint": 2.4, "allergens": ["Soy"]},
            {"name": "Coconut Milk", "quantity": 1.5, "unit": "cups", "cost": 2.7, "carbonFootprint": 5.3, "allergens": ["Tree Nuts"]},
            {"name": "Bell Peppers", "quantity": 2, "unit": "pieces", "cost": 2.0, "carbonFootprint": 0.7, "allergens": []},
            {"name": "Broccoli", "quantity": 0.3, "unit": "lbs", "cost": 1.0, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Rice", "quantity": 0.5, "unit": "lbs", "cost": 0.6, "carbonFootprint": 2.7, "allergens": []}
        ],
        "nutrition": {"protein": 28, "carbs": 55, "fat": 22, "calories": 510},
        "dietary_tags": ["vegan", "vegetarian"],
        "prepTime": 30,
        "servings": 3
    },
    {
        "id": "r18",
        "name": "Mushroom Risotto",
        "ingredients": [
            {"name": "Arborio Rice", "quantity": 0.5, "unit": "lbs", "cost": 1.8, "carbonFootprint": 2.7, "allergens": []},
            {"name": "Mushrooms", "quantity": 0.4, "unit": "lbs", "cost": 2.5, "carbonFootprint": 0.8, "allergens": []},
            {"name": "Onions", "quantity": 0.25, "unit": "lbs", "cost": 0.3, "carbonFootprint": 0.3, "allergens": []},
            {"name": "Parmesan", "quantity": 0.15, "unit": "lbs", "cost": 2.3, "carbonFootprint": 8.0, "allergens": ["Milk"]},
            {"name": "Olive Oil", "quantity": 2, "unit": "tbsp", "cost": 0.5, "carbonFootprint": 0.4, "allergens": []}
        ],
        "nutrition": {"protein": 16, "carbs": 62, "fat": 14, "calories": 410},
        "dietary_tags": ["vegetarian", "gluten-free"],
        "prepTime": 45,
        "servings": 3
    },
    {
        "id": "r19",
        "name": "Sweet Potato and Black Bean Bowl",
        "ingredients": [
            {"name": "Sweet Potatoes", "quantity": 0.6, "unit": "lbs", "cost": 1.2, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Black Beans", "quantity": 0.4, "unit": "lbs", "cost": 1.2, "carbonFootprint": 1.1, "allergens": []},
            {"name": "Corn", "quantity": 0.3, "unit": "lbs", "cost": 0.8, "carbonFootprint": 0.5, "allergens": []},
            {"name": "Avocado", "quantity": 1, "unit": "pieces", "cost": 1.5, "carbonFootprint": 0.8, "allergens": []},
            {"name": "Lime", "quantity": 1, "unit": "pieces", "cost": 0.3, "carbonFootprint": 0.2, "allergens": []}
        ],
        "nutrition": {"protein": 18, "carbs": 72, "fat": 12, "calories": 460},
        "dietary_tags": ["vegan", "vegetarian", "gluten-free"],
        "prepTime": 35,
        "servings": 2
    },
    {
        "id": "r20",
        "name": "Baked Cod with Vegetables",
        "ingredients": [
            {"name": "Cod", "quantity": 0.5, "unit": "lbs", "cost": 5.5, "carbonFootprint": 7.2, "allergens": ["Fish"]},
            {"name": "Potatoes", "quantity": 0.5, "unit": "lbs", "cost": 0.6, "carbonFootprint": 0.3, "allergens": []},
            {"name": "Carrots", "quantity": 0.3, "unit": "lbs", "cost": 0.6, "carbonFootprint": 0.3, "allergens": []},
            {"name": "Broccoli", "quantity": 0.3, "unit": "lbs", "cost": 1.0, "carbonFootprint": 0.4, "allergens": []},
            {"name": "Lemon", "quantity": 1, "unit": "pieces", "cost": 0.5, "carbonFootprint": 0.3, "allergens": []}
        ],
        "nutrition": {"protein": 38, "carbs": 42, "fat": 8, "calories": 380},
        "dietary_tags": ["pescatarian", "gluten-free"],
        "prepTime": 40,
        "servings": 2
    }
]

if __name__ == "__main__":
    # Create tables first
    from app.database import Base, engine
    Base.metadata.create_all(bind=engine)
    
    # Add instructions to recipes that don't have them
    for recipe in RECIPE_DATABASE:
        if "instructions" not in recipe or not recipe.get("instructions"):
            recipe["instructions"] = get_instruction(recipe["id"])
    
    db = SessionLocal()
    try:
        service = RecipeService(db)
        service.seed_recipes(RECIPE_DATABASE)
        print(f"Seeded {len(RECIPE_DATABASE)} recipes successfully!")
    finally:
        db.close()

