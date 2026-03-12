'use client';

import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';
import Sidebar from '@/components/layout/Sidebar';
import { Users, MessageSquare, AlertTriangle, Database, Activity, TrendingUp, RefreshCw, Download } from 'lucide-react';

const SMS_VOLUME = [
  { day: 'Mon', sent: 1240, delivered: 1198, failed: 42 },
  { day: 'Tue', sent: 890, delivered: 875, failed: 15 },
  { day: 'Wed', sent: 2340, delivered: 2280, failed: 60 },
  { day: 'Thu', sent: 1560, delivered: 1522, failed: 38 },
  { day: 'Fri', sent: 980, delivered: 966, failed: 14 },
  { day: 'Sat', sent: 430, delivered: 421, failed: 9 },
  { day: 'Sun', sent: 290, delivered: 285, failed: 5 },
];

const INGESTION_LOG = [
  { source: 'OpenWeatherMap', type: 'weather', status: 'success', records: 7, time: '06:00', duration: '1.2s' },
  { source: 'MODIS Terra', type: 'vegetation', status: 'success', records: 7, time: '02:00', duration: '8.4s' },
  { source: 'CHIRPS', type: 'rainfall', status: 'failed', records: 0, time: '02:00', duration: '—', error: 'API timeout' },
  { source: 'OpenWeatherMap', type: 'weather', status: 'success', records: 7, time: '00:00', duration: '0.9s' },
  { source: 'NDMA Kenya', type: 'drought', status: 'success', records: 7, time: 'Yesterday', duration: '2.1s' },
];

const ADMIN_STATS = [
  { icon: Users, label: 'Registered Users', value: '12,847', change: '+234 this week', color: 'bg-forest-500/15 text-forest-400' },
  { icon: MessageSquare, label: 'SMS Sent (30d)', value: '234,192', change: '98.2% delivery rate', color: 'bg-sky-500/15 text-sky-400' },
  { icon: AlertTriangle, label: 'Active Advisories', value: '5', change: '2 emergency level', color: 'bg-orange-500/15 text-orange-400' },
  { icon: Activity, label: 'API Uptime', value: '99.7%', change: 'Last 30 days', color: 'bg-purple-500/15 text-purple-400' },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'sms' | 'data' | 'users'>('overview');

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 overflow-y-auto p-6 lg:p-8">
        <div className="max-w-6xl space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">Admin Panel</h1>
              <p className="mt-1 text-sm text-muted-foreground">Platform management & analytics</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted-foreground hover:text-foreground">
                <Download className="h-3.5 w-3.5" /> Export
              </button>
              <button className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted-foreground hover:text-foreground">
                <RefreshCw className="h-3.5 w-3.5" /> Refresh
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {ADMIN_STATS.map((s) => (
              <div key={s.label} className="rounded-xl border border-border bg-card p-5">
                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${s.color.split(' ')[0]}`}>
                  <s.icon className={`h-5 w-5 ${s.color.split(' ')[1]}`} />
                </div>
                <div className="mt-3 font-display text-2xl font-bold text-foreground">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                <div className="text-[11px] text-muted-foreground/60 mt-1">{s.change}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 rounded-xl border border-border bg-card p-1 w-fit">
            {(['overview', 'sms', 'data', 'users'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-forest-600 text-white shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="grid gap-6 lg:grid-cols-2">
              {/* SMS Volume Chart */}
              <div className="rounded-xl border border-border bg-card p-5">
                <h2 className="font-semibold text-foreground mb-4">SMS Volume This Week</h2>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={SMS_VOLUME} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
                    <YAxis tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
                    <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }} />
                    <Bar dataKey="delivered" name="Delivered" fill="#16a34a" radius={[3,3,0,0]} />
                    <Bar dataKey="failed" name="Failed" fill="#ef4444" radius={[3,3,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Data Ingestion Log */}
              <div className="rounded-xl border border-border bg-card p-5">
                <h2 className="font-semibold text-foreground mb-4">Data Ingestion Log</h2>
                <div className="space-y-2">
                  {INGESTION_LOG.map((log, i) => (
                    <div key={i} className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-3 py-2.5">
                      <div className="flex items-center gap-3">
                        <div className={`h-2 w-2 rounded-full ${log.status === 'success' ? 'bg-green-500' : 'bg-red-500'}`} />
                        <div>
                          <div className="text-sm font-medium text-foreground">{log.source}</div>
                          <div className="text-xs text-muted-foreground">{log.type} · {log.records} records</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-muted-foreground">{log.time}</div>
                        <div className={`text-[11px] ${log.status === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                          {log.status === 'success' ? log.duration : log.error}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sms' && (
            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-foreground">Send Bulk SMS Alert</h2>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground">Target Region</label>
                    <select className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-forest-500 focus:outline-none">
                      <option>All Regions</option>
                      <option>Marsabit</option>
                      <option>Turkana Central</option>
                      <option>Mandera</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground">Alert Type</label>
                    <select className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-forest-500 focus:outline-none">
                      <option>Drought Warning</option>
                      <option>Rainfall Forecast</option>
                      <option>Grazing Advisory</option>
                      <option>Water Scarcity</option>
                      <option>Emergency</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <label className="text-xs font-medium text-muted-foreground">Message (max 160 chars)</label>
                    <textarea
                      rows={3}
                      placeholder="⚠️ PCIP ALERT: Enter your message here..."
                      className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder-muted-foreground focus:border-forest-500 focus:outline-none resize-none"
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Est. recipients: ~3,400 · Est. cost: ~$17.00</span>
                  <button className="rounded-lg bg-forest-600 px-4 py-2 text-sm font-medium text-white hover:bg-forest-500 transition-colors">
                    Send Alert
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'data' && (
            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-semibold text-foreground mb-4">Data Sources Configuration</h2>
              <div className="space-y-3">
                {[
                  { name: 'OpenWeatherMap API', status: 'active', interval: 'Every 6 hours', lastRun: '2 hours ago', color: 'green' },
                  { name: 'NASA MODIS NDVI', status: 'active', interval: 'Weekly', lastRun: '3 days ago', color: 'green' },
                  { name: 'CHIRPS Rainfall', status: 'error', interval: 'Daily', lastRun: '6 hours ago (failed)', color: 'red' },
                  { name: 'NDMA Drought Index', status: 'active', interval: 'Weekly', lastRun: 'Yesterday', color: 'green' },
                  { name: 'Kenya Met Dept (KMD)', status: 'inactive', interval: 'Daily', lastRun: '5 days ago', color: 'gray' },
                ].map((src) => (
                  <div key={src.name} className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`h-2.5 w-2.5 rounded-full ${
                        src.color === 'green' ? 'bg-green-500' :
                        src.color === 'red' ? 'bg-red-500' : 'bg-gray-500'
                      }`} />
                      <div>
                        <div className="text-sm font-medium text-foreground">{src.name}</div>
                        <div className="text-xs text-muted-foreground">{src.interval} · Last: {src.lastRun}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        src.status === 'active' ? 'bg-green-500/15 text-green-400' :
                        src.status === 'error' ? 'bg-red-500/15 text-red-400' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {src.status}
                      </span>
                      <button className="text-xs text-muted-foreground hover:text-foreground">Configure</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-semibold text-foreground mb-4">Registered Users</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="py-2 text-left text-xs font-medium text-muted-foreground">Phone</th>
                      <th className="py-2 text-left text-xs font-medium text-muted-foreground">Name</th>
                      <th className="py-2 text-left text-xs font-medium text-muted-foreground">Region</th>
                      <th className="py-2 text-left text-xs font-medium text-muted-foreground">Language</th>
                      <th className="py-2 text-left text-xs font-medium text-muted-foreground">SMS Opt-in</th>
                      <th className="py-2 text-left text-xs font-medium text-muted-foreground">Registered</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { phone: '+254712345678', name: 'Abdi Hassan', region: 'Marsabit', lang: 'sw', optIn: true, date: '2024-11-01' },
                      { phone: '+254723456789', name: 'Grace Amunga', region: 'Turkana Central', lang: 'en', optIn: true, date: '2024-10-28' },
                      { phone: '+254734567890', name: 'Mohammed Waqo', region: 'Wajir', lang: 'sw', optIn: true, date: '2024-11-05' },
                      { phone: '+254745678901', name: 'Lekimaren Letipo', region: 'Samburu North', lang: 'en', optIn: false, date: '2024-10-15' },
                      { phone: '+254756789012', name: 'Fatuma Ali', region: 'Mandera', lang: 'sw', optIn: true, date: '2024-11-10' },
                    ].map((u) => (
                      <tr key={u.phone} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                        <td className="py-3 font-mono text-xs text-foreground">{u.phone}</td>
                        <td className="py-3 text-foreground">{u.name}</td>
                        <td className="py-3 text-muted-foreground">{u.region}</td>
                        <td className="py-3 text-muted-foreground">{u.lang === 'sw' ? 'Swahili' : 'English'}</td>
                        <td className="py-3">
                          <span className={`rounded-full px-2 py-0.5 text-[11px] ${u.optIn ? 'bg-green-500/15 text-green-400' : 'bg-muted text-muted-foreground'}`}>
                            {u.optIn ? 'Yes' : 'No'}
                          </span>
                        </td>
                        <td className="py-3 text-xs text-muted-foreground">{u.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
