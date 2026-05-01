import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Target, DollarSign, Leaf, Trash2, Clock, Users, 
  TrendingUp, TrendingDown, ChevronDown, ChevronUp, Sparkles
} from 'lucide-react';
import { MealPlan } from '../App';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar
} from 'recharts';

interface ResultsProps {
  mealPlans: MealPlan[];
  onRegenerate: () => void;
}

export function Results({ mealPlans, onRegenerate }: ResultsProps) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [expandedRecipes, setExpandedRecipes] = useState<Set<string>>(new Set());

  const toggleRecipe = (recipeId: string) => {
    const newExpanded = new Set(expandedRecipes);
    if (newExpanded.has(recipeId)) {
      newExpanded.delete(recipeId);
    } else {
      newExpanded.add(recipeId);
    }
    setExpandedRecipes(newExpanded);
  };

  const getScoreColor = (value: number, objective: 'nutrition' | 'cost' | 'sustainability' | 'waste') => {
    if (objective === 'nutrition') {
      // Higher is better
      if (value >= 80) return 'text-green-600';
      if (value >= 60) return 'text-yellow-600';
      return 'text-red-600';
    } else {
      // Lower is better
      if (objective === 'cost') {
        if (value <= 15) return 'text-green-600';
        if (value <= 25) return 'text-yellow-600';
        return 'text-red-600';
      }
      if (objective === 'sustainability') {
        if (value <= 20) return 'text-green-600';
        if (value <= 40) return 'text-yellow-600';
        return 'text-red-600';
      }
      if (objective === 'waste') {
        if (value <= 30) return 'text-green-600';
        if (value <= 60) return 'text-yellow-600';
        return 'text-red-600';
      }
    }
    return 'text-gray-600';
  };

  const getScoreTrend = (value: number, objective: 'nutrition' | 'cost' | 'sustainability' | 'waste') => {
    if (objective === 'nutrition') {
      return value >= 70 ? 'up' : 'down';
    } else {
      if (objective === 'cost') return value <= 20 ? 'up' : 'down';
      if (objective === 'sustainability') return value <= 30 ? 'up' : 'down';
      if (objective === 'waste') return value <= 40 ? 'up' : 'down';
    }
    return 'neutral';
  };

  // Prepare radar chart data
  const getRadarData = (plan: MealPlan) => {
    return [
      { objective: 'Nutrition', value: plan.scores.nutrition, fullMark: 100 },
      { objective: 'Low Cost', value: Math.max(0, 100 - plan.scores.cost * 2), fullMark: 100 },
      { objective: 'Sustainable', value: Math.max(0, 100 - plan.scores.sustainability), fullMark: 100 },
      { objective: 'Low Waste', value: Math.max(0, 100 - plan.scores.waste), fullMark: 100 }
    ];
  };

  // Prepare scatter plot data (Pareto Front)
  const scatterData = mealPlans.map((plan, index) => ({
    name: `Plan ${index + 1}`,
    cost: plan.scores.cost,
    nutrition: plan.scores.nutrition,
    sustainability: plan.scores.sustainability
  }));

  // Prepare comparison bar chart
  const comparisonData = [
    {
      name: 'Nutrition',
      ...Object.fromEntries(mealPlans.slice(0, 4).map((plan, i) => [`Plan ${i + 1}`, plan.scores.nutrition]))
    },
    {
      name: 'Cost',
      ...Object.fromEntries(mealPlans.slice(0, 4).map((plan, i) => [`Plan ${i + 1}`, plan.scores.cost]))
    },
    {
      name: 'Carbon',
      ...Object.fromEntries(mealPlans.slice(0, 4).map((plan, i) => [`Plan ${i + 1}`, plan.scores.sustainability]))
    },
    {
      name: 'Waste',
      ...Object.fromEntries(mealPlans.slice(0, 4).map((plan, i) => [`Plan ${i + 1}`, plan.scores.waste]))
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full">
          <Sparkles size={16} />
          <span className="text-sm">Optimization Complete</span>
        </div>
        <h2 className="text-emerald-900">Your Optimal Meal Plans</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Based on the Pareto front from NSGA-II optimization. Each plan represents the best trade-off
          between nutrition, cost, sustainability, and waste reduction.
        </p>
      </div>

      {/* Visualizations */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Pareto Front: Cost vs Nutrition</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid />
              <XAxis type="number" dataKey="cost" name="Cost ($)" unit="$" />
              <YAxis type="number" dataKey="nutrition" name="Nutrition Score" />
              <ZAxis range={[100, 400]} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Legend />
              <Scatter name="Meal Plans" data={scatterData} fill="#10b981" />
            </ScatterChart>
          </ResponsiveContainer>
          <p className="text-sm text-gray-600 mt-2">
            Plans on the Pareto front represent optimal trade-offs where no objective can improve without worsening another.
          </p>
        </Card>

        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Objective Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              {mealPlans.slice(0, 4).map((_, i) => (
                <Bar key={i} dataKey={`Plan ${i + 1}`} fill={['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'][i]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Meal Plans Grid */}
      <div>
        <h3 className="text-gray-900 mb-4">Select Your Meal Plan</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mealPlans.map((plan, index) => (
            <Card
              key={plan.id}
              className={`p-6 cursor-pointer transition-all hover:shadow-lg ${
                selectedPlan === plan.id
                  ? 'border-2 border-emerald-500 bg-emerald-50'
                  : 'border border-gray-200'
              }`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-gray-900">Plan {index + 1}</h4>
                    {plan.priority && (
                      <p className="text-xs text-emerald-600 mt-1">{plan.priority}</p>
                    )}
                  </div>
                  <Badge className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white">
                    {plan.recipes.length} meals
                  </Badge>
                </div>

                {/* Objective Scores */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white rounded-lg p-3 border border-gray-100">
                    <div className="flex items-center gap-2 mb-1">
                      <Target size={16} className={getScoreColor(plan.scores.nutrition, 'nutrition')} />
                      <span className="text-xs text-gray-600">Nutrition</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className={`text-lg ${getScoreColor(plan.scores.nutrition, 'nutrition')}`}>
                        {plan.scores.nutrition.toFixed(0)}
                      </span>
                      {getScoreTrend(plan.scores.nutrition, 'nutrition') === 'up' ? (
                        <TrendingUp size={14} className="text-green-500" />
                      ) : (
                        <TrendingDown size={14} className="text-red-500" />
                      )}
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-3 border border-gray-100">
                    <div className="flex items-center gap-2 mb-1">
                      <DollarSign size={16} className={getScoreColor(plan.scores.cost, 'cost')} />
                      <span className="text-xs text-gray-600">Cost</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className={`text-lg ${getScoreColor(plan.scores.cost, 'cost')}`}>
                        ${plan.scores.cost.toFixed(2)}
                      </span>
                      {getScoreTrend(plan.scores.cost, 'cost') === 'up' ? (
                        <TrendingUp size={14} className="text-green-500" />
                      ) : (
                        <TrendingDown size={14} className="text-red-500" />
                      )}
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-3 border border-gray-100">
                    <div className="flex items-center gap-2 mb-1">
                      <Leaf size={16} className={getScoreColor(plan.scores.sustainability, 'sustainability')} />
                      <span className="text-xs text-gray-600">Carbon</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className={`text-lg ${getScoreColor(plan.scores.sustainability, 'sustainability')}`}>
                        {plan.scores.sustainability.toFixed(1)}kg
                      </span>
                      {getScoreTrend(plan.scores.sustainability, 'sustainability') === 'up' ? (
                        <TrendingUp size={14} className="text-green-500" />
                      ) : (
                        <TrendingDown size={14} className="text-red-500" />
                      )}
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-3 border border-gray-100">
                    <div className="flex items-center gap-2 mb-1">
                      <Trash2 size={16} className={getScoreColor(plan.scores.waste, 'waste')} />
                      <span className="text-xs text-gray-600">Waste</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className={`text-lg ${getScoreColor(plan.scores.waste, 'waste')}`}>
                        {plan.scores.waste.toFixed(0)}
                      </span>
                      {getScoreTrend(plan.scores.waste, 'waste') === 'up' ? (
                        <TrendingUp size={14} className="text-green-500" />
                      ) : (
                        <TrendingDown size={14} className="text-red-500" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Radar Chart */}
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={getRadarData(plan)}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="objective" tick={{ fontSize: 10 }} />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                      <Radar
                        name={`Plan ${index + 1}`}
                        dataKey="value"
                        stroke="#10b981"
                        fill="#10b981"
                        fillOpacity={0.6}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                {/* XAI Explanation */}
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-3 border border-purple-200">
                  <p className="text-xs text-purple-900">
                    <span className="font-semibold">AI Explanation: </span>
                    {plan.explanation}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Selected Plan Details */}
      {selectedPlan && (
        <Card className="p-6 border-2 border-emerald-500">
          {(() => {
            const plan = mealPlans.find(p => p.id === selectedPlan);
            if (!plan) return null;

            return (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-emerald-900">
                    Plan {mealPlans.findIndex(p => p.id === selectedPlan) + 1} - Recipe Details
                  </h3>
                  <Badge className="bg-emerald-500 text-white">
                    Selected
                  </Badge>
                </div>

                <div className="space-y-4">
                  {plan.recipes.map(recipe => (
                    <Card key={recipe.id} className="p-4 bg-gradient-to-br from-gray-50 to-white">
                      <div
                        className="flex items-start justify-between cursor-pointer"
                        onClick={() => toggleRecipe(recipe.id)}
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="text-gray-900">{recipe.name}</h4>
                            {recipe.dietary_tags.map(tag => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <Clock size={14} />
                              <span>{recipe.prep_time || recipe.prepTime || 0} min</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users size={14} />
                              <span>{recipe.servings} servings</span>
                            </div>
                          </div>
                        </div>
                        {expandedRecipes.has(recipe.id) ? (
                          <ChevronUp className="text-gray-400" />
                        ) : (
                          <ChevronDown className="text-gray-400" />
                        )}
                      </div>

                      {expandedRecipes.has(recipe.id) && (
                        <div className="mt-4 pt-4 border-t border-gray-200 space-y-4">
                          {/* Nutrition Info */}
                          <div>
                            <p className="text-sm text-gray-700 mb-2">Nutrition per serving:</p>
                            <div className="grid grid-cols-4 gap-3">
                              <div className="bg-white rounded-lg p-2 text-center border border-gray-100">
                                <p className="text-xs text-gray-600">Protein</p>
                                <p className="text-emerald-700">{recipe.nutrition.protein}g</p>
                              </div>
                              <div className="bg-white rounded-lg p-2 text-center border border-gray-100">
                                <p className="text-xs text-gray-600">Carbs</p>
                                <p className="text-blue-700">{recipe.nutrition.carbs}g</p>
                              </div>
                              <div className="bg-white rounded-lg p-2 text-center border border-gray-100">
                                <p className="text-xs text-gray-600">Fat</p>
                                <p className="text-orange-700">{recipe.nutrition.fat}g</p>
                              </div>
                              <div className="bg-white rounded-lg p-2 text-center border border-gray-100">
                                <p className="text-xs text-gray-600">Calories</p>
                                <p className="text-purple-700">{recipe.nutrition.calories}</p>
                              </div>
                            </div>
                          </div>

                          {/* Recipe Instructions */}
                          {recipe.instructions && (
                            <div>
                              <p className="text-sm font-semibold text-gray-700 mb-2">Cooking Instructions:</p>
                              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                                <p className="text-sm text-gray-800 whitespace-pre-line">{recipe.instructions}</p>
                              </div>
                            </div>
                          )}

                          {/* Ingredient Breakdown */}
                          {(() => {
                            const recipeDetail = plan.recipe_details?.find(rd => rd.recipe.id === recipe.id);
                            if (!recipeDetail) return null;
                            
                            return (
                              <>
                                {/* From Pantry */}
                                {recipeDetail.ingredient_breakdown.from_pantry.length > 0 && (
                                  <div>
                                    <p className="text-sm font-semibold text-green-700 mb-2">
                                      ✓ From Your Pantry ({recipeDetail.ingredient_breakdown.from_pantry.length} items):
                                    </p>
                                    <div className="space-y-1">
                                      {recipeDetail.ingredient_breakdown.from_pantry.map((ing, i) => (
                                        <div key={i} className="flex items-center justify-between text-sm bg-green-50 rounded px-3 py-2 border border-green-200">
                                          <span className="text-gray-700">
                                            {ing.name} - {ing.quantity} {ing.unit}
                                          </span>
                                          <Badge className="bg-green-500 text-white text-xs">In Pantry</Badge>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {/* Need to Buy */}
                                {recipeDetail.ingredient_breakdown.need_to_buy.length > 0 && (
                                  <div>
                                    <p className="text-sm font-semibold text-orange-700 mb-2">
                                      🛒 Need to Buy ({recipeDetail.ingredient_breakdown.need_to_buy.length} items):
                                    </p>
                                    <div className="space-y-1">
                                      {recipeDetail.ingredient_breakdown.need_to_buy.map((ing, i) => (
                                        <div key={i} className="flex items-center justify-between text-sm bg-orange-50 rounded px-3 py-2 border border-orange-200">
                                          <span className="text-gray-700">
                                            {ing.name} - {ing.quantity} {ing.unit}
                                          </span>
                                          <div className="flex items-center gap-3 text-xs text-gray-500">
                                            <span>${ing.cost.toFixed(2)}</span>
                                            <span>{ing.carbon_footprint.toFixed(1)}kg CO₂</span>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {/* All Ingredients (if no breakdown available) */}
                                {recipeDetail.ingredient_breakdown.from_pantry.length === 0 && 
                                 recipeDetail.ingredient_breakdown.need_to_buy.length === 0 && (
                                  <div>
                                    <p className="text-sm text-gray-700 mb-2">All Ingredients:</p>
                                    <div className="space-y-1">
                                      {recipe.ingredients.map((ing, i) => (
                                        <div key={i} className="flex items-center justify-between text-sm bg-white rounded px-3 py-2 border border-gray-100">
                                          <span className="text-gray-700">
                                            {ing.name} - {ing.quantity} {ing.unit}
                                          </span>
                                          <div className="flex items-center gap-3 text-xs text-gray-500">
                                            <span>${ing.cost.toFixed(2)}</span>
                                            <span>{ing.carbon_footprint?.toFixed(1) || ing.carbonFootprint?.toFixed(1) || '0.0'}kg CO₂</span>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </>
                            );
                          })()}
                        </div>
                      )}
                    </Card>
                  ))}
                </div>
              </div>
            );
          })()}
        </Card>
      )}

      {/* Actions */}
      <div className="flex justify-center gap-4">
        <Button onClick={onRegenerate} variant="outline" size="lg">
          Generate New Plans
        </Button>
        {selectedPlan && (
          <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-blue-600">
            Save This Plan
          </Button>
        )}
      </div>
    </div>
  );
}
