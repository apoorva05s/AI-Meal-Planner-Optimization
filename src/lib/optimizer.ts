import { Recipe, PantryItem, UserProfileData, MealPlan, Ingredient } from '../App';

// Stage 1: Rule-Based Safety Layer
export function filterSafeRecipes(
  recipes: Recipe[],
  userProfile: UserProfileData,
  pantryItems: PantryItem[]
): Recipe[] {
  const today = new Date();
  const expiredIngredients = pantryItems
    .filter(item => new Date(item.expirationDate) < today)
    .map(item => item.name.toLowerCase());

  return recipes.filter(recipe => {
    // Check allergens
    const hasAllergen = recipe.ingredients.some(ingredient =>
      ingredient.allergens.some(allergen =>
        userProfile.allergens.map(a => a.toLowerCase()).includes(allergen.toLowerCase())
      )
    );
    if (hasAllergen) return false;

    // Check dietary preference
    if (userProfile.dietaryPreference !== 'none') {
      const isCompatible = recipe.dietary_tags.includes(userProfile.dietaryPreference);
      if (!isCompatible) return false;
    }

    // Check health constraints
    if (userProfile.healthConstraints.includes('Diabetes')) {
      // Filter out high-sugar/high-carb recipes for diabetics
      if (recipe.nutrition.carbs > 60) return false;
    }

    if (userProfile.healthConstraints.includes('High Blood Pressure')) {
      // In a real app, we'd check sodium content
      // For now, we'll allow all recipes
    }

    if (userProfile.healthConstraints.includes('High Cholesterol')) {
      // Filter high-fat recipes
      if (recipe.nutrition.fat > 30) return false;
    }

    if (userProfile.healthConstraints.includes('Celiac Disease')) {
      // Must be gluten-free
      const hasGluten = recipe.ingredients.some(ing =>
        ['Wheat', 'Bread', 'Pasta', 'Flour'].some(glutenSource =>
          ing.allergens.includes(glutenSource) || ing.name.toLowerCase().includes(glutenSource.toLowerCase())
        )
      );
      if (hasGluten) return false;
    }

    // Check for expired ingredients
    const usesExpiredIngredient = recipe.ingredients.some(ingredient =>
      expiredIngredients.includes(ingredient.name.toLowerCase())
    );
    if (usesExpiredIngredient) return false;

    return true;
  });
}

// Stage 2: Multi-Objective Optimization with NSGA-II

interface ObjectiveScores {
  nutrition: number;
  cost: number;
  sustainability: number;
  waste: number;
}

export function calculateObjectiveScores(
  recipes: Recipe[],
  pantryItems: PantryItem[]
): ObjectiveScores {
  // Nutrition Score (higher is better) - normalized 0-100
  const totalProtein = recipes.reduce((sum, r) => sum + r.nutrition.protein, 0);
  const totalCarbs = recipes.reduce((sum, r) => sum + r.nutrition.carbs, 0);
  const totalFat = recipes.reduce((sum, r) => sum + r.nutrition.fat, 0);
  const totalCalories = recipes.reduce((sum, r) => sum + r.nutrition.calories, 0);
  
  // Ideal daily values (for 3 meals)
  const idealProtein = 60; // grams
  const idealCarbs = 200; // grams
  const idealFat = 60; // grams
  const idealCalories = 1800; // kcal
  
  const nutritionScore = Math.max(0, 100 - (
    Math.abs(totalProtein - idealProtein) / idealProtein * 25 +
    Math.abs(totalCarbs - idealCarbs) / idealCarbs * 25 +
    Math.abs(totalFat - idealFat) / idealFat * 25 +
    Math.abs(totalCalories - idealCalories) / idealCalories * 25
  ));

  // Cost Score (lower is better) - total cost in dollars
  const totalCost = recipes.reduce((sum, recipe) =>
    sum + recipe.ingredients.reduce((ingredSum, ing) => ingredSum + ing.cost, 0), 0
  );

  // Sustainability Score (lower is better) - total carbon footprint in kg CO2
  const totalCarbon = recipes.reduce((sum, recipe) =>
    sum + recipe.ingredients.reduce((ingredSum, ing) => ingredSum + ing.carbonFootprint, 0), 0
  );

  // Waste Score (lower is better) - based on pantry usage
  // Calculate how many pantry items are used and prioritize those near expiration
  const today = new Date();
  const pantryMap = new Map(pantryItems.map(item => [item.name.toLowerCase(), item]));
  
  let wasteScore = 100; // Start with max waste (no pantry usage)
  let pantryUsageCount = 0;
  let expiryWeightedUsage = 0;

  recipes.forEach(recipe => {
    recipe.ingredients.forEach(ingredient => {
      const pantryItem = pantryMap.get(ingredient.name.toLowerCase());
      if (pantryItem) {
        pantryUsageCount++;
        
        // Calculate days until expiry
        const daysUntilExpiry = Math.max(0, 
          (new Date(pantryItem.expirationDate).getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
        );
        
        // Items closer to expiry get higher priority (lower days = higher weight)
        const expiryWeight = daysUntilExpiry <= 7 ? (8 - daysUntilExpiry) * 3 : 1;
        expiryWeightedUsage += expiryWeight;
      }
    });
  });

  // Reduce waste score based on pantry usage
  if (pantryItems.length > 0) {
    const pantryUsageRatio = expiryWeightedUsage / (pantryItems.length * 10);
    wasteScore = Math.max(0, 100 - pantryUsageRatio * 100);
  }

  return {
    nutrition: nutritionScore,
    cost: totalCost,
    sustainability: totalCarbon,
    waste: wasteScore
  };
}

// NSGA-II Genetic Algorithm Implementation (Simplified)
interface Individual {
  recipeIds: string[];
  scores: ObjectiveScores;
  dominationCount: number;
  dominatedSolutions: number[];
  rank: number;
  crowdingDistance: number;
}

function dominates(scores1: ObjectiveScores, scores2: ObjectiveScores): boolean {
  // Check if scores1 dominates scores2
  // Maximize nutrition, minimize cost, sustainability, waste
  const betterOrEqual = 
    scores1.nutrition >= scores2.nutrition &&
    scores1.cost <= scores2.cost &&
    scores1.sustainability <= scores2.sustainability &&
    scores1.waste <= scores2.waste;
  
  const strictlyBetter = 
    scores1.nutrition > scores2.nutrition ||
    scores1.cost < scores2.cost ||
    scores1.sustainability < scores2.sustainability ||
    scores1.waste < scores2.waste;
  
  return betterOrEqual && strictlyBetter;
}

function fastNonDominatedSort(population: Individual[]): Individual[][] {
  const fronts: Individual[][] = [[]];
  
  for (let i = 0; i < population.length; i++) {
    population[i].dominationCount = 0;
    population[i].dominatedSolutions = [];
    
    for (let j = 0; j < population.length; j++) {
      if (i === j) continue;
      
      if (dominates(population[i].scores, population[j].scores)) {
        population[i].dominatedSolutions.push(j);
      } else if (dominates(population[j].scores, population[i].scores)) {
        population[i].dominationCount++;
      }
    }
    
    if (population[i].dominationCount === 0) {
      population[i].rank = 0;
      fronts[0].push(population[i]);
    }
  }
  
  let currentFront = 0;
  while (fronts[currentFront].length > 0) {
    const nextFront: Individual[] = [];
    
    for (const individual of fronts[currentFront]) {
      for (const dominatedIdx of individual.dominatedSolutions) {
        population[dominatedIdx].dominationCount--;
        
        if (population[dominatedIdx].dominationCount === 0) {
          population[dominatedIdx].rank = currentFront + 1;
          nextFront.push(population[dominatedIdx]);
        }
      }
    }
    
    currentFront++;
    if (nextFront.length > 0) {
      fronts.push(nextFront);
    } else {
      break;
    }
  }
  
  return fronts.filter(f => f.length > 0);
}

function calculateCrowdingDistance(front: Individual[]): void {
  if (front.length === 0) return;
  
  front.forEach(ind => ind.crowdingDistance = 0);
  
  const objectives: (keyof ObjectiveScores)[] = ['nutrition', 'cost', 'sustainability', 'waste'];
  
  for (const objective of objectives) {
    front.sort((a, b) => a.scores[objective] - b.scores[objective]);
    
    front[0].crowdingDistance = Infinity;
    front[front.length - 1].crowdingDistance = Infinity;
    
    const range = front[front.length - 1].scores[objective] - front[0].scores[objective];
    
    if (range === 0) continue;
    
    for (let i = 1; i < front.length - 1; i++) {
      front[i].crowdingDistance +=
        (front[i + 1].scores[objective] - front[i - 1].scores[objective]) / range;
    }
  }
}

function createRandomIndividual(safeRecipes: Recipe[], mealsPerPlan: number, pantryItems: PantryItem[]): Individual {
  const recipeIds: string[] = [];
  const availableRecipes = [...safeRecipes];
  
  for (let i = 0; i < mealsPerPlan && availableRecipes.length > 0; i++) {
    const randomIndex = Math.floor(Math.random() * availableRecipes.length);
    recipeIds.push(availableRecipes[randomIndex].id);
    availableRecipes.splice(randomIndex, 1);
  }
  
  const recipes = recipeIds.map(id => safeRecipes.find(r => r.id === id)!).filter(Boolean);
  const scores = calculateObjectiveScores(recipes, pantryItems);
  
  return {
    recipeIds,
    scores,
    dominationCount: 0,
    dominatedSolutions: [],
    rank: 0,
    crowdingDistance: 0
  };
}

function crossover(parent1: Individual, parent2: Individual, safeRecipes: Recipe[], pantryItems: PantryItem[]): Individual {
  const crossoverPoint = Math.floor(parent1.recipeIds.length / 2);
  const recipeIds = [
    ...parent1.recipeIds.slice(0, crossoverPoint),
    ...parent2.recipeIds.slice(crossoverPoint)
  ];
  
  // Remove duplicates
  const uniqueIds = Array.from(new Set(recipeIds));
  
  const recipes = uniqueIds.map(id => safeRecipes.find(r => r.id === id)!).filter(Boolean);
  const scores = calculateObjectiveScores(recipes, pantryItems);
  
  return {
    recipeIds: uniqueIds,
    scores,
    dominationCount: 0,
    dominatedSolutions: [],
    rank: 0,
    crowdingDistance: 0
  };
}

function mutate(individual: Individual, safeRecipes: Recipe[], mutationRate: number, pantryItems: PantryItem[]): Individual {
  if (Math.random() > mutationRate) return individual;
  
  const recipeIds = [...individual.recipeIds];
  const mutationIndex = Math.floor(Math.random() * recipeIds.length);
  
  // Replace with a random recipe
  const availableRecipes = safeRecipes.filter(r => !recipeIds.includes(r.id));
  if (availableRecipes.length > 0) {
    const randomRecipe = availableRecipes[Math.floor(Math.random() * availableRecipes.length)];
    recipeIds[mutationIndex] = randomRecipe.id;
  }
  
  const recipes = recipeIds.map(id => safeRecipes.find(r => r.id === id)!).filter(Boolean);
  const scores = calculateObjectiveScores(recipes, pantryItems);
  
  return {
    recipeIds,
    scores,
    dominationCount: 0,
    dominatedSolutions: [],
    rank: 0,
    crowdingDistance: 0
  };
}

export function runNSGAII(
  safeRecipes: Recipe[],
  pantryItems: PantryItem[],
  populationSize: number = 50,
  generations: number = 100,
  mealsPerPlan: number = 3
): Individual[] {
  // Initialize population
  let population: Individual[] = [];
  for (let i = 0; i < populationSize; i++) {
    population.push(createRandomIndividual(safeRecipes, mealsPerPlan, pantryItems));
  }
  
  // Evolution loop
  for (let gen = 0; gen < generations; gen++) {
    // Generate offspring
    const offspring: Individual[] = [];
    
    while (offspring.length < populationSize) {
      const parent1 = population[Math.floor(Math.random() * population.length)];
      const parent2 = population[Math.floor(Math.random() * population.length)];
      
      let child = crossover(parent1, parent2, safeRecipes, pantryItems);
      child = mutate(child, safeRecipes, 0.1, pantryItems);
      
      offspring.push(child);
    }
    
    // Combine population and offspring
    const combined = [...population, ...offspring];
    
    // Non-dominated sorting
    const fronts = fastNonDominatedSort(combined);
    
    // Calculate crowding distance
    fronts.forEach(front => calculateCrowdingDistance(front));
    
    // Select next generation
    const nextPopulation: Individual[] = [];
    let frontIndex = 0;
    
    while (nextPopulation.length < populationSize && frontIndex < fronts.length) {
      const front = fronts[frontIndex];
      
      if (nextPopulation.length + front.length <= populationSize) {
        nextPopulation.push(...front);
      } else {
        // Sort by crowding distance and take the best
        front.sort((a, b) => b.crowdingDistance - a.crowdingDistance);
        const remaining = populationSize - nextPopulation.length;
        nextPopulation.push(...front.slice(0, remaining));
      }
      
      frontIndex++;
    }
    
    population = nextPopulation;
  }
  
  // Return Pareto front (rank 0)
  const fronts = fastNonDominatedSort(population);
  return fronts[0] || [];
}

// Generate explanations for meal plans (XAI)
export function generateExplanation(
  mealPlan: Individual,
  allRecipes: Recipe[],
  pantryItems: PantryItem[]
): string {
  const recipes = mealPlan.recipeIds
    .map(id => allRecipes.find(r => r.id === id))
    .filter(Boolean) as Recipe[];
  
  const explanations: string[] = [];
  
  // Nutrition explanation
  if (mealPlan.scores.nutrition > 80) {
    explanations.push('Excellent nutritional balance with optimal protein, carbs, and healthy fats');
  } else if (mealPlan.scores.nutrition > 60) {
    explanations.push('Good nutritional profile meeting most dietary requirements');
  } else {
    explanations.push('Moderate nutrition; consider adding more protein or vegetables');
  }
  
  // Cost explanation
  if (mealPlan.scores.cost < 15) {
    explanations.push('Very budget-friendly option');
  } else if (mealPlan.scores.cost < 25) {
    explanations.push('Moderately priced meals');
  } else {
    explanations.push('Premium ingredients with higher cost');
  }
  
  // Sustainability explanation
  if (mealPlan.scores.sustainability < 20) {
    explanations.push('Low carbon footprint with sustainable ingredients');
  } else if (mealPlan.scores.sustainability < 40) {
    explanations.push('Moderate environmental impact');
  } else {
    explanations.push('Higher carbon footprint due to animal proteins');
  }
  
  // Waste explanation
  const pantryMap = new Map(pantryItems.map(item => [item.name.toLowerCase(), item]));
  const pantryIngredientsUsed: string[] = [];
  
  recipes.forEach(recipe => {
    recipe.ingredients.forEach(ingredient => {
      if (pantryMap.has(ingredient.name.toLowerCase())) {
        pantryIngredientsUsed.push(ingredient.name);
      }
    });
  });
  
  if (pantryIngredientsUsed.length > 0) {
    explanations.push(`Uses ${pantryIngredientsUsed.length} ingredient(s) from your pantry: ${pantryIngredientsUsed.slice(0, 3).join(', ')}${pantryIngredientsUsed.length > 3 ? '...' : ''}`);
  } else if (pantryItems.length > 0) {
    explanations.push('No pantry items used - consider generating again for better waste reduction');
  }
  
  return explanations.join('. ') + '.';
}
