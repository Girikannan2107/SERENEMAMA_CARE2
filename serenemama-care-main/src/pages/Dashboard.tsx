import React from 'react';
import { ModeSwitcher } from '@/components/dashboard/ModeSwitcher';
import { VitalsSummary } from '@/components/dashboard/VitalsSummary';
import { NutritionPreview } from '@/components/dashboard/NutritionPreview';
import { AlertsPreview } from '@/components/dashboard/AlertsPreview';
import { RiskIndicator } from '@/components/ui/risk-indicator';
import { useCare } from '@/contexts/CareContext';
import {
  useSimulatedMaternalVitals,
  useSimulatedFetalVitals,
  useSimulatedPostpartumIndicators,
  useRiskAnalysis,
  useAlerts,
} from '@/hooks/useSimulatedData';
import { Sparkles } from 'lucide-react';

export default function Dashboard() {
  const { mode } = useCare();
  const { currentVitals: maternalVitals } = useSimulatedMaternalVitals();
  const { currentVitals: fetalVitals } = useSimulatedFetalVitals();
  const { currentIndicators: postpartumIndicators } = useSimulatedPostpartumIndicators();
  
  const risk = useRiskAnalysis(maternalVitals, fetalVitals, postpartumIndicators, mode);
  const alerts = useAlerts(risk, mode);

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
          <Sparkles className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl lg:text-3xl font-serif font-semibold text-foreground">
            Care Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            AI-orchestrated monitoring • Real-time insights
          </p>
        </div>
      </div>

      {/* Mode Switcher & Risk */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ModeSwitcher />
        <RiskIndicator 
          level={risk.level} 
          confidence={risk.confidence} 
          factors={risk.factors} 
        />
      </div>

      {/* Vitals Summary */}
      <VitalsSummary
        maternalVitals={maternalVitals}
        fetalVitals={fetalVitals}
        postpartumIndicators={postpartumIndicators}
      />

      {/* Nutrition & Alerts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <NutritionPreview />
        <AlertsPreview alerts={alerts} />
      </div>

      {/* AI Agent Status */}
      <div className="glass-card p-6">
        <h3 className="font-medium text-foreground mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          AI Agents Status
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: 'Pregnancy Orchestrator', status: 'Active', color: 'bg-success' },
            { name: 'Maternal Health Agent', status: 'Monitoring', color: 'bg-success' },
            { name: mode === 'pregnancy' ? 'Fetal Health Agent' : 'Postpartum Recovery Agent', status: 'Analyzing', color: 'bg-info' },
            { name: 'Risk & Correlation Agent', status: 'Processing', color: 'bg-warning' },
            { name: 'Recommendation Agent', status: 'Ready', color: 'bg-success' },
            { name: 'Alert Agent', status: 'Watching', color: 'bg-info' },
          ].map((agent, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 p-3 rounded-xl bg-muted/50"
            >
              <span className={`w-2 h-2 rounded-full ${agent.color} animate-pulse`} />
              <div>
                <p className="text-sm font-medium text-foreground">{agent.name}</p>
                <p className="text-xs text-muted-foreground">{agent.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
