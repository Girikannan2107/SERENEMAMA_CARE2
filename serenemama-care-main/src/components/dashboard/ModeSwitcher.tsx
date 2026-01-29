import React from 'react';
import { useCare } from '@/contexts/CareContext';
import { cn } from '@/lib/utils';
import { Baby, Heart } from 'lucide-react';

export function ModeSwitcher() {
  const { mode, setMode, pregnancyWeek, postpartumWeek, dueDate, patientName } = useCare();

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-medium text-foreground">Welcome back, {patientName}</h2>
          <p className="text-sm text-muted-foreground">
            {mode === 'pregnancy' 
              ? `Week ${pregnancyWeek} of pregnancy` 
              : `Week ${postpartumWeek} postpartum`}
          </p>
        </div>
      </div>

      <div className="flex gap-2 p-1 bg-muted rounded-xl">
        <button
          onClick={() => setMode('pregnancy')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all duration-300",
            mode === 'pregnancy'
              ? "bg-card shadow-soft text-primary font-medium"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Baby className="w-5 h-5" />
          <span>Pregnancy</span>
        </button>
        <button
          onClick={() => setMode('postpartum')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all duration-300",
            mode === 'postpartum'
              ? "bg-card shadow-soft text-accent font-medium"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Heart className="w-5 h-5" />
          <span>Postpartum</span>
        </button>
      </div>

      <p className="text-xs text-muted-foreground text-center mt-3">
        {mode === 'pregnancy' 
          ? `Due date: ${dueDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`
          : 'Monitoring recovery and wellness'}
      </p>
    </div>
  );
}
