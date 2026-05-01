import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { Plus, Trash2, AlertTriangle } from 'lucide-react';
import { PantryItem } from '../App';

interface PantryManagerProps {
  initialItems: PantryItem[];
  onComplete: (items: PantryItem[]) => void;
}

const COMMON_INGREDIENTS = [
  { name: 'Chicken Breast', unit: 'lbs' },
  { name: 'Ground Beef', unit: 'lbs' },
  { name: 'Salmon', unit: 'lbs' },
  { name: 'Eggs', unit: 'dozen' },
  { name: 'Milk', unit: 'gallons' },
  { name: 'Rice', unit: 'lbs' },
  { name: 'Pasta', unit: 'lbs' },
  { name: 'Tomatoes', unit: 'lbs' },
  { name: 'Onions', unit: 'lbs' },
  { name: 'Garlic', unit: 'bulbs' },
  { name: 'Carrots', unit: 'lbs' },
  { name: 'Potatoes', unit: 'lbs' },
  { name: 'Broccoli', unit: 'lbs' },
  { name: 'Spinach', unit: 'lbs' },
  { name: 'Bell Peppers', unit: 'pieces' },
  { name: 'Olive Oil', unit: 'bottles' },
  { name: 'Butter', unit: 'lbs' },
  { name: 'Cheese', unit: 'lbs' },
  { name: 'Bread', unit: 'loaves' },
  { name: 'Flour', unit: 'lbs' }
];

export function PantryManager({ initialItems, onComplete }: PantryManagerProps) {
  const [pantryItems, setPantryItems] = useState<PantryItem[]>(
    initialItems.length > 0 ? initialItems : []
  );
  const [newItem, setNewItem] = useState({
    name: '',
    quantity: 1,
    unit: 'lbs',
    expirationDate: ''
  });

  const addItem = () => {
    if (newItem.name.trim() && newItem.expirationDate) {
      const item: PantryItem = {
        id: Date.now().toString(),
        ...newItem
      };
      setPantryItems([...pantryItems, item]);
      setNewItem({
        name: '',
        quantity: 1,
        unit: 'lbs',
        expirationDate: ''
      });
    }
  };

  const removeItem = (id: string) => {
    setPantryItems(pantryItems.filter(item => item.id !== id));
  };

  const quickAddIngredient = (ingredient: { name: string; unit: string }) => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 7);
    const item: PantryItem = {
      id: Date.now().toString(),
      name: ingredient.name,
      quantity: 1,
      unit: ingredient.unit,
      expirationDate: tomorrow.toISOString().split('T')[0]
    };
    setPantryItems([...pantryItems, item]);
  };

  const getDaysUntilExpiry = (expirationDate: string) => {
    const today = new Date();
    const expiry = new Date(expirationDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getExpiryStatus = (expirationDate: string) => {
    const days = getDaysUntilExpiry(expirationDate);
    if (days < 0) return { label: 'Expired', color: 'bg-red-500', textColor: 'text-red-700' };
    if (days <= 2) return { label: `${days}d left`, color: 'bg-orange-500', textColor: 'text-orange-700' };
    if (days <= 7) return { label: `${days}d left`, color: 'bg-yellow-500', textColor: 'text-yellow-700' };
    return { label: `${days}d left`, color: 'bg-green-500', textColor: 'text-green-700' };
  };

  const handleContinue = () => {
    onComplete(pantryItems);
  };

  const skipPantry = () => {
    onComplete([]);
  };

  // Get today's date in YYYY-MM-DD format for min date
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-emerald-900">Your Pantry</h2>
        <p className="text-gray-600 mt-2">
          Add ingredients you already have. The optimizer will prioritize using these to minimize waste.
        </p>
      </div>

      {/* Quick Add Section */}
      <Card className="p-6 space-y-4">
        <div>
          <h3 className="text-gray-900 mb-2">Quick Add Common Ingredients</h3>
          <p className="text-sm text-gray-600">
            Click to add common ingredients with a default 7-day expiration
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {COMMON_INGREDIENTS.map(ingredient => (
            <Button
              key={ingredient.name}
              onClick={() => quickAddIngredient(ingredient)}
              variant="outline"
              size="sm"
              className="hover:bg-emerald-50 hover:border-emerald-500"
            >
              <Plus size={14} className="mr-1" />
              {ingredient.name}
            </Button>
          ))}
        </div>
      </Card>

      {/* Add Custom Item */}
      <Card className="p-6 space-y-4">
        <div>
          <h3 className="text-gray-900 mb-2">Add Custom Item</h3>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="sm:col-span-2">
            <Label htmlFor="item-name">Ingredient Name</Label>
            <input
              id="item-name"
              type="text"
              value={newItem.name}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
              placeholder="e.g., Chicken Breast"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            />
          </div>

          <div>
            <Label htmlFor="quantity">Quantity</Label>
            <input
              id="quantity"
              type="number"
              min="0.1"
              step="0.1"
              value={newItem.quantity}
              onChange={(e) => setNewItem({ ...newItem, quantity: parseFloat(e.target.value) || 1 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            />
          </div>

          <div>
            <Label htmlFor="unit">Unit</Label>
            <select
              id="unit"
              value={newItem.unit}
              onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="lbs">lbs</option>
              <option value="oz">oz</option>
              <option value="kg">kg</option>
              <option value="g">g</option>
              <option value="pieces">pieces</option>
              <option value="cups">cups</option>
              <option value="tbsp">tbsp</option>
              <option value="tsp">tsp</option>
              <option value="gallons">gallons</option>
              <option value="liters">liters</option>
            </select>
          </div>

          <div className="sm:col-span-2 md:col-span-3">
            <Label htmlFor="expiry">Expiration Date</Label>
            <input
              id="expiry"
              type="date"
              min={today}
              value={newItem.expirationDate}
              onChange={(e) => setNewItem({ ...newItem, expirationDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            />
          </div>

          <div className="flex items-end">
            <Button onClick={addItem} className="w-full bg-emerald-500 hover:bg-emerald-600">
              <Plus size={16} className="mr-1" />
              Add Item
            </Button>
          </div>
        </div>
      </Card>

      {/* Pantry Items List */}
      {pantryItems.length > 0 && (
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-gray-900">Your Pantry Items ({pantryItems.length})</h3>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <AlertTriangle size={16} className="text-orange-500" />
              <span>Items near expiration will be prioritized</span>
            </div>
          </div>

          <div className="space-y-2">
            {pantryItems
              .sort((a, b) => new Date(a.expirationDate).getTime() - new Date(b.expirationDate).getTime())
              .map(item => {
                const status = getExpiryStatus(item.expirationDate);
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="text-gray-900">{item.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {item.quantity} {item.unit}
                        </Badge>
                        <Badge className={`${status.color} text-white text-xs`}>
                          {status.label}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        Expires: {new Date(item.expirationDate).toLocaleDateString()}
                      </p>
                    </div>
                    <Button
                      onClick={() => removeItem(item.id)}
                      variant="ghost"
                      size="sm"
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                );
              })}
          </div>
        </Card>
      )}

      {/* Empty State */}
      {pantryItems.length === 0 && (
        <Card className="p-12 text-center">
          <div className="max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
              <Plus size={32} className="text-gray-400" />
            </div>
            <h3 className="text-gray-900">No Pantry Items Yet</h3>
            <p className="text-gray-600">
              Add ingredients you already have to help the optimizer minimize waste and save money.
            </p>
          </div>
        </Card>
      )}

      {/* Actions */}
      <div className="flex justify-between gap-3">
        <Button onClick={skipPantry} variant="outline" size="lg">
          Skip Pantry
        </Button>
        <Button
          onClick={handleContinue}
          size="lg"
          className="bg-gradient-to-r from-emerald-500 to-blue-600"
          disabled={pantryItems.length === 0}
        >
          Continue to Generate
        </Button>
      </div>
    </div>
  );
}
