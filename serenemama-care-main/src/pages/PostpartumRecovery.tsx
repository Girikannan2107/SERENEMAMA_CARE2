import React from 'react';
import { VitalChart } from '@/components/charts/VitalChart';
import { StatCard } from '@/components/ui/stat-card';
import { useSimulatedPostpartumIndicators, useSimulatedMaternalVitals } from '@/hooks/useSimulatedData';
import { Heart, Brain, Moon, Sparkles, Baby, Calendar, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

export default function PostpartumRecovery() {
  const { indicators, currentIndicators } = useSimulatedPostpartumIndicators();
  const { currentVitals: maternalVitals } = useSimulatedMaternalVitals();

  const recoveryData = indicators.map(i => ({ timestamp: i.timestamp, value: i.recoveryScore }));
  const moodData = indicators.map(i => ({ timestamp: i.timestamp, value: i.moodScore }));
  const fatigueData = indicators.map(i => ({ timestamp: i.timestamp, value: i.fatigueIndex }));

  const getMentalHealthRisk = (moodScore: number, fatigueIndex: number) => {
    const combinedScore = (moodScore + (100 - fatigueIndex)) / 2;
    if (combinedScore < 40) return { level: 'high', message: 'Mental health screening recommended' };
    if (combinedScore < 60) return { level: 'moderate', message: 'Monitor mood patterns closely' };
    return { level: 'low', message: 'Healthy mental wellness indicators' };
  };

  const mentalHealth = currentIndicators 
    ? getMentalHealthRisk(currentIndicators.moodScore, currentIndicators.fatigueIndex)
    : { level: 'low', message: '' };

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
          <Heart className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h1 className="text-2xl lg:text-3xl font-serif font-semibold text-foreground">
            Postpartum Recovery
          </h1>
          <p className="text-sm text-muted-foreground">
            Comprehensive recovery monitoring with mental health screening
          </p>
        </div>
      </div>

      {/* Current Status */}
      {currentIndicators && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Recovery Score"
            value={currentIndicators.recoveryScore}
            unit="/100"
            icon={Sparkles}
            status={currentIndicators.recoveryScore >= 60 ? 'normal' : 'warning'}
            animate
          />
          <StatCard
            title="Mood Score"
            value={currentIndicators.moodScore}
            unit="/100"
            icon={Brain}
            status={currentIndicators.moodScore >= 60 ? 'normal' : currentIndicators.moodScore >= 40 ? 'warning' : 'critical'}
            animate
          />
          <StatCard
            title="Fatigue Index"
            value={currentIndicators.fatigueIndex}
            unit="/100"
            icon={Moon}
            status={currentIndicators.fatigueIndex <= 50 ? 'normal' : 'warning'}
            animate
          />
          <StatCard
            title="Lactation"
            value={currentIndicators.lactationStatus}
            icon={Baby}
            status="normal"
            animate
          />
        </div>
      )}

      {/* Mental Health Screening */}
      <div className={cn(
        "glass-card p-6 border",
        mentalHealth.level === 'high' && "border-destructive/30 bg-destructive/5",
        mentalHealth.level === 'moderate' && "border-warning/30 bg-warning/5",
        mentalHealth.level === 'low' && "border-success/30"
      )}>
        <div className="flex items-center gap-3 mb-4">
          <div className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center",
            mentalHealth.level === 'high' && "bg-destructive/20",
            mentalHealth.level === 'moderate' && "bg-warning/20",
            mentalHealth.level === 'low' && "bg-success/20"
          )}>
            <Brain className={cn(
              "w-6 h-6",
              mentalHealth.level === 'high' && "text-destructive",
              mentalHealth.level === 'moderate' && "text-warning",
              mentalHealth.level === 'low' && "text-success"
            )} />
          </div>
          <div>
            <h3 className="font-medium text-foreground">Mental Health Screening</h3>
            <p className={cn(
              "text-sm",
              mentalHealth.level === 'high' && "text-destructive",
              mentalHealth.level === 'moderate' && "text-warning",
              mentalHealth.level === 'low' && "text-success"
            )}>
              {mentalHealth.message}
            </p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Our Postpartum Recovery Agent uses a combination of physiological data (HRV, sleep patterns, activity) 
          and self-reported indicators to screen for postpartum depression and anxiety risk.
        </p>
        {currentIndicators && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Mood Stability</span>
                <span className="font-medium">{currentIndicators.moodScore}%</span>
              </div>
              <Progress value={currentIndicators.moodScore} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Energy Level</span>
                <span className="font-medium">{100 - currentIndicators.fatigueIndex}%</span>
              </div>
              <Progress value={100 - currentIndicators.fatigueIndex} className="h-2" />
            </div>
          </div>
        )}
        {mentalHealth.level !== 'low' && (
          <div className="mt-4 p-3 rounded-lg bg-muted/50 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
            <p className="text-sm text-muted-foreground">
              {mentalHealth.level === 'high' 
                ? 'We recommend speaking with your healthcare provider about how you\'re feeling. Support is available.'
                : 'Continue monitoring your well-being. Consider journaling or speaking with loved ones about your feelings.'}
            </p>
          </div>
        )}
      </div>

      {/* Menstrual Cycle Tracker */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-accent" />
          <h3 className="font-medium text-foreground">Menstrual Cycle Return</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Tracking hormonal recovery and cycle return. This can be irregular during the postpartum period, 
          especially while breastfeeding.
        </p>
        <div className="p-4 rounded-xl bg-muted/50 text-center">
          {currentIndicators?.cycleDay ? (
            <div>
              <p className="text-2xl font-semibold text-foreground">Day {currentIndicators.cycleDay}</p>
              <p className="text-sm text-muted-foreground">of current cycle</p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Cycle has not yet returned - this is normal during breastfeeding
            </p>
          )}
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <VitalChart
          data={recoveryData}
          title="Recovery Score Trend"
          unit="/100"
          color="hsl(var(--accent))"
          height={250}
        />
        <VitalChart
          data={moodData}
          title="Mood Score"
          unit="/100"
          color="hsl(var(--chart-5))"
          normalRange={{ min: 60, max: 100 }}
          height={250}
        />
      </div>

      <VitalChart
        data={fatigueData}
        title="Fatigue Index"
        unit="/100"
        color="hsl(var(--chart-4))"
        height={200}
      />

      {/* Nutritional Restoration */}
      <div className="glass-card p-6">
        <h3 className="font-medium text-foreground mb-4">Nutritional Restoration Needs</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Based on your recovery status and lactation, here are priority nutrients to focus on:
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { nutrient: 'Iron', priority: 'High', reason: 'Blood loss recovery' },
            { nutrient: 'Vitamin B12', priority: 'Medium', reason: 'Energy restoration' },
            { nutrient: 'Calcium', priority: 'High', reason: 'Bone health + lactation' },
            { nutrient: 'Omega-3', priority: 'Medium', reason: 'Mood support' },
          ].map((item, index) => (
            <div key={index} className="p-4 rounded-xl bg-muted/50">
              <p className="font-medium text-foreground">{item.nutrient}</p>
              <p className={cn(
                "text-xs font-medium",
                item.priority === 'High' ? "text-warning" : "text-info"
              )}>
                {item.priority} Priority
              </p>
              <p className="text-xs text-muted-foreground mt-1">{item.reason}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
