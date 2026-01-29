import React from 'react';
import { cn } from '@/lib/utils';
import { Shield, AlertTriangle, AlertCircle } from 'lucide-react';

interface RiskIndicatorProps {
  level: 'low' | 'moderate' | 'high';
  confidence: number;
  factors: string[];
  className?: string;
}

export function RiskIndicator({ level, confidence, factors, className }: RiskIndicatorProps) {
  const config = {
    low: {
      icon: Shield,
      label: 'Low Risk',
      color: 'text-success',
      bg: 'bg-success/10',
      border: 'border-success/20',
      ring: 'ring-success/30',
    },
    moderate: {
      icon: AlertTriangle,
      label: 'Moderate Risk',
      color: 'text-warning',
      bg: 'bg-warning/10',
      border: 'border-warning/20',
      ring: 'ring-warning/30',
    },
    high: {
      icon: AlertCircle,
      label: 'Needs Attention',
      color: 'text-destructive',
      bg: 'bg-destructive/10',
      border: 'border-destructive/20',
      ring: 'ring-destructive/30',
    },
  };

  const { icon: Icon, label, color, bg, border, ring } = config[level];

  return (
    <div className={cn(
      "glass-card p-6 border",
      border,
      level === 'high' && "animate-pulse-ring",
      className
    )}>
      <div className="flex items-center gap-4 mb-4">
        <div className={cn(
          "w-14 h-14 rounded-2xl flex items-center justify-center",
          bg
        )}>
          <Icon className={cn("w-7 h-7", color)} />
        </div>
        <div>
          <h3 className={cn("text-lg font-semibold", color)}>{label}</h3>
          <p className="text-sm text-muted-foreground">
            {(confidence * 100).toFixed(0)}% confidence
          </p>
        </div>
      </div>

      {factors.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-foreground">Contributing Factors:</p>
          <ul className="space-y-1">
            {factors.map((factor, index) => (
              <li 
                key={index}
                className="text-sm text-muted-foreground flex items-center gap-2"
              >
                <span className={cn("w-1.5 h-1.5 rounded-full", bg.replace('/10', ''))} />
                {factor}
              </li>
            ))}
          </ul>
        </div>
      )}

      {factors.length === 0 && (
        <p className="text-sm text-muted-foreground">
          All parameters are within healthy ranges. Continue your current care routine.
        </p>
      )}
    </div>
  );
}
