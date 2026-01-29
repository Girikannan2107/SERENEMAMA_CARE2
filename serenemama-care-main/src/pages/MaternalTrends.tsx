import React from 'react';
import { VitalChart } from '@/components/charts/VitalChart';
import { useSimulatedMaternalVitals } from '@/hooks/useSimulatedData';
import { Activity, TrendingUp } from 'lucide-react';

export default function MaternalTrends() {
  const { vitals } = useSimulatedMaternalVitals();

  const chartData = {
    heartRate: vitals.map(v => ({ timestamp: v.timestamp, value: v.heartRate })),
    hrv: vitals.map(v => ({ timestamp: v.timestamp, value: v.hrv })),
    sleepScore: vitals.map(v => ({ timestamp: v.timestamp, value: v.sleepScore })),
    steps: vitals.map(v => ({ timestamp: v.timestamp, value: v.steps })),
    glucose: vitals.map(v => ({ timestamp: v.timestamp, value: v.glucose })),
    weight: vitals.map(v => ({ timestamp: v.timestamp, value: v.weight })),
    bpSystolic: vitals.map(v => ({ timestamp: v.timestamp, value: v.bpSystolic })),
  };

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Activity className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl lg:text-3xl font-serif font-semibold text-foreground">
            Maternal Trends
          </h1>
          <p className="text-sm text-muted-foreground">
            Longitudinal health monitoring with AI-powered trend analysis
          </p>
        </div>
      </div>

      {/* Trend Analysis Card */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-5 h-5 text-success" />
          <h3 className="font-medium text-foreground">AI Trend Analysis</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Our Maternal Health Analysis Agent continuously monitors your vitals and identifies patterns 
          that may indicate changes in your health status. This goes beyond single readings to provide 
          meaningful insights about your overall wellness trajectory.
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-3 rounded-xl bg-success/10">
            <p className="text-xs text-muted-foreground">Heart Rate Trend</p>
            <p className="text-sm font-medium text-success">Stable</p>
          </div>
          <div className="p-3 rounded-xl bg-info/10">
            <p className="text-xs text-muted-foreground">Sleep Quality</p>
            <p className="text-sm font-medium text-info">Improving</p>
          </div>
          <div className="p-3 rounded-xl bg-warning/10">
            <p className="text-xs text-muted-foreground">Activity Level</p>
            <p className="text-sm font-medium text-warning">Slightly Low</p>
          </div>
          <div className="p-3 rounded-xl bg-success/10">
            <p className="text-xs text-muted-foreground">Glucose Control</p>
            <p className="text-sm font-medium text-success">Within Range</p>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        <VitalChart
          data={chartData.heartRate}
          title="Heart Rate"
          unit="bpm"
          color="hsl(var(--chart-1))"
          normalRange={{ min: 60, max: 100 }}
        />
        <VitalChart
          data={chartData.hrv}
          title="Heart Rate Variability"
          unit="ms"
          color="hsl(var(--chart-2))"
          normalRange={{ min: 30, max: 70 }}
        />
        <VitalChart
          data={chartData.sleepScore}
          title="Sleep Score"
          unit="/100"
          color="hsl(var(--chart-5))"
          normalRange={{ min: 60, max: 100 }}
        />
        <VitalChart
          data={chartData.glucose}
          title="Blood Glucose"
          unit="mg/dL"
          color="hsl(var(--chart-4))"
          normalRange={{ min: 70, max: 140 }}
        />
        <VitalChart
          data={chartData.bpSystolic}
          title="Systolic Blood Pressure"
          unit="mmHg"
          color="hsl(var(--chart-3))"
          normalRange={{ min: 90, max: 130 }}
        />
        <VitalChart
          data={chartData.weight}
          title="Weight"
          unit="kg"
          color="hsl(var(--chart-2))"
        />
      </div>
    </div>
  );
}
