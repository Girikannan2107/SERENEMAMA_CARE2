import React from 'react';
import { StatCard } from '@/components/ui/stat-card';
import { MaternalVitals, FetalVitals, PostpartumIndicators } from '@/types/health';
import { useCare } from '@/contexts/CareContext';
import { 
  Heart, 
  Activity, 
  Moon, 
  Footprints, 
  Droplet, 
  Scale,
  Gauge,
  Baby,
  Brain,
  Sparkles
} from 'lucide-react';

interface VitalsSummaryProps {
  maternalVitals: MaternalVitals | null;
  fetalVitals: FetalVitals | null;
  postpartumIndicators: PostpartumIndicators | null;
}

export function VitalsSummary({ 
  maternalVitals, 
  fetalVitals, 
  postpartumIndicators 
}: VitalsSummaryProps) {
  const { mode } = useCare();

  if (!maternalVitals) return null;

  const getHeartRateStatus = (hr: number) => {
    if (hr < 60 || hr > 100) return 'warning';
    return 'normal';
  };

  const getGlucoseStatus = (glucose: number) => {
    if (glucose > 140 || glucose < 70) return 'warning';
    return 'normal';
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-foreground">Current Vitals</h3>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Heart Rate"
          value={maternalVitals.heartRate}
          unit="bpm"
          icon={Heart}
          status={getHeartRateStatus(maternalVitals.heartRate)}
          trend="stable"
          trendValue="Normal"
          animate
        />
        <StatCard
          title="HRV"
          value={maternalVitals.hrv}
          unit="ms"
          icon={Activity}
          status={maternalVitals.hrv < 30 ? 'warning' : 'normal'}
          animate
        />
        <StatCard
          title="Sleep Score"
          value={maternalVitals.sleepScore}
          unit="/100"
          icon={Moon}
          status={maternalVitals.sleepScore < 50 ? 'warning' : 'normal'}
          animate
        />
        <StatCard
          title="Activity"
          value={(maternalVitals.steps / 1000).toFixed(1)}
          unit="k steps"
          icon={Footprints}
          status="normal"
          animate
        />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Glucose"
          value={maternalVitals.glucose}
          unit="mg/dL"
          icon={Droplet}
          status={getGlucoseStatus(maternalVitals.glucose)}
          animate
        />
        <StatCard
          title="Weight"
          value={maternalVitals.weight}
          unit="kg"
          icon={Scale}
          status="normal"
          animate
        />
        <StatCard
          title="Blood Pressure"
          value={`${maternalVitals.bpSystolic}/${maternalVitals.bpDiastolic}`}
          unit="mmHg"
          icon={Gauge}
          status={maternalVitals.bpSystolic > 130 ? 'warning' : 'normal'}
          animate
        />
        {mode === 'pregnancy' && fetalVitals && (
          <StatCard
            title="Fetal HR"
            value={fetalVitals.fhr}
            unit="bpm"
            icon={Baby}
            status={fetalVitals.fhr < 110 || fetalVitals.fhr > 160 ? 'warning' : 'normal'}
            animate
          />
        )}
        {mode === 'postpartum' && postpartumIndicators && (
          <StatCard
            title="Recovery Score"
            value={postpartumIndicators.recoveryScore}
            unit="/100"
            icon={Sparkles}
            status={postpartumIndicators.recoveryScore < 50 ? 'warning' : 'normal'}
            animate
          />
        )}
      </div>

      {mode === 'postpartum' && postpartumIndicators && (
        <div className="grid grid-cols-2 gap-4">
          <StatCard
            title="Mood Score"
            value={postpartumIndicators.moodScore}
            unit="/100"
            icon={Brain}
            status={postpartumIndicators.moodScore < 40 ? 'critical' : postpartumIndicators.moodScore < 60 ? 'warning' : 'normal'}
            animate
          />
          <StatCard
            title="Fatigue Index"
            value={postpartumIndicators.fatigueIndex}
            unit="/100"
            icon={Moon}
            status={postpartumIndicators.fatigueIndex > 70 ? 'warning' : 'normal'}
            animate
          />
        </div>
      )}
    </div>
  );
}
