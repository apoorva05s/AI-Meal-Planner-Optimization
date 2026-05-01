import os
import sys
import json
import joblib
import numpy as np
from pathlib import Path
from typing import List, Dict, Any
from app.schemas import MealPlanResponse, MealPlan, ObjectiveScores

# Add parent directory to path to import optimizer logic
# Path calculation: backend/app/services/optimizer_service.py -> project_root
BASE_DIR = Path(__file__).resolve().parent.parent.parent
# Try to find models directory - could be at project root or in backend
if (BASE_DIR / "models").exists():
    MODELS_DIR = BASE_DIR / "models"
elif (BASE_DIR.parent / "models").exists():
    MODELS_DIR = BASE_DIR.parent / "models"
else:
    # Fallback to current directory
    MODELS_DIR = Path.cwd() / "models"

class OptimizerService:
    def __init__(self):
        self.models_dir = MODELS_DIR
        self.load_models()
    
    def load_models(self):
        """Load pre-trained models"""
        try:
            # Load safety layer models if available
            safety_layer_path = self.models_dir / "safety_layer_allergy_health_med.joblib"
            safety_vectorizer_path = self.models_dir / "safety_tfidf_vectorizer.joblib"
            
            if safety_layer_path.exists():
                self.safety_layer = joblib.load(safety_layer_path)
            else:
                self.safety_layer = None
            
            if safety_vectorizer_path.exists():
                self.safety_vectorizer = joblib.load(safety_vectorizer_path)
            else:
                self.safety_vectorizer = None
            
            # Load NSGA-II config
            config_path = self.models_dir / "nsga2_config_diabetic_eco_friendly.json"
            if config_path.exists():
                with open(config_path, 'r') as f:
                    self.nsga2_config = json.load(f)
            else:
                self.nsga2_config = None
            
            # Load surrogate models if available
            surrogate_path = self.models_dir / "surrogate_rf_protein_g_mean_carbs_g_mean_price_mean_Total_emissions_mean.joblib"
            surrogate_scaler_path = self.models_dir / "surrogate_scaler_protein_g_mean_carbs_g_mean_price_mean_Total_emissions_mean.joblib"
            
            if surrogate_path.exists():
                self.surrogate_model = joblib.load(surrogate_path)
            else:
                self.surrogate_model = None
            
            if surrogate_scaler_path.exists():
                self.surrogate_scaler = joblib.load(surrogate_scaler_path)
            else:
                self.surrogate_scaler = None
                
        except Exception as e:
            print(f"Warning: Could not load some models: {e}")
            self.safety_layer = None
            self.safety_vectorizer = None
            self.surrogate_model = None
            self.surrogate_scaler = None
            self.nsga2_config = None
    
    def filter_safe_recipes(
        self,
        recipes: List[Dict[str, Any]],
        user_profile: Dict[str, Any],
        pantry_items: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:
        """
        Stage 1: Rule-based safety filtering
        """
        from datetime import datetime
        
        today = datetime.now()
        expired_ingredients = []
        for item in pantry_items:
            try:
                exp_date_str = item.get("expirationDate", "")
                if exp_date_str:
                    # Handle date format YYYY-MM-DD
                    exp_date = datetime.strptime(exp_date_str.split("T")[0], "%Y-%m-%d")
                    if exp_date < today:
                        expired_ingredients.append(item["name"].lower())
            except:
                pass
        
        safe_recipes = []
        
        for recipe in recipes:
            # Check allergens
            has_allergen = False
            for ingredient in recipe.get("ingredients", []):
                ingredient_allergens = ingredient.get("allergens", [])
                for allergen in user_profile.get("allergens", []):
                    if any(
                        allergen.lower() in str(ing_allergen).lower()
                        for ing_allergen in ingredient_allergens
                    ):
                        has_allergen = True
                        break
                if has_allergen:
                    break
            
            if has_allergen:
                continue
            
            # Check dietary preference
            dietary_pref = user_profile.get("dietary_preference", "none")
            if dietary_pref != "none":
                dietary_tags = recipe.get("dietary_tags", [])
                if dietary_pref not in [tag.lower() for tag in dietary_tags]:
                    continue
            
            # Check health constraints
            health_constraints = user_profile.get("health_constraints", [])
            nutrition = recipe.get("nutrition", {})
            
            if "Diabetes" in health_constraints:
                if nutrition.get("carbs", 0) > 60:
                    continue
            
            if "High Cholesterol" in health_constraints:
                if nutrition.get("fat", 0) > 30:
                    continue
            
            if "Celiac Disease" in health_constraints:
                gluten_sources = ["wheat", "bread", "pasta", "flour"]
                has_gluten = any(
                    any(gs in str(ing.get("name", "")).lower() for gs in gluten_sources)
                    or any(gs in str(ing.get("allergens", [])).lower() for gs in gluten_sources)
                    for ing in recipe.get("ingredients", [])
                )
                if has_gluten:
                    continue
            
            # Check expired ingredients
            uses_expired = any(
                any(exp_ing in str(ing.get("name", "")).lower() for exp_ing in expired_ingredients)
                for ing in recipe.get("ingredients", [])
            )
            if uses_expired:
                continue
            
            safe_recipes.append(recipe)
        
        return safe_recipes
    
    def calculate_objective_scores(
        self,
        recipes: List[Dict[str, Any]],
        pantry_items: List[Dict[str, Any]]
    ) -> ObjectiveScores:
        """
        Calculate objective scores for a set of recipes
        """
        from datetime import datetime
        
        # Nutrition Score (higher is better)
        total_protein = sum(r.get("nutrition", {}).get("protein", 0) for r in recipes)
        total_carbs = sum(r.get("nutrition", {}).get("carbs", 0) for r in recipes)
        total_fat = sum(r.get("nutrition", {}).get("fat", 0) for r in recipes)
        total_calories = sum(r.get("nutrition", {}).get("calories", 0) for r in recipes)
        
        ideal_protein = 60
        ideal_carbs = 200
        ideal_fat = 60
        ideal_calories = 1800
        
        nutrition_score = max(0, 100 - (
            abs(total_protein - ideal_protein) / ideal_protein * 25 +
            abs(total_carbs - ideal_carbs) / ideal_carbs * 25 +
            abs(total_fat - ideal_fat) / ideal_fat * 25 +
            abs(total_calories - ideal_calories) / ideal_calories * 25
        ))
        
        # Cost Score (lower is better)
        total_cost = sum(
            sum(ing.get("cost", 0) for ing in r.get("ingredients", []))
            for r in recipes
        )
        
        # Sustainability Score (lower is better)
        total_carbon = sum(
            sum(ing.get("carbonFootprint", 0) for ing in r.get("ingredients", []))
            for r in recipes
        )
        
        # Waste Score (lower is better)
        today = datetime.now()
        pantry_map = {item["name"].lower(): item for item in pantry_items}
        
        waste_score = 100
        pantry_usage_count = 0
        expiry_weighted_usage = 0
        
        for recipe in recipes:
            for ingredient in recipe.get("ingredients", []):
                pantry_item = pantry_map.get(ingredient.get("name", "").lower())
                if pantry_item:
                    pantry_usage_count += 1
                    try:
                        exp_date_str = pantry_item.get("expirationDate", "")
                        if exp_date_str:
                            expiry_date = datetime.strptime(exp_date_str.split("T")[0], "%Y-%m-%d")
                            days_until_expiry = max(0, (expiry_date - today).days)
                            expiry_weight = (8 - days_until_expiry) * 3 if days_until_expiry <= 7 else 1
                            expiry_weighted_usage += expiry_weight
                        else:
                            expiry_weighted_usage += 1
                    except:
                        expiry_weighted_usage += 1
        
        if pantry_items:
            pantry_usage_ratio = expiry_weighted_usage / (len(pantry_items) * 10)
            waste_score = max(0, 100 - pantry_usage_ratio * 100)
        
        return ObjectiveScores(
            nutrition=nutrition_score,
            cost=total_cost,
            sustainability=total_carbon,
            waste=waste_score
        )
    
    def run_nsga2(
        self,
        safe_recipes: List[Dict[str, Any]],
        pantry_items: List[Dict[str, Any]],
        population_size: int = 50,
        generations: int = 100,
        meals_per_plan: int = 3
    ) -> List[Dict[str, Any]]:
        """
        Simplified NSGA-II implementation
        """
        if len(safe_recipes) < meals_per_plan:
            return []
        
        # Initialize population
        population = []
        for _ in range(population_size):
            if len(safe_recipes) < meals_per_plan:
                continue
            indices = np.random.choice(
                len(safe_recipes),
                size=min(meals_per_plan, len(safe_recipes)),
                replace=False
            )
            selected_recipes = [safe_recipes[i] for i in indices]
            
            scores = self.calculate_objective_scores(selected_recipes, pantry_items)
            population.append({
                "recipes": selected_recipes,
                "scores": scores
            })
        
        # Evolution loop
        for gen in range(generations):
            # Generate offspring
            offspring = []
            for _ in range(population_size):
                parent1 = population[np.random.randint(len(population))]
                parent2 = population[np.random.randint(len(population))]
                
                # Crossover
                crossover_point = len(parent1["recipes"]) // 2
                child_recipes = (
                    parent1["recipes"][:crossover_point] +
                    parent2["recipes"][crossover_point:]
                )
                # Remove duplicates
                seen_ids = set()
                unique_recipes = []
                for r in child_recipes:
                    if r["id"] not in seen_ids:
                        seen_ids.add(r["id"])
                        unique_recipes.append(r)
                
                # Ensure we have enough recipes
                while len(unique_recipes) < meals_per_plan and len(unique_recipes) < len(safe_recipes):
                    available = [r for r in safe_recipes if r["id"] not in seen_ids]
                    if available:
                        new_recipe = available[np.random.randint(len(available))]
                        unique_recipes.append(new_recipe)
                        seen_ids.add(new_recipe["id"])
                    else:
                        break
                
                # Mutation
                if np.random.random() < 0.1 and len(unique_recipes) > 0:
                    mutation_idx = np.random.randint(len(unique_recipes))
                    available = [r for r in safe_recipes if r["id"] not in [r2["id"] for r2 in unique_recipes]]
                    if available:
                        unique_recipes[mutation_idx] = available[np.random.randint(len(available))]
                
                scores = self.calculate_objective_scores(unique_recipes, pantry_items)
                offspring.append({
                    "recipes": unique_recipes,
                    "scores": scores
                })
            
            # Combine and select
            combined = population + offspring
            
            # Remove duplicates based on recipe IDs
            seen_combinations = set()
            unique_combined = []
            for plan in combined:
                recipe_ids = tuple(sorted([r["id"] for r in plan["recipes"]]))
                if recipe_ids not in seen_combinations:
                    seen_combinations.add(recipe_ids)
                    unique_combined.append(plan)
            
            # Sort by multiple objectives (Pareto front approximation)
            def get_sort_key(x):
                scores = x["scores"]
                return (
                    -scores.nutrition,  # Maximize
                    scores.cost,  # Minimize
                    scores.sustainability,  # Minimize
                    scores.waste  # Minimize
                )
            unique_combined.sort(key=get_sort_key)
            population = unique_combined[:population_size]
        
        # Select diverse plans from Pareto front with different trade-offs
        if len(population) == 0:
            return []
        
        # Remove duplicates
        seen_combinations = set()
        unique_population = []
        for plan in population:
            recipe_ids = tuple(sorted([r["id"] for r in plan["recipes"]]))
            if recipe_ids not in seen_combinations:
                seen_combinations.add(recipe_ids)
                unique_population.append(plan)
        
        if len(unique_population) <= 3:
            return unique_population
        
        # Select diverse plans with different priorities
        selected_plans = []
        
        # Plan 1: Prioritize Nutrition (highest nutrition score)
        nutrition_plan = max(unique_population, key=lambda x: x["scores"].nutrition)
        selected_plans.append(nutrition_plan)
        unique_population.remove(nutrition_plan)
        
        # Plan 2: Prioritize Low Cost (lowest cost)
        if unique_population:
            cost_plan = min(unique_population, key=lambda x: x["scores"].cost)
            selected_plans.append(cost_plan)
            unique_population.remove(cost_plan)
        
        # Plan 3: Prioritize Sustainability (lowest carbon footprint)
        if unique_population:
            sustainability_plan = min(unique_population, key=lambda x: x["scores"].sustainability)
            selected_plans.append(sustainability_plan)
            unique_population.remove(sustainability_plan)
        
        # Plan 4: Prioritize Waste Reduction (lowest waste score)
        if unique_population:
            waste_plan = min(unique_population, key=lambda x: x["scores"].waste)
            selected_plans.append(waste_plan)
            unique_population.remove(waste_plan)
        
        # Plan 5: Balanced (best overall score - weighted average)
        if unique_population:
            def balanced_score(plan):
                s = plan["scores"]
                # Normalize and weight: nutrition (40%), cost (20%), sustainability (20%), waste (20%)
                return (
                    s.nutrition * 0.4 +
                    (100 - min(s.cost * 5, 100)) * 0.2 +
                    (100 - min(s.sustainability * 2, 100)) * 0.2 +
                    (100 - s.waste) * 0.2
                )
            balanced_plan = max(unique_population, key=balanced_score)
            selected_plans.append(balanced_plan)
            unique_population.remove(balanced_plan)
        
        # Plan 6: Budget-friendly with good nutrition
        if unique_population:
            def budget_nutrition_score(plan):
                s = plan["scores"]
                # Prioritize low cost and decent nutrition
                cost_score = max(0, 100 - s.cost * 4)
                return s.nutrition * 0.6 + cost_score * 0.4
            budget_plan = max(unique_population, key=budget_nutrition_score)
            selected_plans.append(budget_plan)
        
        return selected_plans[:6]
    
    def generate_explanation(
        self,
        meal_plan: Dict[str, Any],
        pantry_items: List[Dict[str, Any]]
    ) -> str:
        """
        Generate XAI explanation for a meal plan
        """
        explanations = []
        scores = meal_plan["scores"]
        
        # Handle both ObjectiveScores object and dict
        nutrition = scores.nutrition if hasattr(scores, 'nutrition') else scores.get('nutrition', 0)
        cost = scores.cost if hasattr(scores, 'cost') else scores.get('cost', 0)
        sustainability = scores.sustainability if hasattr(scores, 'sustainability') else scores.get('sustainability', 0)
        waste = scores.waste if hasattr(scores, 'waste') else scores.get('waste', 0)
        
        if nutrition > 80:
            explanations.append("Excellent nutritional balance with optimal protein, carbs, and healthy fats")
        elif nutrition > 60:
            explanations.append("Good nutritional profile meeting most dietary requirements")
        else:
            explanations.append("Moderate nutrition; consider adding more protein or vegetables")
        
        if cost < 15:
            explanations.append("Very budget-friendly option")
        elif cost < 25:
            explanations.append("Moderately priced meals")
        else:
            explanations.append("Premium ingredients with higher cost")
        
        if sustainability < 20:
            explanations.append("Low carbon footprint with sustainable ingredients")
        elif sustainability < 40:
            explanations.append("Moderate environmental impact")
        else:
            explanations.append("Higher carbon footprint due to animal proteins")
        
        pantry_map = {item["name"].lower(): item for item in pantry_items}
        pantry_ingredients_used = []
        
        for recipe in meal_plan["recipes"]:
            for ingredient in recipe.get("ingredients", []):
                if pantry_map.get(ingredient.get("name", "").lower()):
                    pantry_ingredients_used.append(ingredient.get("name"))
        
        if pantry_ingredients_used:
            unique_used = list(set(pantry_ingredients_used))[:3]
            explanations.append(
                f"Uses {len(pantry_ingredients_used)} ingredient(s) from your pantry: {', '.join(unique_used)}"
            )
        elif pantry_items:
            explanations.append("No pantry items used - consider generating again for better waste reduction")
        
        return ". ".join(explanations) + "."
    
    def _generate_default_instructions(self, recipe_name: str) -> str:
        """Generate default instructions if none provided"""
        name_lower = recipe_name.lower()
        if "salad" in name_lower:
            return "1. Wash and prepare all vegetables. 2. Combine ingredients in a large bowl. 3. Toss with dressing. 4. Serve immediately."
        elif "curry" in name_lower:
            return "1. Heat oil in a pot. 2. Add onions and spices, cook until fragrant. 3. Add main ingredients and liquid. 4. Simmer until cooked through. 5. Serve over rice."
        elif "stir fry" in name_lower or "stir-fry" in name_lower:
            return "1. Heat oil in a wok or large pan. 2. Cook protein first, then remove. 3. Add vegetables and stir-fry. 4. Add protein back and sauce. 5. Toss together and serve."
        elif "pasta" in name_lower:
            return "1. Cook pasta according to package directions. 2. Prepare sauce in a separate pan. 3. Combine pasta and sauce. 4. Toss and serve hot."
        elif "soup" in name_lower:
            return "1. Heat oil in a pot. 2. Add vegetables and cook until soft. 3. Add liquid and main ingredients. 4. Simmer until tender. 5. Season and serve."
        else:
            return "1. Prepare all ingredients. 2. Follow standard cooking methods for this dish. 3. Cook until done. 4. Season to taste. 5. Serve hot."
    
    def generate_meal_plans(
        self,
        recipes: List[Dict[str, Any]],
        user_profile: Dict[str, Any],
        pantry_items: List[Dict[str, Any]],
        meals_per_plan: int = 3,
        population_size: int = 50,
        generations: int = 100
    ) -> MealPlanResponse:
        """
        Main method to generate meal plans
        """
        # Stage 1: Filter safe recipes
        safe_recipes = self.filter_safe_recipes(recipes, user_profile, pantry_items)
        
        if len(safe_recipes) < meals_per_plan:
            return MealPlanResponse(
                meal_plans=[],
                safe_recipe_count=len(safe_recipes),
                total_recipes=len(recipes)
            )
        
        # Stage 2: Run NSGA-II optimization
        pareto_front = self.run_nsga2(
            safe_recipes,
            pantry_items,
            population_size,
            generations,
            meals_per_plan
        )
        
        # Priority labels for different plan types
        priority_labels = [
            "High Nutrition Focus",
            "Budget-Friendly",
            "Eco-Friendly",
            "Waste Reduction",
            "Balanced",
            "Budget + Nutrition"
        ]
        
        # Convert to response format
        meal_plans = []
        pantry_map = {item["name"].lower(): item for item in pantry_items}
        
        for i, plan in enumerate(pareto_front):
            explanation = self.generate_explanation(plan, pantry_items)
            priority = priority_labels[i] if i < len(priority_labels) else f"Plan {i+1}"
            
            # Convert recipes and create ingredient breakdowns
            converted_recipes = []
            recipe_details_list = []
            
            for recipe in plan["recipes"]:
                # Convert ingredients from camelCase to snake_case
                converted_ingredients = []
                from_pantry = []
                need_to_buy = []
                
                for ing in recipe.get("ingredients", []):
                    ing_name = ing.get("name", "")
                    ing_lower = ing_name.lower()
                    
                    converted_ing = {
                        "name": ing_name,
                        "quantity": ing.get("quantity", 0),
                        "unit": ing.get("unit", ""),
                        "cost": ing.get("cost", 0),
                        "carbon_footprint": ing.get("carbonFootprint", ing.get("carbon_footprint", 0)),
                        "allergens": ing.get("allergens", [])
                    }
                    converted_ingredients.append(converted_ing)
                    
                    # Check if ingredient is in pantry
                    if pantry_map.get(ing_lower):
                        from_pantry.append(converted_ing)
                    else:
                        need_to_buy.append(converted_ing)
                
                converted_recipe = {
                    "id": recipe.get("id", ""),
                    "name": recipe.get("name", ""),
                    "ingredients": converted_ingredients,
                    "nutrition": recipe.get("nutrition", {}),
                    "dietary_tags": recipe.get("dietary_tags", []),
                    "prep_time": recipe.get("prepTime", recipe.get("prep_time", 0)),
                    "servings": recipe.get("servings", 0),
                    "instructions": recipe.get("instructions", self._generate_default_instructions(recipe.get("name", "")))
                }
                converted_recipes.append(converted_recipe)
                
                # Create ingredient breakdown
                from app.schemas import IngredientBreakdown, RecipeDetails, RecipeBase
                breakdown = IngredientBreakdown(
                    from_pantry=from_pantry,
                    need_to_buy=need_to_buy
                )
                recipe_details_list.append(RecipeDetails(
                    recipe=RecipeBase(**converted_recipe),
                    ingredient_breakdown=breakdown
                ))
            
            # Create MealPlan
            from app.schemas import RecipeBase
            recipe_objects = [RecipeBase(**r) for r in converted_recipes]
            
            meal_plans.append(MealPlan(
                id=f"plan-{i}",
                recipes=recipe_objects,
                recipe_details=recipe_details_list,
                scores=plan["scores"],
                explanation=explanation,
                priority=priority
            ))
        
        return MealPlanResponse(
            meal_plans=meal_plans,
            safe_recipe_count=len(safe_recipes),
            total_recipes=len(recipes)
        )

