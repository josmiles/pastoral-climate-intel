'use client';

import { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
  Thermometer, Droplets, Wind, Eye,
  AlertTriangle, TrendingUp, TrendingDown, Minus,
  Cloud, Leaf, MapPin, RefreshCw
} from 'lucide-react';

// Mock data — replace with SWR hooks fetching /api/v1/climate/*
const RAINFALL_DATA = [
  { month: 'Jun', actual: 12, forecast: 14, avg: 18 },
  { month: 'Jul', actual: 8, forecast: 10, avg: 15 },
  { month: 'Aug', actual: 5, forecast: 6, avg: 12 },
  { month: 'Sep', actual: 22, forecast: 20, avg: 25 },
  { month: 'Oct', actual: 45, forecast: 40, avg: 38 },
  { month: 'Nov', actual: 38, forecast: 35, avg: 42 },
  { month: 'Dec', actual: null, forecast: 28, avg: 30 },
  { month: 'Jan', actual: null, forecast: 15, avg: 20 },
];

const TEMPERATURE_DATA = [
  { day: 'Mon', min: 18, max: 32, mean: 26 },
  { day: 'Tue', min: 19, max: 34, mean: 27 },
  { day: 'Wed', min: 17, max: 31, mean: 25 },
  { day: 'Thu', min: 20, max: 36, mean: 29 },
  { day: 'Fri', min: 21, max: 35, mean: 28 },
  { day: 'Sat', min: 19, max: 33, mean: 27 },
  { day: 'Sun', min: 18, max: 30, mean: 25 },
];

const NDVI_DATA = [
  { week: 'W1 Oct', marsabit: 0.28, turkana: 0.19, samburu: 0.34 },
  { week: 'W2 Oct', marsabit: 0.31, turkana: 0.21, samburu: 0.36 },
  { week: 'W3 Oct', marsabit: 0.35, turkana: 0.24, samburu: 0.40 },
  { week: 'W4 Oct', marsabit: 0.29, turkana: 0.22, samburu: 0.38 },
  { week: 'W1 Nov', marsabit: 0.32, turkana: 0.25, samburu: 0.42 },
  { week: 'W2 Nov', marsabit: 0.38, turkana: 0.28, samburu: 0.45 },
];

const DROUGHT_REGIONS = [
  { name: 'Marsabit', severity: 'WARNING', ndvi: 0.28, trend: 'up' },
  { name: 'Turkana Central', severity: 'EMERGENCY', ndvi: 0.18, trend: 'down' },
  { name: 'Samburu North', severity: 'WATCH', ndvi: 0.38, trend: 'up' },
  { name: 'Wajir', severity: 'WARNING', ndvi: 0.22, trend: 'stable' },
  { name: 'Mandera', severity: 'EMERGENCY', ndvi: 0.16, trend: 'down' },
  { name: 'Isiolo', severity: 'WATCH', ndvi: 0.42, trend: 'up' },
  { name: 'Garissa', severity: 'NONE', ndvi: 0.51, trend: 'up' },
];

const SEVERITY_CONFIG = {
  NONE:        { label: 'Normal', color: 'bg-green-500', text: 'text-green-400', border: 'border-green-500/30' },
  WATCH:       { label: 'Watch', color: 'bg-yellow-400', text: 'text-yellow-400', border: 'border-yellow-400/30' },
  WARNING:     { label: 'Warning', color: 'bg-orange-500', text: 'text-orange-400', border: 'border-orange-500/30' },
  EMERGENCY:   { label: 'Emergency', color: 'bg-red-500', text: 'text-red-400', border: 'border-red-500/30' },
  EXCEPTIONAL: { label: 'Exceptional', color: 'bg-purple-700', text: 'text-purple-400', border: 'border-purple-700/30' },
};

function StatCard({
  icon: Icon, label, value, unit, change, changeType, color
}: {
  icon: any; label: string; value: string | number; unit?: string;
  change?: string; changeType?: 'up' | 'down' | 'neutral'; color?: string;
}) {
  return (
    <div className="stat-card animate-slide-up">
      <div className="flex items-start justify-between">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${color || 'bg-muted'}`}>
          <Icon className="h-5 w-5 text-foreground" />
        </div>
        {change && (
          <div className={`flex items-center gap-1 text-xs ${
            changeType === 'up' ? 'text-green-400' :
            changeType === 'down' ? 'text-red-400' : 'text-muted-foreground'
          }`}>
            {changeType === 'up' ? <TrendingUp className="h-3 w-3" /> :
             changeType === 'down' ? <TrendingDown className="h-3 w-3" /> :
             <Minus className="h-3 w-3" />}
            {change}
          </div>
        )}
      </div>
      <div className="mt-4">
        <div className="text-2xl font-bold font-mono text-foreground">
          {value}<span className="text-base font-normal text-muted-foreground ml-1">{unit}</span>
        </div>
        <div className="mt-1 text-sm text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="stat-card">
      <div className="skeleton h-10 w-10 rounded-xl" />
      <div className="mt-4 space-y-2">
        <div className="skeleton h-7 w-24" />
        <div className="skeleton h-4 w-32" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [loading] = useState(false);
  const lastUpdated = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="p-6 lg:p-8 space-y-8 max-w-[1600px]">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Climate Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Northern Kenya — 7 Counties · Last updated {lastUpdated}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-orange-500/30 bg-orange-500/10 px-3 py-2">
            <AlertTriangle className="h-4 w-4 text-orange-400" />
            <span className="text-sm font-medium text-orange-300">3 Active Alerts</span>
          </div>
          <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {loading ? (
          Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)
        ) : (
          <>
            <StatCard
              icon={Thermometer}
              label="Avg Max Temperature"
              value={34.2}
              unit="°C"
              change="+1.8°C vs avg"
              changeType="down"
              color="bg-red-500/15"
            />
            <StatCard
              icon={Droplets}
              label="7-Day Rainfall"
              value={8.4}
              unit="mm"
              change="-40% vs avg"
              changeType="down"
              color="bg-sky-500/15"
            />
            <StatCard
              icon={Leaf}
              label="Avg NDVI Index"
              value={0.29}
              change="+0.04 vs last wk"
              changeType="up"
              color="bg-forest-500/15"
            />
            <StatCard
              icon={AlertTriangle}
              label="Drought Alerts Active"
              value={5}
              unit="regions"
              change="2 Emergency"
              changeType="down"
              color="bg-orange-500/15"
            />
          </>
        )}
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Rainfall Chart */}
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-foreground">Rainfall — Northern Kenya</h2>
              <p className="text-xs text-muted-foreground">Actual vs forecast vs 10-year average (mm)</p>
            </div>
            <Cloud className="h-4 w-4 text-muted-foreground" />
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={RAINFALL_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip
                contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }}
              />
              <Legend iconSize={10} wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="actual" name="Actual" fill="#16a34a" radius={[3, 3, 0, 0]} />
              <Bar dataKey="forecast" name="Forecast" fill="#0ea5e9" opacity={0.7} radius={[3, 3, 0, 0]} />
              <Bar dataKey="avg" name="10yr Avg" fill="#6b7280" opacity={0.4} radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Drought Status by Region */}
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-4">
            <h2 className="font-semibold text-foreground">Drought Status</h2>
            <p className="text-xs text-muted-foreground">Current by county</p>
          </div>
          <div className="space-y-2">
            {DROUGHT_REGIONS.map((r) => {
              const cfg = SEVERITY_CONFIG[r.severity as keyof typeof SEVERITY_CONFIG];
              return (
                <div key={r.name} className={`flex items-center justify-between rounded-lg border ${cfg.border} bg-card/50 px-3 py-2`}>
                  <div className="flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${cfg.color}`} />
                    <span className="text-sm text-foreground">{r.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-medium ${cfg.text}`}>{cfg.label}</span>
                    <span className="font-mono text-xs text-muted-foreground">{r.ndvi.toFixed(2)}</span>
                    {r.trend === 'up' ? <TrendingUp className="h-3 w-3 text-green-400" /> :
                     r.trend === 'down' ? <TrendingDown className="h-3 w-3 text-red-400" /> :
                     <Minus className="h-3 w-3 text-muted-foreground" />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Temperature Chart */}
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-foreground">Temperature This Week</h2>
              <p className="text-xs text-muted-foreground">Min / Mean / Max (°C)</p>
            </div>
            <Thermometer className="h-4 w-4 text-muted-foreground" />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={TEMPERATURE_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="max" name="Max °C" stroke="#ef4444" fill="url(#tempGrad)" strokeWidth={2} />
              <Line type="monotone" dataKey="mean" name="Mean °C" stroke="#f97316" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="min" name="Min °C" stroke="#0ea5e9" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* NDVI Chart */}
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-foreground">Vegetation Index (NDVI)</h2>
              <p className="text-xs text-muted-foreground">Top 3 counties — weekly satellite data</p>
            </div>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={NDVI_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="week" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis domain={[0, 0.6]} tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="marsabit" name="Marsabit" stroke="#16a34a" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="turkana" name="Turkana" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="samburu" name="Samburu" stroke="#0ea5e9" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Advisories */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-foreground">Active Livestock Advisories</h2>
          <span className="rounded-full bg-orange-500/15 px-2.5 py-0.5 text-xs font-medium text-orange-400">3 urgent</span>
        </div>
        <div className="space-y-3">
          {[
            { region: 'Turkana Central', category: 'Migration', priority: 4, headline: 'Move herds north — Lokichar basin drying rapidly', validUntil: '5 days' },
            { region: 'Marsabit', category: 'Water', priority: 3, headline: 'Bubisa borehole reduced to 60% capacity. Seek alternative sources.', validUntil: '3 days' },
            { region: 'Mandera', category: 'Disease', priority: 3, headline: 'FMD risk elevated. Avoid cattle movement across Mandera–Wajir border.', validUntil: '7 days' },
          ].map((a) => (
            <div key={a.headline} className="flex items-start justify-between gap-4 rounded-lg border border-border bg-muted/30 p-4">
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 h-2 w-2 flex-shrink-0 rounded-full ${a.priority >= 4 ? 'bg-red-500' : 'bg-orange-500'}`} />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">{a.region}</span>
                    <span className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground">{a.category}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{a.headline}</p>
                </div>
              </div>
              <div className="flex-shrink-0 text-xs text-muted-foreground">Valid {a.validUntil}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
