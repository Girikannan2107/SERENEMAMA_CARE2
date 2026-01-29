export type CareMode = 'pregnancy' | 'postpartum';

export interface MaternalVitals {
  timestamp: Date;
  heartRate: number;
  hrv: number;
  sleepScore: number;
  steps: number;
  glucose: number;
  weight: number;
  bpSystolic: number;
  bpDiastolic: number;
  anemiaIndicator: number;
}

export interface FetalVitals {
  timestamp: Date;
  fhr: number;
  fhrVariability: number;
  movementCount: number;
  movementIntensity: 'low' | 'moderate' | 'high';
}

export interface PostpartumIndicators {
  timestamp: Date;
  fatigueIndex: number;
  moodScore: number;
  cycleDay: number | null;
  recoveryScore: number;
  lactationStatus: 'active' | 'weaning' | 'stopped';
}

export interface RiskLevel {
  level: 'low' | 'moderate' | 'high';
  confidence: number;
  factors: string[];
}

export interface Alert {
  id: string;
  timestamp: Date;
  type: 'informational' | 'attention';
  category: 'maternal' | 'fetal' | 'postpartum' | 'nutrition' | 'mental';
  title: string;
  message: string;
  recommendation: string;
  acknowledged: boolean;
}

export interface NutritionPlan {
  date: Date;
  meals: {
    type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
    name: string;
    calories: number;
    nutrients: {
      protein: number;
      carbs: number;
      fat: number;
      iron: number;
      calcium: number;
      folate: number;
    };
  }[];
  hydrationGoal: number;
  supplements: string[];
}

export interface TimelineEvent {
  id: string;
  timestamp: Date;
  type: 'vital' | 'risk' | 'recommendation' | 'milestone' | 'appointment';
  title: string;
  description: string;
  data?: Record<string, unknown>;
}

export interface AgentInsight {
  agentName: string;
  timestamp: Date;
  insight: string;
  confidence: number;
  relatedMetrics: string[];
}
