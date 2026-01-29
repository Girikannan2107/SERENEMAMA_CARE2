import React from 'react';
import { VitalChart } from '@/components/charts/VitalChart';
import { StatCard } from '@/components/ui/stat-card';
import { useSimulatedFetalVitals, useSimulatedMaternalVitals } from '@/hooks/useSimulatedData';
import { Baby, Heart, Activity, Zap, Clock, Brain } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function FetalMonitoring() {
  const { vitals: fetalVitals, currentVitals } = useSimulatedFetalVitals();
  const { currentVitals: maternalVitals } = useSimulatedMaternalVitals();

  const fhrData = fetalVitals.map(v => ({ timestamp: v.timestamp, value: v.fhr }));
  const variabilityData = fetalVitals.map(v => ({ timestamp: v.timestamp, value: v.fhrVariability }));
  const movementData = fetalVitals.map(v => ({ timestamp: v.timestamp, value: v.movementCount }));

  const getMovementColor = (intensity: string) => {
    switch (intensity) {
      case 'high': return 'bg-success';
      case 'moderate': return 'bg-info';
      case 'low': return 'bg-muted';
      default: return 'bg-muted';
    }
  };

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
          <Baby className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h1 className="text-2xl lg:text-3xl font-serif font-semibold text-foreground">
            Fetal Monitoring
          </h1>
          <p className="text-sm text-muted-foreground">
            Real-time fetal health tracking with maternal correlation analysis
          </p>
        </div>
      </div>

      {/* Current Status */}
      {currentVitals && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Fetal Heart Rate"
            value={currentVitals.fhr}
            unit="bpm"
            icon={Heart}
            status={currentVitals.fhr >= 110 && currentVitals.fhr <= 160 ? 'normal' : 'warning'}
            animate
          />
          <StatCard
            title="FHR Variability"
            value={currentVitals.fhrVariability}
            unit="bpm"
            icon={Activity}
            status={currentVitals.fhrVariability >= 5 ? 'normal' : 'warning'}
            animate
          />
          <StatCard
            title="Movement Count"
            value={currentVitals.movementCount}
            unit="kicks/hr"
            icon={Zap}
            status={currentVitals.movementCount >= 4 ? 'normal' : 'warning'}
            animate
          />
          <StatCard
            title="Movement Intensity"
            value={currentVitals.movementIntensity}
            icon={Activity}
            status="normal"
            animate
          />
        </div>
      )}

      {/* Correlation Insight */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-primary" />
          <h3 className="font-medium text-foreground">Maternal-Fetal Correlation Analysis</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Our Fetal Health Agent correlates fetal responses with maternal parameters including 
          stress levels, sleep quality, and nutritional intake to provide comprehensive insights.
        </p>
        {maternalVitals && currentVitals && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">Maternal HRV Impact</p>
              <p className="text-sm font-medium">
                {maternalVitals.hrv > 50 
                  ? 'Low stress detected - positive fetal environment'
                  : 'Elevated stress may affect fetal activity'}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">Sleep Correlation</p>
              <p className="text-sm font-medium">
                {maternalVitals.sleepScore > 70 
                  ? 'Good maternal rest supporting fetal development'
                  : 'Improved sleep may enhance fetal well-being'}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">Activity Response</p>
              <p className="text-sm font-medium">
                {currentVitals.movementIntensity === 'high'
                  ? 'Active fetal movement - healthy response'
                  : 'Normal movement pattern detected'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Movement Visualization */}
      <div className="glass-card p-6">
        <h3 className="font-medium text-foreground mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground" />
          24-Hour Movement Pattern
        </h3>
        <div className="flex gap-1 flex-wrap">
          {fetalVitals.slice(-24).map((v, i) => (
            <div
              key={i}
              className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center text-xs",
                getMovementColor(v.movementIntensity),
                v.movementIntensity === 'high' && "text-success-foreground"
              )}
              title={`${v.movementCount} movements - ${v.movementIntensity}`}
            >
              {v.movementCount}
            </div>
          ))}
        </div>
        <div className="flex gap-4 mt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-success" /> High
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-info" /> Moderate
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-muted" /> Low
          </span>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <VitalChart
          data={fhrData}
          title="Fetal Heart Rate"
          unit="bpm"
          color="hsl(var(--accent))"
          normalRange={{ min: 110, max: 160 }}
          height={250}
        />
        <VitalChart
          data={variabilityData}
          title="FHR Variability"
          unit="bpm"
          color="hsl(var(--chart-2))"
          normalRange={{ min: 5, max: 25 }}
          height={250}
        />
      </div>

      <VitalChart
        data={movementData}
        title="Fetal Movement Count"
        unit="movements"
        color="hsl(var(--chart-3))"
        height={200}
      />
    </div>
  );
}
