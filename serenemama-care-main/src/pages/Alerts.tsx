import React, { useState } from 'react';
import { AlertCard } from '@/components/ui/alert-card';
import { 
  useSimulatedMaternalVitals, 
  useSimulatedFetalVitals, 
  useSimulatedPostpartumIndicators,
  useRiskAnalysis,
  useAlerts 
} from '@/hooks/useSimulatedData';
import { useCare } from '@/contexts/CareContext';
import { Bell, Filter, CheckCircle, AlertTriangle, Info, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export default function Alerts() {
  const { mode } = useCare();
  const { currentVitals: maternalVitals } = useSimulatedMaternalVitals();
  const { currentVitals: fetalVitals } = useSimulatedFetalVitals();
  const { currentIndicators: postpartumIndicators } = useSimulatedPostpartumIndicators();
  
  const risk = useRiskAnalysis(maternalVitals, fetalVitals, postpartumIndicators, mode);
  const alerts = useAlerts(risk, mode);

  const [filter, setFilter] = useState<'all' | 'attention' | 'informational'>('all');
  const [acknowledgedIds, setAcknowledgedIds] = useState<Set<string>>(new Set());

  const handleAcknowledge = (id: string) => {
    setAcknowledgedIds(prev => new Set(prev).add(id));
  };

  const filteredAlerts = alerts
    .map(a => ({ ...a, acknowledged: acknowledgedIds.has(a.id) }))
    .filter(a => {
      if (filter === 'all') return true;
      return a.type === filter;
    });

  const attentionCount = alerts.filter(a => a.type === 'attention' && !acknowledgedIds.has(a.id)).length;
  const infoCount = alerts.filter(a => a.type === 'informational').length;

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center relative">
          <Bell className="w-5 h-5 text-warning" />
          {attentionCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground text-xs font-bold rounded-full flex items-center justify-center">
              {attentionCount}
            </span>
          )}
        </div>
        <div>
          <h1 className="text-2xl lg:text-3xl font-serif font-semibold text-foreground">
            Alerts & Insights
          </h1>
          <p className="text-sm text-muted-foreground">
            AI-generated alerts with explainable recommendations
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-semibold">{attentionCount}</p>
              <p className="text-xs text-muted-foreground">Needs Attention</p>
            </div>
          </div>
        </div>
        <div className="glass-card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-info/10 flex items-center justify-center">
              <Info className="w-5 h-5 text-info" />
            </div>
            <div>
              <p className="text-2xl font-semibold">{infoCount}</p>
              <p className="text-xs text-muted-foreground">Informational</p>
            </div>
          </div>
        </div>
        <div className="glass-card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-semibold">{acknowledgedIds.size}</p>
              <p className="text-xs text-muted-foreground">Acknowledged</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Explanation */}
      <div className="glass-card p-6 border border-primary/20">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-primary" />
          <h3 className="font-medium text-foreground">How Alerts Work</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Our Risk & Correlation Agent analyzes multiple parameters simultaneously to identify 
          potential concerns. Each alert includes an explanation of why it was generated and 
          a doctor-supervised recommendation. Alerts are categorized as:
        </p>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
            <p className="text-sm font-medium text-warning">Needs Attention</p>
            <p className="text-xs text-muted-foreground mt-1">
              Patterns that may benefit from healthcare provider review
            </p>
          </div>
          <div className="p-3 rounded-lg bg-info/10 border border-info/20">
            <p className="text-sm font-medium text-info">Informational</p>
            <p className="text-xs text-muted-foreground mt-1">
              General wellness observations and lifestyle suggestions
            </p>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-muted-foreground" />
        <div className="flex gap-2">
          {(['all', 'attention', 'informational'] as const).map((f) => (
            <Button
              key={f}
              variant={filter === f ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(f)}
              className="capitalize"
            >
              {f}
            </Button>
          ))}
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map(alert => (
            <AlertCard 
              key={alert.id} 
              alert={alert}
              onAcknowledge={handleAcknowledge}
            />
          ))
        ) : (
          <div className="glass-card p-12 text-center">
            <CheckCircle className="w-16 h-16 mx-auto mb-4 text-success opacity-50" />
            <h3 className="text-lg font-medium text-foreground mb-2">All Clear!</h3>
            <p className="text-sm text-muted-foreground">
              {filter === 'all' 
                ? 'No alerts at this time. Your health parameters are being monitored.'
                : `No ${filter} alerts to display.`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
