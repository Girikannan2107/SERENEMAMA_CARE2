import React from 'react';
import { useCare } from '@/contexts/CareContext';
import { Clock, Heart, AlertTriangle, Lightbulb, Star, Calendar, TrendingUp, Baby } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format, subDays, subHours } from 'date-fns';

interface TimelineEvent {
  id: string;
  timestamp: Date;
  type: string;
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  bg: string;
}

const generateTimelineEvents = (mode: 'pregnancy' | 'postpartum'): TimelineEvent[] => {
  const now = new Date();
  
  if (mode === 'pregnancy') {
    return [
      {
        id: '1',
        timestamp: now,
        type: 'vital',
        icon: Heart,
        title: 'Vitals Check Complete',
        description: 'All maternal vitals within normal range. HR: 78 bpm, BP: 118/76 mmHg',
        color: 'text-success',
        bg: 'bg-success/10',
      },
      {
        id: '2',
        timestamp: subHours(now, 2),
        type: 'recommendation',
        icon: Lightbulb,
        title: 'Hydration Reminder',
        description: 'Consider increasing water intake. Current: 1.5L, Goal: 2.5L',
        color: 'text-info',
        bg: 'bg-info/10',
      },
      {
        id: '3',
        timestamp: subHours(now, 6),
        type: 'vital',
        icon: Baby,
        title: 'Fetal Movement Recorded',
        description: '18 movements detected in the last hour. Activity level: High',
        color: 'text-accent',
        bg: 'bg-accent/10',
      },
      {
        id: '4',
        timestamp: subDays(now, 1),
        type: 'risk',
        icon: AlertTriangle,
        title: 'Elevated Stress Detected',
        description: 'HRV dropped to 28ms. Deep breathing exercises recommended.',
        color: 'text-warning',
        bg: 'bg-warning/10',
      },
      {
        id: '5',
        timestamp: subDays(now, 1),
        type: 'recommendation',
        icon: Lightbulb,
        title: 'Sleep Optimization',
        description: 'Sleep score: 62. Try reducing screen time 1 hour before bed.',
        color: 'text-info',
        bg: 'bg-info/10',
      },
      {
        id: '6',
        timestamp: subDays(now, 2),
        type: 'appointment',
        icon: Calendar,
        title: 'Prenatal Checkup Completed',
        description: 'Week 28 checkup. All tests normal. Next visit in 2 weeks.',
        color: 'text-primary',
        bg: 'bg-primary/10',
      },
      {
        id: '7',
        timestamp: subDays(now, 3),
        type: 'milestone',
        icon: Star,
        title: 'Third Trimester Begins',
        description: 'Congratulations! You\'ve entered the third trimester at week 28.',
        color: 'text-primary',
        bg: 'bg-primary/10',
      },
      {
        id: '8',
        timestamp: subDays(now, 5),
        type: 'vital',
        icon: TrendingUp,
        title: 'Glucose Trend Analysis',
        description: 'Weekly average: 108 mg/dL. Excellent glucose control maintained.',
        color: 'text-success',
        bg: 'bg-success/10',
      },
    ];
  }

  return [
    {
      id: '1',
      timestamp: now,
      type: 'vital',
      icon: Heart,
      title: 'Recovery Check Complete',
      description: 'Recovery score: 72/100. Good progress noted.',
      color: 'text-success',
      bg: 'bg-success/10',
    },
    {
      id: '2',
      timestamp: subHours(now, 3),
      type: 'recommendation',
      icon: Lightbulb,
      title: 'Rest Recommendation',
      description: 'Fatigue index elevated. Consider a 20-minute rest when baby sleeps.',
      color: 'text-info',
      bg: 'bg-info/10',
    },
    {
      id: '3',
      timestamp: subDays(now, 1),
      type: 'risk',
      icon: AlertTriangle,
      title: 'Mood Score Decreased',
      description: 'Mood score dropped to 55. Self-care and support recommended.',
      color: 'text-warning',
      bg: 'bg-warning/10',
    },
    {
      id: '4',
      timestamp: subDays(now, 2),
      type: 'milestone',
      icon: Star,
      title: 'Week 4 Postpartum',
      description: 'Uterus recovery progressing well. Physical healing on track.',
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      id: '5',
      timestamp: subDays(now, 3),
      type: 'vital',
      icon: TrendingUp,
      title: 'Iron Levels Improving',
      description: 'Hemoglobin increased to 11.8 g/dL from 10.5 g/dL post-delivery.',
      color: 'text-success',
      bg: 'bg-success/10',
    },
    {
      id: '6',
      timestamp: subDays(now, 5),
      type: 'appointment',
      icon: Calendar,
      title: 'Postpartum Checkup',
      description: '2-week postpartum visit completed. All healing normally.',
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      id: '7',
      timestamp: subDays(now, 7),
      type: 'milestone',
      icon: Star,
      title: 'Delivery Recorded',
      description: 'Baby delivered at 39 weeks, 2 days. Healthy baby girl, 3.2kg.',
      color: 'text-accent',
      bg: 'bg-accent/10',
    },
  ];
};

export default function Timeline() {
  const { mode } = useCare();
  const events = generateTimelineEvents(mode);

  const groupEventsByDate = (eventsList: TimelineEvent[]) => {
    const groups: { [key: string]: TimelineEvent[] } = {};
    eventsList.forEach(event => {
      const dateKey = format(event.timestamp, 'yyyy-MM-dd');
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(event);
    });
    return groups;
  };

  const groupedEvents = groupEventsByDate(events);
  const sortedDates = Object.keys(groupedEvents).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  const getDateLabel = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = subDays(today, 1);
    
    if (format(date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')) {
      return 'Today';
    }
    if (format(date, 'yyyy-MM-dd') === format(yesterday, 'yyyy-MM-dd')) {
      return 'Yesterday';
    }
    return format(date, 'EEEE, MMMM d');
  };

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Clock className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl lg:text-3xl font-serif font-semibold text-foreground">
            Maternal Timeline
          </h1>
          <p className="text-sm text-muted-foreground">
            Complete record of your {mode} journey
          </p>
        </div>
      </div>

      {/* Timeline Legend */}
      <div className="glass-card p-4">
        <div className="flex flex-wrap gap-4 text-sm">
          <span className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-success" /> Vitals
          </span>
          <span className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-warning" /> Risk Detected
          </span>
          <span className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-info" /> Recommendation
          </span>
          <span className="flex items-center gap-2">
            <Star className="w-4 h-4 text-primary" /> Milestone
          </span>
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" /> Appointment
          </span>
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-8">
        {sortedDates.map((dateStr) => (
          <div key={dateStr}>
            <h3 className="text-sm font-medium text-muted-foreground mb-4 sticky top-0 bg-background/80 backdrop-blur-sm py-2">
              {getDateLabel(dateStr)}
            </h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-border" />
              
              <div className="space-y-4">
                {groupedEvents[dateStr].map((event, index) => {
                  const Icon = event.icon;
                  return (
                    <div key={event.id} className="relative flex gap-4">
                      {/* Icon */}
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 z-10",
                        event.bg
                      )}>
                        <Icon className={cn("w-5 h-5", event.color)} />
                      </div>
                      
                      {/* Content */}
                      <div className="glass-card p-4 flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium text-foreground">{event.title}</h4>
                          <span className="text-xs text-muted-foreground">
                            {format(event.timestamp, 'h:mm a')}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{event.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
