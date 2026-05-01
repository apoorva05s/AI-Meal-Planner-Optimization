import time
import requests

payload = {
  "user_profile": {"allergens": [], "dietary_preference": "vegan", "health_constraints": []},
  "pantry_items": [],
  "meals_per_plan": 4,
  "population_size": 120,
  "generations": 200
}  # heavy payload above

start = time.time()
r = requests.post("http://127.0.0.1:8000/generate", json=payload)
end = time.time()

print("Execution Time:", end - start, "seconds")
