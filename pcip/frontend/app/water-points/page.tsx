'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import { Droplets, MapPin, Search, Filter, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const WATER_POINTS = [
  { id: '1', name: 'Bubisa Borehole', type: 'BOREHOLE', region: 'Marsabit', county: 'Marsabit', lat: 3.78, lng: 37.97, availability: 'ADEQUATE', distanceKm: 12, capacity: 50000, depth: 120, managedBy: 'Marsabit County Water Dept.', lastInspected: '2024-11-10', notes: 'Solar-powered pump. Operational 6am-6pm.' },
  { id: '2', name: 'Lodwar Borehole 1', type: 'BOREHOLE', region: 'Turkana Central', county: 'Turkana', lat: 3.12, lng: 35.60, availability: 'CRITICAL', distanceKm: 28, capacity: 30000, depth: 180, managedBy: 'UNHCR', lastInspected: '2024-11-08', notes: 'Serving Kakuma area. Pump needs maintenance.' },
  { id: '3', name: 'Turkwel River', type: 'RIVER', region: 'Turkana Central', county: 'Turkana', lat: 3.30, lng: 35.45, availability: 'ADEQUATE', distanceKm: 45, managedBy: 'Community', lastInspected: '2024-11-12', notes: 'Flow reduced but adequate. Good for livestock.' },
  { id: '4', name: "Archer's Post Borehole", type: 'BOREHOLE', region: 'Samburu North', county: 'Samburu', lat: 0.65, lng: 37.67, availability: 'ABUNDANT', distanceKm: 8, capacity: 80000, depth: 90, managedBy: 'ILRI', lastInspected: '2024-11-14', notes: 'Fully operational. Good water quality.' },
  { id: '5', name: 'Sabaret Seasonal Pond', type: 'SEASONAL_POND', region: 'Marsabit', county: 'Marsabit', lat: 2.50, lng: 37.82, availability: 'SCARCE', distanceKm: 35, managedBy: 'Community', lastInspected: '2024-10-28', notes: 'Drying rapidly. Estimated 3 weeks remaining.' },
  { id: '6', name: 'Wajir Borehole Complex', type: 'BOREHOLE', region: 'Wajir', county: 'Wajir', lat: 1.75, lng: 40.06, availability: 'ADEQUATE', distanceKm: 52, capacity: 60000, depth: 200, managedBy: 'Wajir County Govt.', lastInspected: '2024-11-06', notes: '3 pump system. Reliable supply.' },
  { id: '7', name: 'Tana River (Garissa)', type: 'RIVER', region: 'Garissa', county: 'Garissa', lat: -0.47, lng: 39.64, availability: 'ABUNDANT', distanceKm: 18, managedBy: 'Community', lastInspected: '2024-11-15', notes: 'Good water levels after October rains.' },
  { id: '8', name: 'Mandera Borehole', type: 'BOREHOLE', region: 'Mandera', county: 'Mandera', lat: 3.94, lng: 41.87, availability: 'CRITICAL', distanceKm: 62, capacity: 25000, depth: 140, managedBy: 'Mandera County', lastInspected: '2024-11-01', notes: 'High demand. Rationing in effect 2hrs/day.' },
];

const AVAILABILITY_CONFIG = {
  ABUNDANT: { label: 'Abundant', color: 'text-green-400', bg: 'bg-green-500/15 border-green-500/30', dot: 'bg-green-500', icon: CheckCircle },
  ADEQUATE: { label: 'Adequate', color: 'text-sky-400', bg: 'bg-sky-500/15 border-sky-500/30', dot: 'bg-sky-500', icon: CheckCircle },
  SCARCE:   { label: 'Scarce', color: 'text-yellow-400', bg: 'bg-yellow-500/15 border-yellow-500/30', dot: 'bg-yellow-500', icon: Clock },
  CRITICAL: { label: 'Critical', color: 'text-orange-400', bg: 'bg-orange-500/15 border-orange-500/30', dot: 'bg-orange-500', icon: AlertTriangle },
  DRY:      { label: 'Dry', color: 'text-red-400', bg: 'bg-red-500/15 border-red-500/30', dot: 'bg-red-500', icon: AlertTriangle },
};

const TYPE_LABELS: Record<string, string> = {
  BOREHOLE: 'Borehole',
  RIVER: 'River',
  SEASONAL_POND: 'Seasonal Pond',
  SHALLOW_WELL: 'Shallow Well',
  RAINWATER_HARVEST: 'Rainwater Harvest',
};

export default function WaterPointsPage() {
  const [search, setSearch] = useState('');
  const [filterAvailability, setFilterAvailability] = useState<string>('');
  const [filterType, setFilterType] = useState<string>('');
  const [selected, setSelected] = useState<typeof WATER_POINTS[0] | null>(null);

  const filtered = WATER_POINTS.filter((w) => {
    const matchSearch = w.name.toLowerCase().includes(search.toLowerCase()) ||
                        w.county.toLowerCase().includes(search.toLowerCase());
    const matchAvail = !filterAvailability || w.availability === filterAvailability;
    const matchType = !filterType || w.type === filterType;
    return matchSearch && matchAvail && matchType;
  });

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 overflow-y-auto p-6 lg:p-8">
        <div className="max-w-6xl space-y-6">
          {/* Header */}
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">Water Point Locator</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {WATER_POINTS.length} water points monitored across Northern Kenya
            </p>
          </div>

          {/* Summary stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Total Points', value: WATER_POINTS.length, color: 'text-foreground' },
              { label: 'Abundant/Adequate', value: WATER_POINTS.filter(w => ['ABUNDANT','ADEQUATE'].includes(w.availability)).length, color: 'text-green-400' },
              { label: 'Scarce', value: WATER_POINTS.filter(w => w.availability === 'SCARCE').length, color: 'text-yellow-400' },
              { label: 'Critical/Dry', value: WATER_POINTS.filter(w => ['CRITICAL','DRY'].includes(w.availability)).length, color: 'text-red-400' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-border bg-card p-4 text-center">
                <div className={`font-display text-2xl font-bold ${s.color}`}>{s.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or county..."
                className="w-full rounded-lg border border-border bg-card pl-9 pr-3 py-2.5 text-sm text-foreground placeholder-muted-foreground focus:border-forest-500 focus:outline-none focus:ring-1 focus:ring-forest-500"
              />
            </div>
            <select
              value={filterAvailability}
              onChange={(e) => setFilterAvailability(e.target.value)}
              className="rounded-lg border border-border bg-card px-3 py-2.5 text-sm text-foreground focus:border-forest-500 focus:outline-none"
            >
              <option value="">All Status</option>
              {Object.entries(AVAILABILITY_CONFIG).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="rounded-lg border border-border bg-card px-3 py-2.5 text-sm text-foreground focus:border-forest-500 focus:outline-none"
            >
              <option value="">All Types</option>
              {Object.entries(TYPE_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>

          {/* Water Points List */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((wp) => {
              const cfg = AVAILABILITY_CONFIG[wp.availability as keyof typeof AVAILABILITY_CONFIG];
              const StatusIcon = cfg.icon;
              const isSelected = selected?.id === wp.id;
              return (
                <button
                  key={wp.id}
                  onClick={() => setSelected(isSelected ? null : wp)}
                  className={`rounded-xl border text-left p-5 transition-all hover:shadow-md ${
                    isSelected ? 'border-forest-500/50 bg-forest-500/8 shadow-md' : 'border-border bg-card hover:border-border/80'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <Droplets className="h-4 w-4 text-sky-400 flex-shrink-0" />
                        <span className="font-medium text-foreground text-sm">{wp.name}</span>
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {TYPE_LABELS[wp.type]} · {wp.county} County
                      </div>
                    </div>
                    <div className={`flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${cfg.bg} ${cfg.color}`}>
                      <div className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                      {cfg.label}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {wp.distanceKm}km
                    </span>
                    {wp.capacity && (
                      <span>{(wp.capacity / 1000).toFixed(0)}K L capacity</span>
                    )}
                  </div>

                  {isSelected && (
                    <div className="mt-4 border-t border-border pt-4 space-y-2 animate-fade-in">
                      {wp.notes && (
                        <p className="text-xs text-muted-foreground leading-relaxed">{wp.notes}</p>
                      )}
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {wp.depth && <div><span className="text-muted-foreground">Depth:</span> <span className="text-foreground">{wp.depth}m</span></div>}
                        <div><span className="text-muted-foreground">Managed by:</span> <span className="text-foreground">{wp.managedBy}</span></div>
                        <div><span className="text-muted-foreground">Inspected:</span> <span className="text-foreground">{wp.lastInspected}</span></div>
                        <div><span className="text-muted-foreground">Coords:</span> <span className="font-mono text-foreground">{wp.lat.toFixed(3)}, {wp.lng.toFixed(3)}</span></div>
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Droplets className="h-8 w-8 mx-auto mb-2 opacity-30" />
              <p>No water points found matching your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
