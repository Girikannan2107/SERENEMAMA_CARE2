import React from 'react';
import { cn } from '@/lib/utils';
import { Alert } from '@/types/health';
import { Info, AlertTriangle, Heart, Baby, Brain, Utensils, Check } from 'lucide-react';
import { Button } from './button';
import { formatDistanceToNow } from 'date-fns';

interface AlertCardProps {
  alert: Alert;
  onAcknowledge?: (id: string) => void;
  compact?: boolean;
}

export function AlertCard({ alert, onAcknowledge, compact = false }: AlertCardProps) {
  const categoryIcons = {
    maternal: Heart,
    fetal: Baby,
    postpartum: Heart,
    nutrition: Utensils,
    mental: Brain,
  };

  const Icon = categoryIcons[alert.category];

  const typeStyles = {
    informational: {
      bg: 'bg-info/10',
      border: 'border-info/20',
      iconBg: 'bg-info/20',
      iconColor: 'text-info',
    },
    attention: {
      bg: 'bg-warning/10',
      border: 'border-warning/20',
      iconBg: 'bg-warning/20',
      iconColor: 'text-warning',
    },
  };

  const styles = typeStyles[alert.type];

  if (compact) {
    return (
      <div className={cn(
        "flex items-center gap-3 p-3 rounded-xl border transition-all",
        styles.bg,
        styles.border,
        alert.acknowledged && "opacity-60"
      )}>
        <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", styles.iconBg)}>
          <Icon className={cn("w-4 h-4", styles.iconColor)} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{alert.title}</p>
          <p className="text-xs text-muted-foreground">
            {formatDistanceToNow(alert.timestamp, { addSuffix: true })}
          </p>
        </div>
        {alert.type === 'attention' && !alert.acknowledged && (
          <span className="w-2 h-2 rounded-full bg-warning animate-pulse" />
        )}
      </div>
    );
  }

  return (
    <div className={cn(
      "glass-card p-5 border transition-all hover:shadow-elevated",
      styles.border,
      alert.acknowledged && "opacity-70"
    )}>
      <div className="flex items-start gap-4">
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
          styles.iconBg
        )}>
          <Icon className={cn("w-6 h-6", styles.iconColor)} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-foreground">{alert.title}</h4>
            <span className={cn(
              "text-xs px-2 py-0.5 rounded-full capitalize",
              styles.bg,
              styles.iconColor
            )}>
              {alert.type}
            </span>
          </div>
          
          <p className="text-sm text-muted-foreground mb-3">{alert.message}</p>
          
          <div className="p-3 rounded-lg bg-muted/50 mb-3">
            <p className="text-sm">
              <span className="font-medium text-foreground">Recommendation: </span>
              {alert.recommendation}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {formatDistanceToNow(alert.timestamp, { addSuffix: true })}
            </span>
            
            {onAcknowledge && !alert.acknowledged && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onAcknowledge(alert.id)}
                className="text-xs"
              >
                <Check className="w-4 h-4 mr-1" />
                Acknowledge
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
