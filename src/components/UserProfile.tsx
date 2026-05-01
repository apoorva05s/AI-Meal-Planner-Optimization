import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { X } from 'lucide-react';
import { UserProfileData } from '../App';

interface UserProfileProps {
  initialProfile: UserProfileData;
  onComplete: (profile: UserProfileData) => void;
}

const COMMON_ALLERGENS = [
  'Peanuts', 'Tree Nuts', 'Milk', 'Eggs', 'Fish', 'Shellfish', 'Soy', 'Wheat', 'Sesame'
];

const DIETARY_PREFERENCES = [
  { value: 'none', label: 'No Restriction' },
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'vegan', label: 'Vegan' },
  { value: 'pescatarian', label: 'Pescatarian' },
  { value: 'keto', label: 'Keto' },
  { value: 'paleo', label: 'Paleo' }
];

const HEALTH_CONSTRAINTS = [
  'Diabetes', 'High Blood Pressure', 'High Cholesterol', 'Celiac Disease', 'GERD'
];

export function UserProfile({ initialProfile, onComplete }: UserProfileProps) {
  const [allergens, setAllergens] = useState<string[]>(initialProfile.allergens);
  const [dietaryPreference, setDietaryPreference] = useState(initialProfile.dietaryPreference);
  const [healthConstraints, setHealthConstraints] = useState<string[]>(initialProfile.healthConstraints);
  const [customAllergen, setCustomAllergen] = useState('');
  const [customHealthConstraint, setCustomHealthConstraint] = useState('');

  const toggleAllergen = (allergen: string) => {
    setAllergens(prev =>
      prev.includes(allergen)
        ? prev.filter(a => a !== allergen)
        : [...prev, allergen]
    );
  };

  const addCustomAllergen = () => {
    if (customAllergen.trim() && !allergens.includes(customAllergen.trim())) {
      setAllergens([...allergens, customAllergen.trim()]);
      setCustomAllergen('');
    }
  };

  const removeAllergen = (allergen: string) => {
    setAllergens(prev => prev.filter(a => a !== allergen));
  };

  const toggleHealthConstraint = (constraint: string) => {
    setHealthConstraints(prev =>
      prev.includes(constraint)
        ? prev.filter(c => c !== constraint)
        : [...prev, constraint]
    );
  };

  const addCustomHealthConstraint = () => {
    if (customHealthConstraint.trim() && !healthConstraints.includes(customHealthConstraint.trim())) {
      setHealthConstraints([...healthConstraints, customHealthConstraint.trim()]);
      setCustomHealthConstraint('');
    }
  };

  const removeHealthConstraint = (constraint: string) => {
    setHealthConstraints(prev => prev.filter(c => c !== constraint));
  };

  const handleSubmit = () => {
    onComplete({
      allergens,
      dietaryPreference,
      healthConstraints
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-emerald-900">Your Profile</h2>
        <p className="text-gray-600 mt-2">
          Tell us about your dietary needs and preferences
        </p>
      </div>

      {/* Allergens Section */}
      <Card className="p-6 space-y-4">
        <div>
          <h3 className="text-gray-900 mb-2">Food Allergens</h3>
          <p className="text-sm text-gray-600">
            Select all allergens you need to avoid. The safety layer will filter out any recipes containing these.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {COMMON_ALLERGENS.map(allergen => (
            <Badge
              key={allergen}
              variant={allergens.includes(allergen) ? 'default' : 'outline'}
              className={`cursor-pointer transition-all ${
                allergens.includes(allergen)
                  ? 'bg-red-500 hover:bg-red-600'
                  : 'hover:border-red-500'
              }`}
              onClick={() => toggleAllergen(allergen)}
            >
              {allergen}
            </Badge>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={customAllergen}
            onChange={(e) => setCustomAllergen(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addCustomAllergen()}
            placeholder="Add custom allergen..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
          />
          <Button onClick={addCustomAllergen} variant="outline" size="sm">
            Add
          </Button>
        </div>

        {allergens.some(a => !COMMON_ALLERGENS.includes(a)) && (
          <div className="flex flex-wrap gap-2">
            {allergens.filter(a => !COMMON_ALLERGENS.includes(a)).map(allergen => (
              <Badge
                key={allergen}
                className="bg-red-500 hover:bg-red-600 cursor-pointer"
                onClick={() => removeAllergen(allergen)}
              >
                {allergen}
                <X size={14} className="ml-1" />
              </Badge>
            ))}
          </div>
        )}
      </Card>

      {/* Dietary Preference */}
      <Card className="p-6 space-y-4">
        <div>
          <h3 className="text-gray-900 mb-2">Dietary Preference</h3>
          <p className="text-sm text-gray-600">
            Choose your dietary lifestyle. Recipes will be filtered to match your preference.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          {DIETARY_PREFERENCES.map(pref => (
            <button
              key={pref.value}
              onClick={() => setDietaryPreference(pref.value)}
              className={`p-4 rounded-lg border-2 transition-all text-center ${
                dietaryPreference === pref.value
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                  : 'border-gray-200 hover:border-emerald-300'
              }`}
            >
              {pref.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Health Constraints */}
      <Card className="p-6 space-y-4">
        <div>
          <h3 className="text-gray-900 mb-2">Health Constraints</h3>
          <p className="text-sm text-gray-600">
            Select any health conditions that require dietary restrictions.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {HEALTH_CONSTRAINTS.map(constraint => (
            <Badge
              key={constraint}
              variant={healthConstraints.includes(constraint) ? 'default' : 'outline'}
              className={`cursor-pointer transition-all ${
                healthConstraints.includes(constraint)
                  ? 'bg-orange-500 hover:bg-orange-600'
                  : 'hover:border-orange-500'
              }`}
              onClick={() => toggleHealthConstraint(constraint)}
            >
              {constraint}
            </Badge>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={customHealthConstraint}
            onChange={(e) => setCustomHealthConstraint(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addCustomHealthConstraint()}
            placeholder="Add custom health constraint..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
          />
          <Button onClick={addCustomHealthConstraint} variant="outline" size="sm">
            Add
          </Button>
        </div>

        {healthConstraints.some(c => !HEALTH_CONSTRAINTS.includes(c)) && (
          <div className="flex flex-wrap gap-2">
            {healthConstraints.filter(c => !HEALTH_CONSTRAINTS.includes(c)).map(constraint => (
              <Badge
                key={constraint}
                className="bg-orange-500 hover:bg-orange-600 cursor-pointer"
                onClick={() => removeHealthConstraint(constraint)}
              >
                {constraint}
                <X size={14} className="ml-1" />
              </Badge>
            ))}
          </div>
        )}
      </Card>

      {/* Summary */}
      {(allergens.length > 0 || dietaryPreference !== 'none' || healthConstraints.length > 0) && (
        <Card className="p-6 bg-gradient-to-br from-emerald-50 to-blue-50 border-emerald-200">
          <h3 className="text-emerald-900 mb-3">Your Profile Summary</h3>
          <div className="space-y-2 text-sm">
            {allergens.length > 0 && (
              <p>
                <span className="text-gray-700">Allergens to avoid:</span>{' '}
                <span className="text-gray-900">{allergens.join(', ')}</span>
              </p>
            )}
            {dietaryPreference !== 'none' && (
              <p>
                <span className="text-gray-700">Dietary preference:</span>{' '}
                <span className="text-gray-900">{DIETARY_PREFERENCES.find(p => p.value === dietaryPreference)?.label}</span>
              </p>
            )}
            {healthConstraints.length > 0 && (
              <p>
                <span className="text-gray-700">Health constraints:</span>{' '}
                <span className="text-gray-900">{healthConstraints.join(', ')}</span>
              </p>
            )}
          </div>
        </Card>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <Button onClick={handleSubmit} size="lg" className="bg-gradient-to-r from-emerald-500 to-blue-600">
          Continue to Pantry
        </Button>
      </div>
    </div>
  );
}