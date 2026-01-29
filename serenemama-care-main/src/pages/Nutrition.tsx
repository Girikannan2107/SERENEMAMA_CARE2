import React from 'react';
import { useCare } from '@/contexts/CareContext';
import { Utensils, Droplet, Pill, Apple, Beef, Fish, Egg, Milk, Leaf, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

const nutritionPlans = {
  pregnancy: {
    dailyCalories: 2200,
    consumed: 1450,
    meals: [
      {
        type: 'Breakfast',
        time: '8:00 AM',
        name: 'Greek Yogurt Parfait',
        description: 'Greek yogurt with mixed berries, granola, and honey drizzle',
        calories: 420,
        nutrients: { protein: 22, carbs: 48, fat: 14, iron: 2, calcium: 280, folate: 45 },
        eaten: true,
      },
      {
        type: 'Lunch',
        time: '12:30 PM',
        name: 'Grilled Salmon Salad',
        description: 'Wild salmon with quinoa, mixed greens, avocado, and lemon dressing',
        calories: 580,
        nutrients: { protein: 38, carbs: 35, fat: 28, iron: 3, calcium: 120, folate: 120 },
        eaten: true,
      },
      {
        type: 'Snack',
        time: '3:30 PM',
        name: 'Apple with Almond Butter',
        description: 'Fresh apple slices with natural almond butter',
        calories: 200,
        nutrients: { protein: 5, carbs: 28, fat: 10, iron: 1, calcium: 60, folate: 10 },
        eaten: false,
      },
      {
        type: 'Dinner',
        time: '7:00 PM',
        name: 'Lean Chicken Stir-fry',
        description: 'Chicken breast with colorful vegetables, brown rice, and ginger sauce',
        calories: 520,
        nutrients: { protein: 42, carbs: 45, fat: 16, iron: 2.5, calcium: 80, folate: 85 },
        eaten: false,
      },
      {
        type: 'Evening Snack',
        time: '9:00 PM',
        name: 'Warm Milk with Dates',
        description: 'Warm milk with honey and medjool dates',
        calories: 180,
        nutrients: { protein: 8, carbs: 28, fat: 5, iron: 1, calcium: 300, folate: 15 },
        eaten: false,
      },
    ],
    supplements: [
      { name: 'Prenatal Multivitamin', timing: 'Morning with food', taken: true },
      { name: 'DHA Omega-3', timing: 'With lunch', taken: true },
      { name: 'Vitamin D3', timing: 'Morning', taken: false },
    ],
    hydration: { goal: 2500, consumed: 1800 },
  },
  postpartum: {
    dailyCalories: 2400,
    consumed: 1200,
    meals: [
      {
        type: 'Breakfast',
        time: '7:30 AM',
        name: 'Iron-Rich Oatmeal',
        description: 'Steel-cut oats with pumpkin seeds, banana, and dark chocolate chips',
        calories: 380,
        nutrients: { protein: 12, carbs: 62, fat: 10, iron: 5, calcium: 80, folate: 55 },
        eaten: true,
      },
      {
        type: 'Lunch',
        time: '12:00 PM',
        name: 'Turkey Avocado Wrap',
        description: 'Whole wheat wrap with turkey, avocado, spinach, and hummus',
        calories: 520,
        nutrients: { protein: 35, carbs: 42, fat: 22, iron: 4, calcium: 100, folate: 140 },
        eaten: true,
      },
      {
        type: 'Snack',
        time: '3:00 PM',
        name: 'Energy Trail Mix',
        description: 'Mixed nuts, dried fruits, and dark chocolate',
        calories: 250,
        nutrients: { protein: 8, carbs: 28, fat: 14, iron: 2, calcium: 40, folate: 25 },
        eaten: false,
      },
      {
        type: 'Dinner',
        time: '6:30 PM',
        name: 'Beef Vegetable Soup',
        description: 'Hearty beef soup with root vegetables and whole grain bread',
        calories: 580,
        nutrients: { protein: 40, carbs: 48, fat: 20, iron: 6, calcium: 90, folate: 100 },
        eaten: false,
      },
      {
        type: 'Evening Snack',
        time: '8:30 PM',
        name: 'Lactation Smoothie',
        description: 'Oat milk, banana, brewers yeast, and flaxseed',
        calories: 220,
        nutrients: { protein: 8, carbs: 35, fat: 6, iron: 2, calcium: 200, folate: 45 },
        eaten: false,
      },
    ],
    supplements: [
      { name: 'Postnatal Multivitamin', timing: 'Morning with food', taken: true },
      { name: 'Iron Supplement', timing: 'Between meals', taken: false },
      { name: 'Vitamin B12', timing: 'Morning', taken: true },
      { name: 'Calcium + Vitamin D', timing: 'Evening', taken: false },
    ],
    hydration: { goal: 3000, consumed: 2100 },
  },
};

export default function Nutrition() {
  const { mode } = useCare();
  const plan = nutritionPlans[mode];
  const calorieProgress = (plan.consumed / plan.dailyCalories) * 100;
  const hydrationProgress = (plan.hydration.consumed / plan.hydration.goal) * 100;

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
          <Utensils className="w-5 h-5 text-success" />
        </div>
        <div>
          <h1 className="text-2xl lg:text-3xl font-serif font-semibold text-foreground">
            Personalized Nutrition
          </h1>
          <p className="text-sm text-muted-foreground">
            AI-adaptive meal planning based on your current health needs
          </p>
        </div>
      </div>

      {/* Daily Overview */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Apple className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Daily Calories</p>
              <p className="text-xl font-semibold">{plan.consumed} / {plan.dailyCalories}</p>
            </div>
          </div>
          <Progress value={calorieProgress} className="h-3" />
          <p className="text-xs text-muted-foreground mt-2">
            {Math.round(calorieProgress)}% of daily goal
          </p>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-info/10 flex items-center justify-center">
              <Droplet className="w-5 h-5 text-info" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Hydration</p>
              <p className="text-xl font-semibold">{plan.hydration.consumed} / {plan.hydration.goal} ml</p>
            </div>
          </div>
          <Progress value={hydrationProgress} className="h-3" />
          <p className="text-xs text-muted-foreground mt-2">
            {Math.round(hydrationProgress)}% of daily goal
          </p>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <Pill className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Supplements</p>
              <p className="text-xl font-semibold">
                {plan.supplements.filter(s => s.taken).length} / {plan.supplements.length}
              </p>
            </div>
          </div>
          <div className="flex gap-1">
            {plan.supplements.map((s, i) => (
              <div 
                key={i}
                className={cn(
                  "flex-1 h-3 rounded-full",
                  s.taken ? "bg-success" : "bg-muted"
                )}
              />
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            {plan.supplements.filter(s => s.taken).length} supplements taken today
          </p>
        </div>
      </div>

      {/* Meal Plan */}
      <div className="glass-card p-6">
        <h3 className="font-medium text-foreground mb-4">Today's Meal Plan</h3>
        <div className="space-y-4">
          {plan.meals.map((meal, index) => (
            <div 
              key={index}
              className={cn(
                "p-4 rounded-xl border transition-all",
                meal.eaten 
                  ? "bg-success/5 border-success/20" 
                  : "bg-muted/30 border-border hover:bg-muted/50"
              )}
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                  meal.eaten ? "bg-success/20" : "bg-primary/10"
                )}>
                  <span className="text-sm font-medium">
                    {meal.time.split(':')[0]}:{meal.time.split(':')[1].substring(0, 2)}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-foreground">{meal.name}</h4>
                    <span className={cn(
                      "text-xs px-2 py-1 rounded-full",
                      meal.eaten ? "bg-success/20 text-success" : "bg-muted text-muted-foreground"
                    )}>
                      {meal.eaten ? 'Completed' : meal.type}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{meal.description}</p>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="px-2 py-1 rounded-lg bg-primary/10 text-primary">
                      {meal.calories} kcal
                    </span>
                    <span className="px-2 py-1 rounded-lg bg-muted">
                      P: {meal.nutrients.protein}g
                    </span>
                    <span className="px-2 py-1 rounded-lg bg-muted">
                      C: {meal.nutrients.carbs}g
                    </span>
                    <span className="px-2 py-1 rounded-lg bg-muted">
                      F: {meal.nutrients.fat}g
                    </span>
                    <span className="px-2 py-1 rounded-lg bg-success/10 text-success">
                      Iron: {meal.nutrients.iron}mg
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Supplements */}
      <div className="glass-card p-6">
        <h3 className="font-medium text-foreground mb-4 flex items-center gap-2">
          <Pill className="w-4 h-4 text-accent" />
          Daily Supplements
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {plan.supplements.map((supplement, index) => (
            <div 
              key={index}
              className={cn(
                "flex items-center gap-3 p-3 rounded-xl border transition-all",
                supplement.taken 
                  ? "bg-success/5 border-success/20" 
                  : "bg-muted/30 border-border"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center",
                supplement.taken ? "bg-success" : "bg-muted"
              )}>
                {supplement.taken ? (
                  <span className="text-success-foreground text-sm">✓</span>
                ) : (
                  <Pill className="w-4 h-4 text-muted-foreground" />
                )}
              </div>
              <div>
                <p className="font-medium text-sm">{supplement.name}</p>
                <p className="text-xs text-muted-foreground">{supplement.timing}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Nutrients Focus */}
      <div className="glass-card p-6">
        <h3 className="font-medium text-foreground mb-4">Key Nutrients Focus</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Based on your {mode} status, these nutrients are prioritized in your meal plan:
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {mode === 'pregnancy' ? (
            <>
              <NutrientCard icon={Leaf} name="Folate" amount="600μg" color="text-success" />
              <NutrientCard icon={Fish} name="DHA" amount="300mg" color="text-info" />
              <NutrientCard icon={Milk} name="Calcium" amount="1000mg" color="text-primary" />
              <NutrientCard icon={Beef} name="Iron" amount="27mg" color="text-warning" />
            </>
          ) : (
            <>
              <NutrientCard icon={Beef} name="Iron" amount="18mg" color="text-warning" />
              <NutrientCard icon={Milk} name="Calcium" amount="1300mg" color="text-primary" />
              <NutrientCard icon={Egg} name="Vitamin B12" amount="2.8μg" color="text-accent" />
              <NutrientCard icon={Fish} name="Omega-3" amount="1.3g" color="text-info" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function NutrientCard({ 
  icon: Icon, 
  name, 
  amount, 
  color 
}: { 
  icon: React.ElementType; 
  name: string; 
  amount: string; 
  color: string;
}) {
  return (
    <div className="p-4 rounded-xl bg-muted/50 text-center">
      <Icon className={cn("w-6 h-6 mx-auto mb-2", color)} />
      <p className="font-medium text-foreground">{name}</p>
      <p className="text-sm text-muted-foreground">{amount} / day</p>
    </div>
  );
}
