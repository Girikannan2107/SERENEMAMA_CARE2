import { useState, useEffect, useCallback } from 'react';
import { 
  MaternalVitals, 
  FetalVitals, 
  PostpartumIndicators, 
  CareMode,
  Alert,
  RiskLevel 
} from '@/types/health';

// Generate realistic variation
const vary = (base: number, variance: number) => 
  base + (Math.random() - 0.5) * 2 * variance;

// Simulate circadian rhythm effect
const getTimeOfDayFactor = () => {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 12) return 1.1; // Morning activity
  if (hour >= 12 && hour < 18) return 1.0; // Afternoon
  if (hour >= 18 && hour < 22) return 0.95; // Evening wind down
  return 0.85; // Night rest
};

export function useSimulatedMaternalVitals() {
  const [vitals, setVitals] = useState<MaternalVitals[]>([]);
  const [currentVitals, setCurrentVitals] = useState<MaternalVitals | null>(null);

  const generateVitals = useCallback((): MaternalVitals => {
    const timeFactor = getTimeOfDayFactor();
    return {
      timestamp: new Date(),
      heartRate: Math.round(vary(80, 15) * timeFactor),
      hrv: Math.round(vary(55, 20)),
      sleepScore: Math.round(vary(75, 15)),
      steps: Math.round(vary(5000, 2000) * timeFactor),
      glucose: Math.round(vary(110, 25)),
      weight: parseFloat((vary(68, 0.5)).toFixed(1)),
      bpSystolic: Math.round(vary(115, 10)),
      bpDiastolic: Math.round(vary(75, 8)),
      anemiaIndicator: Math.round(vary(12, 2)),
    };
  }, []);

  useEffect(() => {
    // Initialize with historical data
    const history: MaternalVitals[] = [];
    for (let i = 30; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      history.push({ ...generateVitals(), timestamp: date });
    }
    setVitals(history);
    setCurrentVitals(history[history.length - 1]);

    // Update every 3 seconds
    const interval = setInterval(() => {
      const newVitals = generateVitals();
      setCurrentVitals(newVitals);
      setVitals(prev => [...prev.slice(-100), newVitals]);
    }, 3000);

    return () => clearInterval(interval);
  }, [generateVitals]);

  return { vitals, currentVitals };
}

export function useSimulatedFetalVitals() {
  const [vitals, setVitals] = useState<FetalVitals[]>([]);
  const [currentVitals, setCurrentVitals] = useState<FetalVitals | null>(null);

  const generateVitals = useCallback((): FetalVitals => {
    const movementRoll = Math.random();
    return {
      timestamp: new Date(),
      fhr: Math.round(vary(140, 20)),
      fhrVariability: Math.round(vary(10, 4)),
      movementCount: Math.round(vary(15, 8)),
      movementIntensity: movementRoll > 0.7 ? 'high' : movementRoll > 0.3 ? 'moderate' : 'low',
    };
  }, []);

  useEffect(() => {
    const history: FetalVitals[] = [];
    for (let i = 24; i >= 0; i--) {
      const date = new Date();
      date.setHours(date.getHours() - i);
      history.push({ ...generateVitals(), timestamp: date });
    }
    setVitals(history);
    setCurrentVitals(history[history.length - 1]);

    const interval = setInterval(() => {
      const newVitals = generateVitals();
      setCurrentVitals(newVitals);
      setVitals(prev => [...prev.slice(-100), newVitals]);
    }, 4000);

    return () => clearInterval(interval);
  }, [generateVitals]);

  return { vitals, currentVitals };
}

export function useSimulatedPostpartumIndicators() {
  const [indicators, setIndicators] = useState<PostpartumIndicators[]>([]);
  const [currentIndicators, setCurrentIndicators] = useState<PostpartumIndicators | null>(null);

  const generateIndicators = useCallback((): PostpartumIndicators => {
    return {
      timestamp: new Date(),
      fatigueIndex: Math.round(vary(45, 20)),
      moodScore: Math.round(vary(70, 15)),
      cycleDay: Math.random() > 0.7 ? Math.round(vary(14, 10)) : null,
      recoveryScore: Math.round(vary(65, 15)),
      lactationStatus: 'active',
    };
  }, []);

  useEffect(() => {
    const history: PostpartumIndicators[] = [];
    for (let i = 30; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      history.push({ ...generateIndicators(), timestamp: date });
    }
    setIndicators(history);
    setCurrentIndicators(history[history.length - 1]);

    const interval = setInterval(() => {
      const newIndicators = generateIndicators();
      setCurrentIndicators(newIndicators);
      setIndicators(prev => [...prev.slice(-100), newIndicators]);
    }, 5000);

    return () => clearInterval(interval);
  }, [generateIndicators]);

  return { indicators, currentIndicators };
}

export function useRiskAnalysis(
  maternalVitals: MaternalVitals | null,
  fetalVitals: FetalVitals | null,
  postpartumIndicators: PostpartumIndicators | null,
  mode: CareMode
): RiskLevel {
  const [risk, setRisk] = useState<RiskLevel>({
    level: 'low',
    confidence: 0.85,
    factors: [],
  });

  useEffect(() => {
    if (!maternalVitals) return;

    const factors: string[] = [];
    let riskScore = 0;

    // Maternal risk factors
    if (maternalVitals.heartRate > 100) {
      factors.push('Elevated heart rate');
      riskScore += 1;
    }
    if (maternalVitals.hrv < 30) {
      factors.push('Low HRV indicating stress');
      riskScore += 1;
    }
    if (maternalVitals.bpSystolic > 130) {
      factors.push('Elevated blood pressure');
      riskScore += 2;
    }
    if (maternalVitals.glucose > 140) {
      factors.push('High glucose levels');
      riskScore += 1;
    }
    if (maternalVitals.sleepScore < 50) {
      factors.push('Poor sleep quality');
      riskScore += 1;
    }

    // Mode-specific factors
    if (mode === 'pregnancy' && fetalVitals) {
      if (fetalVitals.fhr < 110 || fetalVitals.fhr > 160) {
        factors.push('Abnormal fetal heart rate');
        riskScore += 2;
      }
      if (fetalVitals.movementCount < 5) {
        factors.push('Reduced fetal movement');
        riskScore += 2;
      }
    }

    if (mode === 'postpartum' && postpartumIndicators) {
      if (postpartumIndicators.moodScore < 40) {
        factors.push('Low mood score - mental health screening recommended');
        riskScore += 2;
      }
      if (postpartumIndicators.fatigueIndex > 70) {
        factors.push('High fatigue levels');
        riskScore += 1;
      }
    }

    const level: RiskLevel['level'] = 
      riskScore >= 4 ? 'high' : 
      riskScore >= 2 ? 'moderate' : 'low';

    setRisk({
      level,
      confidence: 0.75 + Math.random() * 0.2,
      factors,
    });
  }, [maternalVitals, fetalVitals, postpartumIndicators, mode]);

  return risk;
}

export function useAlerts(risk: RiskLevel, mode: CareMode): Alert[] {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    const newAlerts: Alert[] = risk.factors.map((factor, index) => ({
      id: `alert-${Date.now()}-${index}`,
      timestamp: new Date(),
      type: risk.level === 'high' ? 'attention' : 'informational',
      category: factor.toLowerCase().includes('fetal') ? 'fetal' : 
                factor.toLowerCase().includes('mood') ? 'mental' : 'maternal',
      title: factor,
      message: `Our AI agents have detected: ${factor}`,
      recommendation: getRecommendation(factor),
      acknowledged: false,
    }));

    setAlerts(prev => {
      const combined = [...newAlerts, ...prev];
      return combined.slice(0, 20); // Keep last 20 alerts
    });
  }, [risk, mode]);

  return alerts;
}

function getRecommendation(factor: string): string {
  const recommendations: Record<string, string> = {
    'Elevated heart rate': 'Consider resting for 15-20 minutes. Practice deep breathing exercises.',
    'Low HRV indicating stress': 'Try relaxation techniques. Consider a short walk or meditation.',
    'Elevated blood pressure': 'Reduce sodium intake. Rest in a comfortable position. Contact your healthcare provider if persistent.',
    'High glucose levels': 'Review recent carbohydrate intake. Consider a light walk after meals.',
    'Poor sleep quality': 'Establish a consistent sleep schedule. Limit screen time before bed.',
    'Abnormal fetal heart rate': 'Change position and rest. Monitor for changes. Contact healthcare provider if concerned.',
    'Reduced fetal movement': 'Have a snack and rest on your left side. Count movements for an hour.',
    'Low mood score - mental health screening recommended': 'Speak with your healthcare provider about how you\'re feeling. Support is available.',
    'High fatigue levels': 'Prioritize rest when possible. Accept help from family and friends.',
  };
  return recommendations[factor] || 'Consult with your healthcare provider for personalized guidance.';
}
