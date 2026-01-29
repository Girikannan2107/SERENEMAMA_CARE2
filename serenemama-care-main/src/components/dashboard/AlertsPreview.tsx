import React from 'react';
import { Alert } from '@/types/health';
import { AlertCard } from '@/components/ui/alert-card';
import { Bell, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

interface AlertsPreviewProps {
  alerts: Alert[];
}

export function AlertsPreview({ alerts }: AlertsPreviewProps) {
  const recentAlerts = alerts.slice(0, 3);
  const unacknowledgedCount = alerts.filter(a => !a.acknowledged).length;

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center relative">
            <Bell className="w-5 h-5 text-warning" />
            {unacknowledgedCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground text-xs font-bold rounded-full flex items-center justify-center">
                {unacknowledgedCount}
              </span>
            )}
          </div>
          <div>
            <h3 className="font-medium text-foreground">Recent Alerts</h3>
            <p className="text-sm text-muted-foreground">{unacknowledgedCount} need attention</p>
          </div>
        </div>
        <Link to="/alerts">
          <Button variant="ghost" size="sm" className="text-primary">
            View all <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </div>

      {recentAlerts.length > 0 ? (
        <div className="space-y-2">
          {recentAlerts.map(alert => (
            <AlertCard key={alert.id} alert={alert} compact />
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-muted-foreground">
          <Bell className="w-10 h-10 mx-auto mb-2 opacity-30" />
          <p className="text-sm">No alerts at this time</p>
          <p className="text-xs">All systems are monitoring normally</p>
        </div>
      )}
    </div>
  );
}
