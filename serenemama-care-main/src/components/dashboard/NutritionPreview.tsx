import React from 'react';
import { useCare } from '@/contexts/CareContext';
import { cn } from '@/lib/utils';
import { Utensils, Droplet, Pill, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const meals = {
  pregnancy: [
    { type: 'Breakfast', name: 'Greek yogurt parfait with berries and granola', calories: 420, time: '8:00 AM' },
    { type: 'Lunch', name: 'Grilled salmon salad with quinoa', calories: 580, time: '12:30 PM' },
    { type: 'Snack', name: 'Apple slices with almond butter', calories: 200, time: '3:30 PM' },
    { type: 'Dinner', name: 'Lean chicken stir-fry with vegetables', calories: 520, time: '7:00 PM' },
  ],
  postpartum: [
    { type: 'Breakfast', name: 'Oatmeal with iron-rich seeds and banana', calories: 380, time: '7:30 AM' },
    { type: 'Lunch', name: 'Turkey and avocado wrap with spinach', calories: 520, time: '12:00 PM' },
    { type: 'Snack', name: 'Trail mix with dark chocolate', calories: 250, time: '3:00 PM' },
    { type: 'Dinner', name: 'Beef and vegetable soup with whole grain bread', calories: 580, time: '6:30 PM' },
  ],
};

export function NutritionPreview() {
  const { mode } = useCare();
  const todaysMeals = meals[mode];
  const totalCalories = todaysMeals.reduce((sum, meal) => sum + meal.calories, 0);

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
            <Utensils className="w-5 h-5 text-success" />
          </div>
          <div>
            <h3 className="font-medium text-foreground">Today's Nutrition Plan</h3>
            <p className="text-sm text-muted-foreground">{totalCalories} kcal planned</p>
          </div>
        </div>
        <Link to="/nutrition">
          <Button variant="ghost" size="sm" className="text-primary">
            View all <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </div>

      <div className="space-y-3">
        {todaysMeals.map((meal, index) => (
          <div 
            key={index}
            className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
              {meal.time.split(':')[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{meal.name}</p>
              <p className="text-xs text-muted-foreground">{meal.type} • {meal.calories} kcal</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-border grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2">
          <Droplet className="w-4 h-4 text-info" />
          <div>
            <p className="text-xs text-muted-foreground">Hydration Goal</p>
            <p className="text-sm font-medium">2.5L / day</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Pill className="w-4 h-4 text-accent" />
          <div>
            <p className="text-xs text-muted-foreground">Supplements</p>
            <p className="text-sm font-medium">{mode === 'pregnancy' ? 'Prenatal, DHA' : 'Iron, B12'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
