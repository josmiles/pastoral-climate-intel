'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import {
  LayoutDashboard, Map, Droplets, MessageSquare,
  AlertTriangle, Settings, Leaf, Sun, Moon, ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', description: 'Climate overview' },
  { href: '/map', icon: Map, label: 'Grazing Map', description: 'Vegetation & drought zones' },
  { href: '/water-points', icon: Droplets, label: 'Water Points', description: 'Boreholes & rivers' },
  { href: '/livestock', icon: Leaf, label: 'Livestock Advisory', description: 'Grazing recommendations' },
  { href: '/sms-alerts', icon: MessageSquare, label: 'SMS Alerts', description: 'Register & manage alerts' },
  { href: '/admin', icon: Settings, label: 'Admin Panel', description: 'Platform management', admin: true },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-border bg-card">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-border px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest-600 shadow-lg shadow-forest-900/30">
          <Leaf className="h-5 w-5 text-white" />
        </div>
        <div>
          <div className="font-display text-sm font-bold text-foreground">PCIP</div>
          <div className="text-[10px] text-muted-foreground">Climate Intelligence</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <div className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
          Platform
        </div>
        <div className="space-y-1">
          {NAV_ITEMS.filter((n) => !n.admin).map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all',
                  isActive
                    ? 'bg-forest-600/15 text-forest-400 font-medium'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                <item.icon className={cn('h-4 w-4 flex-shrink-0', isActive && 'text-forest-400')} />
                <div className="flex-1 min-w-0">
                  <div className="truncate">{item.label}</div>
                </div>
                {isActive && <ChevronRight className="h-3 w-3 text-forest-400" />}
              </Link>
            );
          })}
        </div>

        <div className="mt-6 mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
          Management
        </div>
        {NAV_ITEMS.filter((n) => n.admin).map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all',
                isActive
                  ? 'bg-forest-600/15 text-forest-400 font-medium'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              <item.icon className="h-4 w-4 flex-shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Alert banner */}
      <div className="mx-3 mb-3 rounded-lg border border-orange-500/30 bg-orange-500/10 p-3">
        <div className="flex items-start gap-2">
          <AlertTriangle className="h-3.5 w-3.5 mt-0.5 flex-shrink-0 text-orange-400" />
          <div>
            <div className="text-xs font-medium text-orange-300">3 Active Alerts</div>
            <div className="text-[10px] text-orange-400/70 mt-0.5">Drought warning in Marsabit</div>
          </div>
        </div>
      </div>

      {/* Theme toggle + footer */}
      <div className="border-t border-border p-3">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </div>
    </aside>
  );
}
