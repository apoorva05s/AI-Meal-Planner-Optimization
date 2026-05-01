import { Button } from './ui/button';
import { Card } from './ui/card';
import { Shield, Target, Leaf, Trash2, Brain, Sparkles } from 'lucide-react';

interface HomeProps {
  onGetStarted: () => void;
}

export function Home({ onGetStarted }: HomeProps) {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full">
          <Sparkles size={16} />
          <span className="text-sm">AI-Powered Multi-Objective Optimization</span>
        </div>
        <h1 className="text-5xl text-emerald-900 max-w-4xl mx-auto">
          AI Precision Nutrition Meal Planner
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Optimize your meal planning with advanced AI algorithms that balance nutrition, cost,
          sustainability, and waste reduction - all while respecting your dietary needs and preferences.
        </p>
        <Button onClick={onGetStarted} size="lg" className="bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700">
          Get Started
        </Button>
      </div>

      {/* How It Works */}
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-emerald-900">How It Works</h2>
          <p className="text-gray-600 mt-2">
            Two-stage intelligent pipeline for safe and optimized meal planning
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Stage 1 */}
          <Card className="p-6 border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
            <div className="flex items-start gap-4">
              <div className="bg-emerald-500 text-white p-3 rounded-lg">
                <Shield size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-emerald-900 mb-2">Stage 1: Rule-Based Safety Layer</h3>
                <p className="text-gray-600 mb-4">
                  A hard filter that ensures all recommended recipes are safe for you.
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-1">•</span>
                    <span><span className="font-semibold">Allergen Filtering:</span> Removes recipes with your allergens</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-1">•</span>
                    <span><span className="font-semibold">Dietary Compliance:</span> Respects vegan, vegetarian, and other preferences</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-1">•</span>
                    <span><span className="font-semibold">Health Constraints:</span> Filters based on diabetes and other conditions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-1">•</span>
                    <span><span className="font-semibold">Expiry Check:</span> Prevents use of expired pantry items</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Stage 2 */}
          <Card className="p-6 border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white">
            <div className="flex items-start gap-4">
              <div className="bg-blue-500 text-white p-3 rounded-lg">
                <Brain size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-blue-900 mb-2">Stage 2: Multi-Objective Optimization</h3>
                <p className="text-gray-600 mb-4">
                  NSGA-II genetic algorithm finds optimal meal plans on the Pareto front.
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span><span className="font-semibold">Population Evolution:</span> Iteratively improves meal plans</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span><span className="font-semibold">Pareto Optimization:</span> Finds best trade-offs between objectives</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span><span className="font-semibold">Four Objectives:</span> Balances nutrition, cost, sustainability, waste</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span><span className="font-semibold">XAI Explanations:</span> Transparent reasoning for each recommendation</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Four Objectives */}
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-emerald-900">Optimization Objectives</h2>
          <p className="text-gray-600 mt-2">
            Every meal plan is optimized across these four competing dimensions
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-6 text-center space-y-3 hover:shadow-lg transition-shadow">
            <div className="bg-red-100 text-red-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
              <Target size={24} />
            </div>
            <h3 className="text-gray-900">Maximize Nutrition</h3>
            <p className="text-sm text-gray-600">
              Optimize protein, carbs, fat, and calorie balance for your health goals
            </p>
          </Card>

          <Card className="p-6 text-center space-y-3 hover:shadow-lg transition-shadow">
            <div className="bg-green-100 text-green-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
              <span className="text-xl">$</span>
            </div>
            <h3 className="text-gray-900">Minimize Cost</h3>
            <p className="text-sm text-gray-600">
              Keep your meal plans affordable without sacrificing quality
            </p>
          </Card>

          <Card className="p-6 text-center space-y-3 hover:shadow-lg transition-shadow">
            <div className="bg-emerald-100 text-emerald-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
              <Leaf size={24} />
            </div>
            <h3 className="text-gray-900">Minimize Carbon Impact</h3>
            <p className="text-sm text-gray-600">
              Reduce environmental footprint with sustainable ingredient choices
            </p>
          </Card>

          <Card className="p-6 text-center space-y-3 hover:shadow-lg transition-shadow">
            <div className="bg-orange-100 text-orange-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
              <Trash2 size={24} />
            </div>
            <h3 className="text-gray-900">Minimize Waste</h3>
            <p className="text-sm text-gray-600">
              Use pantry ingredients before expiration to reduce food waste
            </p>
          </Card>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center py-12 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-2xl text-white">
        <h2 className="text-white mb-4">Ready to Transform Your Meal Planning?</h2>
        <p className="text-emerald-50 mb-6 max-w-2xl mx-auto">
          Let AI handle the complexity while you enjoy perfectly optimized, safe, and sustainable meal plans
        </p>
        <Button
          onClick={onGetStarted}
          size="lg"
          className="bg-white text-emerald-600 hover:bg-emerald-50"
        >
          Start Your Journey
        </Button>
      </div>
    </div>
  );
}
