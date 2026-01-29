import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface VitalChartProps {
  data: Array<{ timestamp: Date; value: number }>;
  title: string;
  unit: string;
  color?: string;
  normalRange?: { min: number; max: number };
  className?: string;
  height?: number;
}

export function VitalChart({ 
  data, 
  title, 
  unit, 
  color = 'hsl(var(--primary))',
  normalRange,
  className,
  height = 200
}: VitalChartProps) {
  const chartData = data.map(d => ({
    time: format(d.timestamp, 'HH:mm'),
    value: d.value,
  }));

  const latestValue = data.length > 0 ? data[data.length - 1].value : 0;
  const isInRange = normalRange 
    ? latestValue >= normalRange.min && latestValue <= normalRange.max 
    : true;

  return (
    <div className={cn("glass-card p-5", className)}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-medium text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">Last 24 hours</p>
        </div>
        <div className="text-right">
          <span className={cn(
            "text-2xl font-semibold",
            isInRange ? "text-success" : "text-warning"
          )}>
            {latestValue}
          </span>
          <span className="text-sm text-muted-foreground ml-1">{unit}</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
          <defs>
            <linearGradient id={`gradient-${title}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="time" 
            tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '0.75rem',
              boxShadow: 'var(--shadow-card)',
            }}
            labelStyle={{ color: 'hsl(var(--foreground))' }}
          />
          {normalRange && (
            <>
              <ReferenceLine 
                y={normalRange.min} 
                stroke="hsl(var(--success))" 
                strokeDasharray="5 5" 
                strokeOpacity={0.5}
              />
              <ReferenceLine 
                y={normalRange.max} 
                stroke="hsl(var(--success))" 
                strokeDasharray="5 5" 
                strokeOpacity={0.5}
              />
            </>
          )}
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            fill={`url(#gradient-${title})`}
          />
        </AreaChart>
      </ResponsiveContainer>

      {normalRange && (
        <p className="text-xs text-muted-foreground mt-2 text-center">
          Normal range: {normalRange.min} - {normalRange.max} {unit}
        </p>
      )}
    </div>
  );
}
