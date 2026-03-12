'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Northern Kenya regions with mock climate data
const REGIONS = [
  {
    name: 'Marsabit', county: 'Marsabit', lat: 2.3284, lng: 37.9899,
    ndvi: 0.28, droughtSeverity: 'WARNING', rainfall: 12, tempMax: 33,
    grazingCapacity: 'Low',
    waterPoints: [
      { name: 'Bubisa Borehole', lat: 3.78, lng: 37.97, type: 'BOREHOLE', status: 'ADEQUATE' },
      { name: 'Badha River', lat: 2.10, lng: 37.80, type: 'RIVER', status: 'SCARCE' },
    ],
  },
  {
    name: 'Turkana Central', county: 'Turkana', lat: 3.1125, lng: 35.5966,
    ndvi: 0.18, droughtSeverity: 'EMERGENCY', rainfall: 5, tempMax: 38,
    grazingCapacity: 'Poor',
    waterPoints: [
      { name: 'Lodwar Borehole 1', lat: 3.12, lng: 35.60, type: 'BOREHOLE', status: 'CRITICAL' },
      { name: 'Turkwel River', lat: 3.30, lng: 35.45, type: 'RIVER', status: 'ADEQUATE' },
    ],
  },
  {
    name: 'Samburu North', county: 'Samburu', lat: 1.5167, lng: 37.0833,
    ndvi: 0.42, droughtSeverity: 'WATCH', rainfall: 28, tempMax: 30,
    grazingCapacity: 'Medium',
    waterPoints: [
      { name: 'Archer\'s Post', lat: 0.65, lng: 37.67, type: 'BOREHOLE', status: 'ABUNDANT' },
    ],
  },
  {
    name: 'Wajir', county: 'Wajir', lat: 1.7471, lng: 40.0573,
    ndvi: 0.22, droughtSeverity: 'WARNING', rainfall: 8, tempMax: 36,
    grazingCapacity: 'Low',
    waterPoints: [
      { name: 'Wajir Town Borehole', lat: 1.75, lng: 40.06, type: 'BOREHOLE', status: 'ADEQUATE' },
    ],
  },
  {
    name: 'Mandera', county: 'Mandera', lat: 3.9366, lng: 41.8670,
    ndvi: 0.16, droughtSeverity: 'EMERGENCY', rainfall: 3, tempMax: 39,
    grazingCapacity: 'Poor',
    waterPoints: [
      { name: 'Mandera Borehole', lat: 3.94, lng: 41.87, type: 'BOREHOLE', status: 'CRITICAL' },
    ],
  },
  {
    name: 'Isiolo', county: 'Isiolo', lat: 0.3543, lng: 37.5826,
    ndvi: 0.44, droughtSeverity: 'WATCH', rainfall: 32, tempMax: 29,
    grazingCapacity: 'Medium',
    waterPoints: [
      { name: 'Isiolo Borehole', lat: 0.36, lng: 37.58, type: 'BOREHOLE', status: 'ABUNDANT' },
    ],
  },
  {
    name: 'Garissa', county: 'Garissa', lat: -0.4532, lng: 39.6460,
    ndvi: 0.51, droughtSeverity: 'NONE', rainfall: 45, tempMax: 27,
    grazingCapacity: 'High',
    waterPoints: [
      { name: 'Tana River', lat: -0.47, lng: 39.64, type: 'RIVER', status: 'ABUNDANT' },
    ],
  },
];

const NDVI_COLOR = (ndvi: number): string => {
  if (ndvi > 0.5)  return '#16a34a';
  if (ndvi > 0.35) return '#65a30d';
  if (ndvi > 0.2)  return '#ca8a04';
  return '#dc2626';
};

const DROUGHT_COLOR = (severity: string): string => {
  const colors: Record<string, string> = {
    NONE:        '#22c55e',
    WATCH:       '#fbbf24',
    WARNING:     '#f97316',
    EMERGENCY:   '#ef4444',
    EXCEPTIONAL: '#7c3aed',
  };
  return colors[severity] || '#6b7280';
};

const WATER_COLOR = (type: string, status: string): string => {
  if (status === 'DRY') return '#6b7280';
  if (type === 'BOREHOLE') return '#0ea5e9';
  if (type === 'RIVER')    return '#3b82f6';
  return '#8b5cf6';
};

export default function GrazingMap({ activeLayer }: { activeLayer: string }) {
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (mapRef.current) return;

    // Initialize map centered on Northern Kenya
    const map = L.map('leaflet-map', {
      center: [2.0, 38.0],
      zoom: 7,
      zoomControl: true,
    });

    // OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    mapRef.current = map;
    layerGroupRef.current = L.layerGroup().addTo(map);
  }, []);

  useEffect(() => {
    if (!mapRef.current || !layerGroupRef.current) return;
    layerGroupRef.current.clearLayers();

    REGIONS.forEach((region) => {
      if (activeLayer === 'vegetation' || activeLayer === 'drought') {
        const color = activeLayer === 'vegetation'
          ? NDVI_COLOR(region.ndvi)
          : DROUGHT_COLOR(region.droughtSeverity);

        const circle = L.circle([region.lat, region.lng], {
          radius: 80000,
          fillColor: color,
          fillOpacity: 0.4,
          color: color,
          weight: 2,
          opacity: 0.8,
        });

        const popupContent = `
          <div style="font-family: system-ui; min-width: 180px;">
            <div style="font-weight: 700; font-size: 14px; margin-bottom: 6px;">${region.name} County</div>
            <div style="display: grid; gap: 3px; font-size: 12px;">
              <div><span style="color: #9ca3af;">NDVI:</span> <strong>${region.ndvi.toFixed(3)}</strong></div>
              <div><span style="color: #9ca3af;">Grazing:</span> <strong>${region.grazingCapacity}</strong></div>
              <div><span style="color: #9ca3af;">Drought:</span> <strong>${region.droughtSeverity}</strong></div>
              <div><span style="color: #9ca3af;">Max Temp:</span> <strong>${region.tempMax}°C</strong></div>
              <div><span style="color: #9ca3af;">7d Rain:</span> <strong>${region.rainfall}mm</strong></div>
            </div>
          </div>
        `;

        circle.bindPopup(popupContent);

        // Label
        const label = L.divIcon({
          html: `<div style="font-size: 11px; font-weight: 600; color: white; text-shadow: 0 1px 3px rgba(0,0,0,0.8); white-space: nowrap;">${region.name}</div>`,
          className: '',
          iconAnchor: [0, 0],
        });
        L.marker([region.lat, region.lng], { icon: label });

        circle.addTo(layerGroupRef.current!);

      } else if (activeLayer === 'water') {
        region.waterPoints.forEach((wp) => {
          const color = WATER_COLOR(wp.type, wp.status);

          const icon = L.divIcon({
            html: `<div style="
              width: 16px; height: 16px; border-radius: 50%;
              background: ${color};
              border: 2px solid white;
              box-shadow: 0 2px 6px rgba(0,0,0,0.4);
            "></div>`,
            className: '',
            iconSize: [16, 16],
            iconAnchor: [8, 8],
          });

          const marker = L.marker([wp.lat, wp.lng], { icon });
          marker.bindPopup(`
            <div style="font-family: system-ui; min-width: 160px;">
              <div style="font-weight: 700; font-size: 13px; margin-bottom: 4px;">${wp.name}</div>
              <div style="font-size: 12px; color: #9ca3af;">Type: <strong style="color: inherit;">${wp.type.replace('_', ' ')}</strong></div>
              <div style="font-size: 12px; color: #9ca3af;">Status: <strong style="color: ${color};">${wp.status}</strong></div>
              <div style="font-size: 12px; color: #9ca3af;">County: ${region.county}</div>
            </div>
          `);
          marker.addTo(layerGroupRef.current!);
        });
      }
    });
  }, [activeLayer]);

  return <div id="leaflet-map" style={{ width: '100%', height: '100%' }} />;
}
