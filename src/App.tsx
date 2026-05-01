import { useState } from 'react';
import { Home } from './components/Home';
import { UserProfile } from './components/UserProfile';
import { PantryManager } from './components/PantryManager';
import { MealPlanGenerator } from './components/MealPlanGenerator';
import { Results } from './components/Results';
import { Button } from './components/ui/button';
import { ChefHat, User, Package, Sparkles, BarChart3 } from 'lucide-react';

export interface UserProfileData {
  allergens: string[];
  dietaryPreference: string;
  healthConstraints: string[];
}

export interface PantryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  expirationDate: string;
}

export interface MealPlan {
  id: string;
  recipes: Recipe[];
  recipe_details?: RecipeDetail[];
  scores: {
    nutrition: number;
    cost: number;
    sustainability: number;
    waste: number;
  };
  explanation: string;
  priority?: string;
}

export interface RecipeDetail {
  recipe: Recipe;
  ingredient_breakdown: {
    from_pantry: Ingredient[];
    need_to_buy: Ingredient[];
  };
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: Ingredient[];
  nutrition: {
    protein: number;
    carbs: number;
    fat: number;
    calories: number;
  };
  dietary_tags: string[];
  prep_time: number;
  servings: number;
  instructions?: string;
}

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
  cost: number;
  carbonFootprint: number;
  allergens: string[];
}

export default function App() {
  const [currentStep, setCurrentStep] = useState<'home' | 'profile' | 'pantry' | 'generate' | 'results'>('home');
  const [userProfile, setUserProfile] = useState<UserProfileData>({
    allergens: [],
    dietaryPreference: 'none',
    healthConstraints: []
  });
  const [pantryItems, setPantryItems] = useState<PantryItem[]>([]);
  const [mealPlans, setMealPlans] = useState<MealPlan[]>([]);

  const handleProfileComplete = (profile: UserProfileData) => {
    setUserProfile(profile);
    setCurrentStep('pantry');
  };

  const handlePantryComplete = (items: PantryItem[]) => {
    setPantryItems(items);
    setCurrentStep('generate');
  };

  const handleMealPlansGenerated = (plans: MealPlan[]) => {
    setMealPlans(plans);
    setCurrentStep('results');
  };

  const resetApp = () => {
    setCurrentStep('home');
    setMealPlans([]);
  };

  const steps = [
    { id: 'home', label: 'Home', icon: ChefHat },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'pantry', label: 'Pantry', icon: Package },
    { id: 'generate', label: 'Generate', icon: Sparkles },
    { id: 'results', label: 'Results', icon: BarChart3 }
  ];

  const currentStepIndex = steps.findIndex(step => step.id === currentStep);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-emerald-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-emerald-500 to-blue-600 p-2 rounded-xl">
                <ChefHat className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-emerald-900">AI Precision Nutrition</h1>
                <p className="text-sm text-emerald-600">Optimized Meal Planning</p>
              </div>
            </div>
            {currentStep !== 'home' && (
              <Button onClick={resetApp} variant="outline" size="sm">
                Start Over
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Progress Steps */}
      {currentStep !== 'home' && (
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              {steps.slice(1).map((step, index) => {
                const stepIndex = index + 1;
                const isActive = stepIndex === currentStepIndex;
                const isComplete = stepIndex < currentStepIndex;
                const Icon = step.icon;

                return (
                  <div key={step.id} className="flex items-center flex-1">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                          isActive
                            ? 'bg-emerald-500 text-white shadow-lg'
                            : isComplete
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        <Icon size={20} />
                      </div>
                      <span
                        className={`hidden sm:block ${
                          isActive ? 'text-emerald-900' : isComplete ? 'text-emerald-700' : 'text-gray-400'
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                    {index < steps.length - 2 && (
                      <div className="flex-1 h-0.5 mx-4 bg-gray-200">
                        <div
                          className={`h-full transition-all ${
                            isComplete ? 'bg-emerald-500' : 'bg-gray-200'
                          }`}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentStep === 'home' && <Home onGetStarted={() => setCurrentStep('profile')} />}
        {currentStep === 'profile' && (
          <UserProfile initialProfile={userProfile} onComplete={handleProfileComplete} />
        )}
        {currentStep === 'pantry' && (
          <PantryManager initialItems={pantryItems} onComplete={handlePantryComplete} />
        )}
        {currentStep === 'generate' && (
          <MealPlanGenerator
            userProfile={userProfile}
            pantryItems={pantryItems}
            onComplete={handleMealPlansGenerated}
          />
        )}
        {currentStep === 'results' && (
          <Results mealPlans={mealPlans} onRegenerate={() => setCurrentStep('generate')} />
        )}
      </main>
    </div>
  );
}
