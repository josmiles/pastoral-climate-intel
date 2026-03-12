'use client';

import Sidebar from '@/components/layout/Sidebar';
import { Leaf, AlertTriangle, ArrowRight, TrendingDown, Droplets, Bug } from 'lucide-react';

const ADVISORIES = [
  {
    id: '1', region: 'Turkana Central', county: 'Turkana',
    category: 'migration', priority: 4,
    headline: 'Urgent: Move herds north toward Lokichar',
    body: 'The Lokichar basin is experiencing severe pasture degradation. NDVI dropped 31% this month. Recommended migration route: Turkana Central → Lokichar → Kawalase. Water available at Turkwel River (adequate). Avoid Lodwar urban fringe — overcrowded.',
    validUntil: '2024-11-22',
    species: ['cattle', 'goats', 'camels'],
    icon: ArrowRight,
    iconColor: 'text-red-400',
    bg: 'border-red-500/30 bg-red-500/5',
  },
  {
    id: '2', region: 'Marsabit', county: 'Marsabit',
    category: 'water', priority: 3,
    headline: 'Bubisa Borehole at 60% capacity — plan alternatives',
    body: 'Bubisa Borehole is operating at reduced capacity due to high demand and low aquifer recharge. Estimate 4–6 weeks before critical. Alternative: Badha River (25km north, adequate flow). NGO distribution active Tues/Thurs at Marsabit town center.',
    validUntil: '2024-11-19',
    species: ['cattle', 'camels', 'goats', 'sheep'],
    icon: Droplets,
    iconColor: 'text-orange-400',
    bg: 'border-orange-500/30 bg-orange-500/5',
  },
  {
    id: '3', region: 'Mandera', county: 'Mandera',
    category: 'disease', priority: 3,
    headline: 'FMD risk — avoid cross-border cattle movement',
    body: 'Foot-and-Mouth Disease (FMD) cases confirmed in neighboring Somali region. Avoid cattle movement across Mandera-Wajir border for at least 2 weeks. Report sick animals to CAHW at 0800-VETKE. Vaccination available at Mandera District Vet Office (free).',
    validUntil: '2024-11-28',
    species: ['cattle'],
    icon: Bug,
    iconColor: 'text-yellow-400',
    bg: 'border-yellow-500/30 bg-yellow-500/5',
  },
  {
    id: '4', region: 'Samburu North', county: 'Samburu',
    category: 'grazing', priority: 2,
    headline: 'Samburu East pastures improving — good grazing week',
    body: "Vegetation index up 18% in Samburu East following October rains. Zone 3B (Wamba–Archer's Post corridor) rated MEDIUM grazing capacity. Good for all livestock. Monitor daily max temps (forecasted 30-32°C) — water access critical.",
    validUntil: '2024-11-21',
    species: ['cattle', 'goats', 'sheep'],
    icon: Leaf,
    iconColor: 'text-green-400',
    bg: 'border-green-500/30 bg-green-500/5',
  },
  {
    id: '5', region: 'Garissa', county: 'Garissa',
    category: 'grazing', priority: 1,
    headline: 'Good conditions in Garissa — utilize Tana River corridor',
    body: 'Following October-November rains, Garissa County offers the best grazing conditions in Northern Kenya this week. NDVI 0.51 — High capacity. Tana River corridor particularly recommended. Watch for flash flood risk in low-lying areas (rain forecasted Wed-Thu).',
    validUntil: '2024-11-21',
    species: ['cattle', 'goats', 'camels', 'sheep'],
    icon: Leaf,
    iconColor: 'text-green-400',
    bg: 'border-green-500/30 bg-green-500/5',
  },
];

const CATEGORY_LABELS: Record<string, string> = {
  migration: 'Migration Alert',
  water: 'Water Advisory',
  disease: 'Disease Risk',
  grazing: 'Grazing Advisory',
};

const PRIORITY_LABELS: Record<number, { label: string; color: string }> = {
  1: { label: 'Low', color: 'text-muted-foreground' },
  2: { label: 'Medium', color: 'text-sky-400' },
  3: { label: 'High', color: 'text-orange-400' },
  4: { label: 'Urgent', color: 'text-red-400' },
};

const SPECIES_ICONS: Record<string, string> = {
  cattle: '🐄',
  goats: '🐐',
  camels: '🐪',
  sheep: '🐑',
};

export default function LivestockPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 overflow-y-auto p-6 lg:p-8">
        <div className="max-w-4xl space-y-6">
          {/* Header */}
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">Livestock Advisory System</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Weekly grazing, migration, and disease risk advisories for Northern Kenya pastoralists
            </p>
          </div>

          {/* Summary row */}
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: 'Total Advisories', value: ADVISORIES.length, color: 'text-foreground' },
              { label: 'Urgent / High', value: ADVISORIES.filter(a => a.priority >= 3).length, color: 'text-red-400' },
              { label: 'Grazing Alerts', value: ADVISORIES.filter(a => a.category === 'grazing').length, color: 'text-green-400' },
              { label: 'Active Counties', value: new Set(ADVISORIES.map(a => a.county)).size, color: 'text-sky-400' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-border bg-card p-4 text-center">
                <div className={`font-display text-2xl font-bold ${s.color}`}>{s.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Advisory cards */}
          <div className="space-y-4">
            {ADVISORIES.sort((a, b) => b.priority - a.priority).map((adv) => {
              const pCfg = PRIORITY_LABELS[adv.priority];
              return (
                <div key={adv.id} className={`rounded-xl border-2 ${adv.bg} p-6 animate-slide-up`}>
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-border bg-card">
                        <adv.icon className={`h-5 w-5 ${adv.iconColor}`} />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-foreground">{adv.headline}</span>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-border bg-card px-2 py-0.5 text-[11px] text-muted-foreground">
                            {adv.region}, {adv.county}
                          </span>
                          <span className="rounded-full border border-border bg-card px-2 py-0.5 text-[11px] text-muted-foreground">
                            {CATEGORY_LABELS[adv.category]}
                          </span>
                          <span className={`text-xs font-medium ${pCfg.color}`}>
                            {pCfg.label} Priority
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground flex-shrink-0">
                      Valid until {new Date(adv.validUntil).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{adv.body}</p>

                  <div className="mt-4 flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">Applies to:</span>
                    {adv.species.map((s) => (
                      <span key={s} className="text-sm" title={s}>{SPECIES_ICONS[s]}</span>
                    ))}
                    <div className="ml-auto">
                      <button className="text-xs text-forest-400 hover:underline">Share via SMS →</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
