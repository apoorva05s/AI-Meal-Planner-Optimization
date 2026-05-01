# Test Examples for AI Meal Planner

## Quick Test Examples

### Example 1: Basic User (No Restrictions)
```json
{
  "user_profile": {
    "allergens": [],
    "dietary_preference": "none",
    "health_constraints": []
  },
  "pantry_items": [],
  "meals_per_plan": 3,
  "population_size": 50,
  "generations": 100
}
```

### Example 2: Vegetarian with Allergies
```json
{
  "user_profile": {
    "allergens": ["Peanuts", "Tree Nuts"],
    "dietary_preference": "vegetarian",
    "health_constraints": []
  },
  "pantry_items": [
    {
      "name": "Rice",
      "quantity": 1.0,
      "unit": "lbs",
      "expiration_date": "2024-12-31"
    },
    {
      "name": "Tomatoes",
      "quantity": 0.5,
      "unit": "lbs",
      "expiration_date": "2024-12-20"
    }
  ],
  "meals_per_plan": 3
}
```

### Example 3: Diabetic User
```json
{
  "user_profile": {
    "allergens": [],
    "dietary_preference": "none",
    "health_constraints": ["Diabetes"]
  },
  "pantry_items": [
    {
      "name": "Chicken Breast",
      "quantity": 1.0,
      "unit": "lbs",
      "expiration_date": "2024-12-25"
    },
    {
      "name": "Broccoli",
      "quantity": 0.5,
      "unit": "lbs",
      "expiration_date": "2024-12-22"
    }
  ],
  "meals_per_plan": 3
}
```

### Example 4: Vegan with Pantry Items
```json
{
  "user_profile": {
    "allergens": ["Milk", "Eggs"],
    "dietary_preference": "vegan",
    "health_constraints": []
  },
  "pantry_items": [
    {
      "name": "Lentils",
      "quantity": 0.5,
      "unit": "lbs",
      "expiration_date": "2024-12-30"
    },
    {
      "name": "Carrots",
      "quantity": 0.3,
      "unit": "lbs",
      "expiration_date": "2024-12-18"
    },
    {
      "name": "Onions",
      "quantity": 0.25,
      "unit": "lbs",
      "expiration_date": "2024-12-28"
    }
  ],
  "meals_per_plan": 3
}
```

### Example 5: Keto Diet
```json
{
  "user_profile": {
    "allergens": [],
    "dietary_preference": "keto",
    "health_constraints": []
  },
  "pantry_items": [],
  "meals_per_plan": 3
}
```

## Testing via cURL

### Test 1: Basic Request
```bash
curl -X POST "http://localhost:8000/api/meal-plans/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "user_profile": {
      "allergens": [],
      "dietary_preference": "none",
      "health_constraints": []
    },
    "pantry_items": [],
    "meals_per_plan": 3
  }'
```

### Test 2: With Pantry Items
```bash
curl -X POST "http://localhost:8000/api/meal-plans/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "user_profile": {
      "allergens": [],
      "dietary_preference": "vegetarian",
      "health_constraints": []
    },
    "pantry_items": [
      {
        "name": "Rice",
        "quantity": 1.0,
        "unit": "lbs",
        "expiration_date": "2024-12-31"
      }
    ],
    "meals_per_plan": 3
  }'
```

## Testing via Python

```python
import requests

url = "http://localhost:8000/api/meal-plans/generate"

# Example 1: Basic
data = {
    "user_profile": {
        "allergens": [],
        "dietary_preference": "none",
        "health_constraints": []
    },
    "pantry_items": [],
    "meals_per_plan": 3
}

response = requests.post(url, json=data)
print(response.json())

# Example 2: Vegetarian with pantry
data = {
    "user_profile": {
        "allergens": ["Peanuts"],
        "dietary_preference": "vegetarian",
        "health_constraints": []
    },
    "pantry_items": [
        {
            "name": "Rice",
            "quantity": 1.0,
            "unit": "lbs",
            "expiration_date": "2024-12-31"
        }
    ],
    "meals_per_plan": 3
}

response = requests.post(url, json=data)
print(response.json())
```

## Testing via Browser Console

Open browser console (F12) and run:

```javascript
fetch('http://localhost:8000/api/meal-plans/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    user_profile: {
      allergens: [],
      dietary_preference: 'none',
      health_constraints: []
    },
    pantry_items: [],
    meals_per_plan: 3
  })
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.error('Error:', err));
```

## Expected Response Format

```json
{
  "meal_plans": [
    {
      "id": "plan-0",
      "recipes": [
        {
          "id": "r1",
          "name": "Recipe Name",
          "ingredients": [...],
          "nutrition": {...},
          "dietary_tags": [...],
          "prep_time": 25,
          "servings": 2
        }
      ],
      "scores": {
        "nutrition": 85.5,
        "cost": 18.2,
        "sustainability": 25.3,
        "waste": 30.0
      },
      "explanation": "AI explanation text..."
    }
  ],
  "safe_recipe_count": 15,
  "total_recipes": 15
}
```

