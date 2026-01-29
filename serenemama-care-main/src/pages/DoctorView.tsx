import React from 'react';
import { useCare } from '@/contexts/CareContext';
import { 
  useSimulatedMaternalVitals, 
  useSimulatedFetalVitals, 
  useSimulatedPostpartumIndicators,
  useRiskAnalysis,
  useAlerts 
} from '@/hooks/useSimulatedData';
import { RiskIndicator } from '@/components/ui/risk-indicator';
import { VitalChart } from '@/components/charts/VitalChart';
import { 
  Stethoscope, 
  User, 
  Calendar, 
  FileText, 
  AlertTriangle,
  Activity,
  TrendingUp,
  Clock,
  Download,
  Printer
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

export default function DoctorView() {
  const { mode, patientName, pregnancyWeek, postpartumWeek, dueDate, deliveryDate } = useCare();
  const { vitals: maternalVitals, currentVitals } = useSimulatedMaternalVitals();
  const { currentVitals: fetalVitals } = useSimulatedFetalVitals();
  const { currentIndicators: postpartumIndicators } = useSimulatedPostpartumIndicators();
  
  const risk = useRiskAnalysis(currentVitals, fetalVitals, postpartumIndicators, mode);
  const alerts = useAlerts(risk, mode);

  const heartRateData = maternalVitals.map(v => ({ timestamp: v.timestamp, value: v.heartRate }));
  const bpData = maternalVitals.map(v => ({ timestamp: v.timestamp, value: v.bpSystolic }));

  const attentionAlerts = alerts.filter(a => a.type === 'attention');

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Stethoscope className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl lg:text-3xl font-serif font-semibold text-foreground">
              Doctor View
            </h1>
            <p className="text-sm text-muted-foreground">
              Clinical dashboard for healthcare providers
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline" size="sm">
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
        </div>
      </div>

      {/* Patient Summary */}
      <div className="glass-card p-6">
        <h3 className="font-medium text-foreground mb-4 flex items-center gap-2">
          <User className="w-4 h-4 text-muted-foreground" />
          Patient Summary
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-muted-foreground">Patient Name</p>
            <p className="text-lg font-medium">{patientName}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Current Status</p>
            <p className="text-lg font-medium capitalize">{mode}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">
              {mode === 'pregnancy' ? 'Gestational Age' : 'Postpartum Week'}
            </p>
            <p className="text-lg font-medium">
              {mode === 'pregnancy' ? `${pregnancyWeek} weeks` : `Week ${postpartumWeek}`}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">
              {mode === 'pregnancy' ? 'Estimated Due Date' : 'Delivery Date'}
            </p>
            <p className="text-lg font-medium">
              {mode === 'pregnancy' 
                ? format(dueDate, 'MMM d, yyyy')
                : deliveryDate ? format(deliveryDate, 'MMM d, yyyy') : '-'}
            </p>
          </div>
        </div>
      </div>

      {/* Risk Assessment & Alerts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <RiskIndicator 
          level={risk.level}
          confidence={risk.confidence}
          factors={risk.factors}
        />
        
        <div className="glass-card p-6">
          <h3 className="font-medium text-foreground mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-warning" />
            Active Alerts ({attentionAlerts.length})
          </h3>
          {attentionAlerts.length > 0 ? (
            <div className="space-y-3">
              {attentionAlerts.slice(0, 4).map((alert, index) => (
                <div 
                  key={alert.id}
                  className="p-3 rounded-lg border border-warning/20 bg-warning/5"
                >
                  <p className="text-sm font-medium">{alert.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{alert.recommendation}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-8">
              No active alerts requiring attention
            </p>
          )}
        </div>
      </div>

      {/* Current Vitals Table */}
      <div className="glass-card p-6">
        <h3 className="font-medium text-foreground mb-4 flex items-center gap-2">
          <Activity className="w-4 h-4 text-muted-foreground" />
          Current Vitals
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Parameter</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Value</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Normal Range</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {currentVitals && (
                <>
                  <VitalRow 
                    param="Heart Rate" 
                    value={`${currentVitals.heartRate} bpm`}
                    range="60-100 bpm"
                    status={currentVitals.heartRate >= 60 && currentVitals.heartRate <= 100}
                  />
                  <VitalRow 
                    param="HRV" 
                    value={`${currentVitals.hrv} ms`}
                    range=">30 ms"
                    status={currentVitals.hrv >= 30}
                  />
                  <VitalRow 
                    param="Blood Pressure" 
                    value={`${currentVitals.bpSystolic}/${currentVitals.bpDiastolic} mmHg`}
                    range="90-130/60-85 mmHg"
                    status={currentVitals.bpSystolic <= 130 && currentVitals.bpDiastolic <= 85}
                  />
                  <VitalRow 
                    param="Blood Glucose" 
                    value={`${currentVitals.glucose} mg/dL`}
                    range="70-140 mg/dL"
                    status={currentVitals.glucose >= 70 && currentVitals.glucose <= 140}
                  />
                  <VitalRow 
                    param="Sleep Score" 
                    value={`${currentVitals.sleepScore}/100`}
                    range=">60"
                    status={currentVitals.sleepScore >= 60}
                  />
                  <VitalRow 
                    param="Weight" 
                    value={`${currentVitals.weight} kg`}
                    range="Monitor trend"
                    status={true}
                  />
                </>
              )}
              {mode === 'pregnancy' && fetalVitals && (
                <>
                  <VitalRow 
                    param="Fetal Heart Rate" 
                    value={`${fetalVitals.fhr} bpm`}
                    range="110-160 bpm"
                    status={fetalVitals.fhr >= 110 && fetalVitals.fhr <= 160}
                  />
                  <VitalRow 
                    param="Fetal Movement" 
                    value={`${fetalVitals.movementCount}/hr`}
                    range=">4/hr"
                    status={fetalVitals.movementCount >= 4}
                  />
                </>
              )}
              {mode === 'postpartum' && postpartumIndicators && (
                <>
                  <VitalRow 
                    param="Recovery Score" 
                    value={`${postpartumIndicators.recoveryScore}/100`}
                    range=">60"
                    status={postpartumIndicators.recoveryScore >= 60}
                  />
                  <VitalRow 
                    param="Mood Score" 
                    value={`${postpartumIndicators.moodScore}/100`}
                    range=">60"
                    status={postpartumIndicators.moodScore >= 60}
                    highlight={postpartumIndicators.moodScore < 40}
                  />
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Trend Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <VitalChart
          data={heartRateData}
          title="Heart Rate Trend"
          unit="bpm"
          color="hsl(var(--chart-1))"
          normalRange={{ min: 60, max: 100 }}
          height={200}
        />
        <VitalChart
          data={bpData}
          title="Systolic BP Trend"
          unit="mmHg"
          color="hsl(var(--chart-3))"
          normalRange={{ min: 90, max: 130 }}
          height={200}
        />
      </div>

      {/* AI Insights Summary */}
      <div className="glass-card p-6">
        <h3 className="font-medium text-foreground mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-muted-foreground" />
          AI Agent Insights Summary
        </h3>
        <div className="grid lg:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-muted/50">
            <p className="text-sm font-medium mb-2">Maternal Health Agent</p>
            <p className="text-sm text-muted-foreground">
              Continuous vital sign monitoring active. Trend analysis shows stable patterns 
              over the past 7 days with minor fluctuations in HRV during high-stress periods.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-muted/50">
            <p className="text-sm font-medium mb-2">Risk & Correlation Agent</p>
            <p className="text-sm text-muted-foreground">
              Multi-parameter analysis complete. {risk.factors.length > 0 
                ? `${risk.factors.length} factor(s) identified for review.`
                : 'No significant risk patterns detected at this time.'}
            </p>
          </div>
          {mode === 'pregnancy' && (
            <div className="p-4 rounded-xl bg-muted/50">
              <p className="text-sm font-medium mb-2">Fetal Health Agent</p>
              <p className="text-sm text-muted-foreground">
                FHR patterns within normal range. Fetal-maternal stress correlation 
                being actively monitored. Movement patterns consistent with gestational age.
              </p>
            </div>
          )}
          {mode === 'postpartum' && (
            <div className="p-4 rounded-xl bg-muted/50">
              <p className="text-sm font-medium mb-2">Postpartum Recovery Agent</p>
              <p className="text-sm text-muted-foreground">
                Physical recovery progressing normally. Mental health screening indicates 
                {postpartumIndicators && postpartumIndicators.moodScore < 60 
                  ? ' monitoring recommended for mood patterns.'
                  : ' stable emotional well-being.'}
              </p>
            </div>
          )}
          <div className="p-4 rounded-xl bg-muted/50">
            <p className="text-sm font-medium mb-2">Recommendation Agent</p>
            <p className="text-sm text-muted-foreground">
              Personalized nutrition and lifestyle recommendations are being generated 
              based on current health status and {mode} stage requirements.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="p-4 rounded-xl border border-border bg-muted/30">
        <div className="flex items-start gap-3">
          <FileText className="w-5 h-5 text-muted-foreground mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-medium text-foreground">Clinical Decision Support Disclaimer</p>
            <p className="text-xs text-muted-foreground mt-1">
              This system provides AI-assisted insights for clinical decision support only. 
              All recommendations should be reviewed and validated by qualified healthcare 
              professionals. This is not a diagnostic tool and should not replace professional 
              medical judgment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function VitalRow({ 
  param, 
  value, 
  range, 
  status,
  highlight = false
}: { 
  param: string; 
  value: string; 
  range: string; 
  status: boolean;
  highlight?: boolean;
}) {
  return (
    <tr className={cn(
      "border-b border-border last:border-0",
      highlight && "bg-warning/10"
    )}>
      <td className="py-3 px-4 font-medium">{param}</td>
      <td className="py-3 px-4">{value}</td>
      <td className="py-3 px-4 text-muted-foreground">{range}</td>
      <td className="py-3 px-4">
        <span className={cn(
          "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium",
          status 
            ? "bg-success/10 text-success"
            : "bg-warning/10 text-warning"
        )}>
          {status ? 'Normal' : 'Review'}
        </span>
      </td>
    </tr>
  );
}
