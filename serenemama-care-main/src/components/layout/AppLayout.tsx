import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { 
  Home, 
  Activity, 
  Baby, 
  Heart, 
  Utensils, 
  Bell, 
  Clock, 
  Stethoscope,
  Menu,
  X
} from 'lucide-react';
import { useCare } from '@/contexts/CareContext';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const navigationItems = [
  { path: '/', icon: Home, label: 'Dashboard' },
  { path: '/maternal-trends', icon: Activity, label: 'Maternal Trends' },
  { path: '/fetal-monitoring', icon: Baby, label: 'Fetal Monitoring', pregnancyOnly: true },
  { path: '/postpartum', icon: Heart, label: 'Postpartum Recovery', postpartumOnly: true },
  { path: '/nutrition', icon: Utensils, label: 'Nutrition' },
  { path: '/alerts', icon: Bell, label: 'Alerts & Insights' },
  { path: '/timeline', icon: Clock, label: 'Timeline' },
  { path: '/doctor', icon: Stethoscope, label: 'Doctor View' },
];

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const location = useLocation();
  const { mode } = useCare();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const filteredNav = navigationItems.filter(item => {
    if (item.pregnancyOnly && mode !== 'pregnancy') return false;
    if (item.postpartumOnly && mode !== 'postpartum') return false;
    return true;
  });

  const NavContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-soft">
            <Heart className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-semibold text-sidebar-foreground">Serenova</h1>
            <p className="text-xs text-muted-foreground">AI Pregnancy Care</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {filteredNav.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                isActive 
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-soft" 
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Mode Indicator */}
      <div className="p-4 border-t border-sidebar-border">
        <div className={cn(
          "p-4 rounded-xl",
          mode === 'pregnancy' ? "bg-primary/10" : "bg-accent/10"
        )}>
          <div className="flex items-center gap-2 mb-1">
            {mode === 'pregnancy' ? (
              <Baby className="w-4 h-4 text-primary" />
            ) : (
              <Heart className="w-4 h-4 text-accent" />
            )}
            <span className="text-sm font-medium capitalize">{mode} Mode</span>
          </div>
          <p className="text-xs text-muted-foreground">
            {mode === 'pregnancy' 
              ? 'Monitoring maternal & fetal health' 
              : 'Tracking recovery & well-being'}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen gradient-bg">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-72 lg:flex-col bg-sidebar border-r border-sidebar-border">
        <NavContent />
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="flex items-center justify-between px-4 h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-serif text-lg font-semibold">Serenova</span>
          </Link>
          
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0 bg-sidebar">
              <NavContent />
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Main Content */}
      <main className="lg:pl-72">
        <div className="min-h-screen pt-16 lg:pt-0">
          {children}
        </div>
      </main>
    </div>
  );
}
