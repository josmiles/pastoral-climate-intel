'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { Layers, Filter, Info, Leaf, AlertTriangle, Droplets } from 'lucide-react';
import Sidebar from '@/components/layout/Sidebar';

// Dynamic import to avoid SSR issues with Leaflet
const GrazingMap = dynamic(() => import('@/components/maps/GrazingMap'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-muted">
      <div className="text-center">
        <div className="skeleton mx-auto h-12 w-12 rounded-full mb-3" />
        <div className="text-sm text-muted-foreground">Loading map data...</div>
      </div>
    </div>
  ),
});

const LAYER_OPTIONS = [
  { id: 'vegetation', label: 'Vegetation Index', icon: Leaf, description: 'MODIS NDVI satellite data' },
  { id: 'drought', label: 'Drought Severity', icon: AlertTriangle, description: 'Current drought conditions' },
  { id: 'water', label: 'Water Points', icon: Droplets, description: 'Boreholes & seasonal water' },
];

export default function MapPage() {
  const [activeLayer, setActiveLayer] = useState<string>('vegetation');
  const [showLegend, setShowLegend] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="relative flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <div className="flex h-14 items-center gap-4 border-b border-border bg-card px-5 z-20">
          <h1 className="font-display font-semibold text-foreground">Grazing Condition Map</h1>
          <div className="flex items-center gap-2 ml-4">
            {LAYER_OPTIONS.map((layer) => (
              <button
                key={layer.id}
                onClick={() => setActiveLayer(layer.id)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  activeLayer === layer.id
                    ? 'bg-forest-600 text-white'
                    : 'border border-border bg-background text-muted-foreground hover:text-foreground'
                }`}
              >
                <layer.icon className="h-3.5 w-3.5" />
                {layer.label}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => setShowLegend((v) => !v)}
              className="flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"
            >
              <Info className="h-3.5 w-3.5" /> Legend
            </button>
          </div>
        </div>

        {/* Map */}
        <div className="relative flex-1">
          <GrazingMap activeLayer={activeLayer} />

          {/* Legend overlay */}
          {showLegend && (
            <div className="absolute bottom-8 right-4 z-[1000] rounded-xl border border-border bg-card/95 p-4 backdrop-blur shadow-xl w-52">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-foreground">
                  {activeLayer === 'vegetation' ? 'NDVI Vegetation' :
                   activeLayer === 'drought' ? 'Drought Severity' : 'Water Availability'}
                </span>
              </div>
              {activeLayer === 'vegetation' && (
                <div className="space-y-1.5">
                  {[
                    { color: '#16a34a', label: 'High (NDVI > 0.5)' },
                    { color: '#65a30d', label: 'Medium (0.35–0.5)' },
                    { color: '#ca8a04', label: 'Low (0.2–0.35)' },
                    { color: '#dc2626', label: 'Poor (< 0.2)' },
                    { color: '#78716c', label: 'No Data / Bare' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2">
                      <div className="h-3 w-6 flex-shrink-0 rounded-sm" style={{ backgroundColor: item.color }} />
                      <span className="text-[11px] text-muted-foreground">{item.label}</span>
                    </div>
                  ))}
                </div>
              )}
              {activeLayer === 'drought' && (
                <div className="space-y-1.5">
                  {[
                    { color: '#22c55e', label: 'Normal' },
                    { color: '#fbbf24', label: 'Watch' },
                    { color: '#f97316', label: 'Warning' },
                    { color: '#ef4444', label: 'Emergency' },
                    { color: '#7c3aed', label: 'Exceptional' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2">
                      <div className="h-3 w-6 flex-shrink-0 rounded-sm" style={{ backgroundColor: item.color }} />
                      <span className="text-[11px] text-muted-foreground">{item.label}</span>
                    </div>
                  ))}
                </div>
              )}
              {activeLayer === 'water' && (
                <div className="space-y-1.5">
                  {[
                    { color: '#0ea5e9', label: 'Borehole (operational)' },
                    { color: '#3b82f6', label: 'River / Stream' },
                    { color: '#8b5cf6', label: 'Seasonal Pond' },
                    { color: '#6b7280', label: 'Dry / Inactive' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2">
                      <div className="h-3 w-3 flex-shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-[11px] text-muted-foreground">{item.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
