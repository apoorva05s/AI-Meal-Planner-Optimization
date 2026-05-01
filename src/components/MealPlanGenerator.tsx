import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Loader2, CheckCircle, Shield, Brain } from 'lucide-react';
import { UserProfileData, PantryItem, MealPlan } from '../App';
import { generateMealPlans, MealPlanResponse } from '../lib/api';

interface MealPlanGeneratorProps {
  userProfile: UserProfileData;
  pantryItems: PantryItem[];
  onComplete: (mealPlans: MealPlan[]) => void;
}

export function MealPlanGenerator({
  userProfile,
  pantryItems,
  onComplete
}: MealPlanGeneratorProps) {
  const [stage, setStage] = useState<'ready' | 'filtering' | 'optimizing' | 'complete'>('ready');
  const [progress, setProgress] = useState(0);
  const [safeRecipeCount, setSafeRecipeCount] = useState(0);
  const [mealsPerPlan, setMealsPerPlan] = useState(3);

  useEffect(() => {
    if (stage === 'filtering') {
      // Simulate filtering stage
      setTimeout(() => {
        setProgress(50);
        setStage('optimizing');
      }, 1000);
    } else if (stage === 'optimizing') {
      // Call backend API
      const generatePlans = async () => {
        try {
          const request = {
            user_profile: {
              allergens: userProfile.allergens,
              dietary_preference: userProfile.dietaryPreference,
              health_constraints: userProfile.healthConstraints
            },
            pantry_items: pantryItems.map(item => ({
              name: item.name,
              quantity: item.quantity,
              unit: item.unit,
              expiration_date: item.expirationDate
            })),
            meals_per_plan: mealsPerPlan,
            population_size: 50,
            generations: 100
          };

          const response: MealPlanResponse = await generateMealPlans(request);
          
          if (response.meal_plans.length === 0) {
            alert('No recipes found matching your criteria. Please adjust your preferences.');
            setStage('ready');
            return;
          }

          setSafeRecipeCount(response.safe_recipe_count);
          setProgress(100);
          setStage('complete');
          
          setTimeout(() => {
            onComplete(response.meal_plans);
          }, 500);
        } catch (error) {
          console.error('Error generating meal plans:', error);
          alert('Failed to generate meal plans. Please try again.');
          setStage('ready');
        }
      };

      generatePlans();
    }
  }, [stage, userProfile, pantryItems, mealsPerPlan, onComplete]);

  const handleGenerate = () => {
    setProgress(0);
    setStage('filtering');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-emerald-900">Generate Meal Plans</h2>
        <p className="text-gray-600 mt-2">
          Run the AI optimization algorithm to find your perfect meal plans
        </p>
      </div>

      {/* Configuration */}
      {stage === 'ready' && (
        <Card className="p-6 space-y-6">
          <div>
            <h3 className="text-gray-900 mb-4">Configuration</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Number of meals per plan
                </label>
                <div className="flex gap-3">
                  {[2, 3, 4, 5].map(num => (
                    <button
                      key={num}
                      onClick={() => setMealsPerPlan(num)}
                      className={`px-6 py-3 rounded-lg border-2 transition-all ${
                        mealsPerPlan === num
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : 'border-gray-200 hover:border-emerald-300'
                      }`}
                    >
                      {num} meals
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-lg p-6 space-y-3">
            <h4 className="text-emerald-900">Ready to Generate</h4>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Total recipes in database:</p>
                <p className="text-gray-900">Loading...</p>
              </div>
              <div>
                <p className="text-gray-600">Pantry items:</p>
                <p className="text-gray-900">{pantryItems.length} items</p>
              </div>
              <div>
                <p className="text-gray-600">Allergens to avoid:</p>
                <p className="text-gray-900">{userProfile.allergens.length || 'None'}</p>
              </div>
              <div>
                <p className="text-gray-600">Dietary preference:</p>
                <p className="text-gray-900">{userProfile.dietaryPreference === 'none' ? 'No restriction' : userProfile.dietaryPreference}</p>
              </div>
            </div>
          </div>

          <Button
            onClick={handleGenerate}
            size="lg"
            className="w-full bg-gradient-to-r from-emerald-500 to-blue-600"
          >
            Generate Optimal Meal Plans
          </Button>
        </Card>
      )}

      {/* Processing */}
      {(stage === 'filtering' || stage === 'optimizing' || stage === 'complete') && (
        <Card className="p-8 space-y-6">
          <div className="text-center space-y-4">
            {stage === 'complete' ? (
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="text-green-600" size={32} />
              </div>
            ) : (
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                <Loader2 className="text-emerald-600 animate-spin" size={32} />
              </div>
            )}
            
            <div>
              <h3 className="text-gray-900 mb-2">
                {stage === 'filtering' && 'Stage 1: Filtering Safe Recipes'}
                {stage === 'optimizing' && 'Stage 2: Multi-Objective Optimization'}
                {stage === 'complete' && 'Optimization Complete!'}
              </h3>
              <p className="text-gray-600">
                {stage === 'filtering' && 'Applying rule-based safety filters...'}
                {stage === 'optimizing' && 'Running NSGA-II genetic algorithm...'}
                {stage === 'complete' && 'Your optimal meal plans are ready'}
              </p>
            </div>
          </div>

          <Progress value={progress} className="h-3" />

          {/* Stage Details */}
          <div className="space-y-3">
            <div className={`flex items-start gap-3 p-4 rounded-lg transition-all ${
              stage === 'filtering' 
                ? 'bg-emerald-100 border-2 border-emerald-500' 
                : progress >= 50 
                ? 'bg-green-50 border border-green-200' 
                : 'bg-gray-50 border border-gray-200'
            }`}>
              <Shield className={`mt-0.5 ${stage === 'filtering' ? 'text-emerald-600' : progress >= 50 ? 'text-green-600' : 'text-gray-400'}`} size={20} />
              <div className="flex-1">
                <p className={`${stage === 'filtering' ? 'text-emerald-900' : progress >= 50 ? 'text-green-900' : 'text-gray-600'}`}>
                  Rule-Based Safety Layer
                </p>
                {progress >= 50 && (
                  <p className="text-sm text-green-700 mt-1">
                    ✓ Filtered to {safeRecipeCount} safe recipes
                  </p>
                )}
              </div>
            </div>

            <div className={`flex items-start gap-3 p-4 rounded-lg transition-all ${
              stage === 'optimizing' 
                ? 'bg-blue-100 border-2 border-blue-500' 
                : stage === 'complete'
                ? 'bg-green-50 border border-green-200' 
                : 'bg-gray-50 border border-gray-200'
            }`}>
              <Brain className={`mt-0.5 ${stage === 'optimizing' ? 'text-blue-600' : stage === 'complete' ? 'text-green-600' : 'text-gray-400'}`} size={20} />
              <div className="flex-1">
                <p className={`${stage === 'optimizing' ? 'text-blue-900' : stage === 'complete' ? 'text-green-900' : 'text-gray-600'}`}>
                  Multi-Objective Optimization (NSGA-II)
                </p>
                {stage === 'optimizing' && (
                  <p className="text-sm text-blue-700 mt-1">
                    Evolving population to find Pareto front...
                  </p>
                )}
                {stage === 'complete' && (
                  <p className="text-sm text-green-700 mt-1">
                    ✓ Found optimal solutions on Pareto front
                  </p>
                )}
              </div>
            </div>
          </div>

          {stage === 'complete' && (
            <div className="text-center pt-4">
              <p className="text-green-600">
                Redirecting to results...
              </p>
            </div>
          )}
        </Card>
      )}

      {/* Info Cards */}
      {stage === 'ready' && (
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <Card className="p-6 border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
            <div className="flex items-start gap-4">
              <div className="bg-emerald-500 text-white p-3 rounded-lg">
                <Shield size={24} />
              </div>
              <div>
                <h4 className="text-emerald-900 mb-2">Safety First</h4>
                <p className="text-sm text-gray-600">
                  All recipes are filtered to exclude your allergens, respect your dietary preferences,
                  and avoid expired pantry items.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white">
            <div className="flex items-start gap-4">
              <div className="bg-blue-500 text-white p-3 rounded-lg">
                <Brain size={24} />
              </div>
              <div>
                <h4 className="text-blue-900 mb-2">AI Optimization</h4>
                <p className="text-sm text-gray-600">
                  The NSGA-II algorithm finds the best trade-offs between nutrition, cost,
                  sustainability, and waste reduction.
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
