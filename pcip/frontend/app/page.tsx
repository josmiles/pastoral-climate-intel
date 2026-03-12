'use client';

import Link from 'next/link';
import { ArrowRight, Cloud, Droplets, MapPin, MessageSquare, Shield, Satellite, Users, Building2, Leaf } from 'lucide-react';

const FEATURES = [
  {
    icon: Cloud,
    title: 'Weather Forecasting',
    description: '7-day weather forecasts calibrated for Northern Kenya. Temperature, rainfall, and wind data from satellite sources.',
    color: 'text-sky-500',
    bg: 'bg-sky-500/10',
  },
  {
    icon: Satellite,
    title: 'Vegetation Monitoring',
    description: 'Live NDVI data from MODIS satellites. Track pasture quality and grazing conditions across 7 counties.',
    color: 'text-forest-500',
    bg: 'bg-forest-500/10',
  },
  {
    icon: Droplets,
    title: 'Water Point Locator',
    description: 'Real-time status of boreholes, rivers, and seasonal water sources. Find water within your region.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
  },
  {
    icon: MessageSquare,
    title: 'SMS Alerts',
    description: 'Drought warnings and grazing advisories delivered to your phone. Works on any mobile, no smartphone required.',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
  },
  {
    icon: MapPin,
    title: 'Grazing Maps',
    description: 'Interactive maps showing drought severity, pasture quality, and recommended migration routes.',
    color: 'text-earth-500',
    bg: 'bg-earth-500/10',
  },
  {
    icon: Shield,
    title: 'Early Warning System',
    description: 'Multi-tier drought alerts from Watch to Exceptional. Trigger proactive livestock management decisions.',
    color: 'text-red-400',
    bg: 'bg-red-400/10',
  },
];

const DATA_SOURCES = [
  { name: 'NASA MODIS', description: 'Vegetation Index & Land Cover' },
  { name: 'CHIRPS', description: 'Rainfall Estimates (1981–present)' },
  { name: 'OpenWeather', description: 'Real-time & Forecast Weather' },
  { name: 'NDMA Kenya', description: 'National Drought Data' },
  { name: 'KMD', description: 'Kenya Meteorological Department' },
  { name: 'ILRI', description: 'Livestock Research Institute' },
];

const PARTNERS = [
  { name: 'NDMA', full: 'National Drought Management Authority' },
  { name: 'USAID', full: 'Kenya Resilience Programme' },
  { name: 'ILRI', full: 'International Livestock Research Institute' },
  { name: 'FAO', full: 'Food & Agriculture Organization' },
];

const USER_TYPES = [
  {
    icon: Users,
    title: 'Pastoralists',
    color: 'border-forest-500',
    benefits: [
      'Find safe grazing areas this week',
      'Receive SMS drought warnings in Swahili',
      'Locate nearest operational water point',
      'Track migration risk for your herd',
    ],
  },
  {
    icon: Building2,
    title: 'NGOs & Aid Organizations',
    color: 'border-sky-500',
    benefits: [
      'County-level drought monitoring dashboards',
      'Livestock movement insights and heatmaps',
      'SMS bulk alert targeting by region',
      'Historical climate data exports',
    ],
  },
  {
    icon: Shield,
    title: 'Government Agencies',
    color: 'border-earth-500',
    benefits: [
      'Early warning system for 7 counties',
      'Regional climate analytics and trends',
      'API access for integration with NDMA',
      'Audit logs and admin controls',
    ],
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-body">
      {/* Nav */}
      <nav className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest-600">
              <Leaf className="h-4 w-4 text-white" />
            </div>
            <span className="font-display text-lg font-semibold text-foreground">PCIP</span>
          </div>
          <div className="hidden items-center gap-6 sm:flex">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#data" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Data Sources</a>
            <a href="#partners" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Partners</a>
          </div>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 rounded-lg bg-forest-600 px-4 py-2 text-sm font-medium text-white hover:bg-forest-700 transition-colors"
          >
            View Dashboard <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-16 text-center">
        {/* Background gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest-950/30 via-background to-background dark:from-forest-950/60" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(22,101,52,0.15),transparent)]" />

        {/* Grid pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative z-10 max-w-4xl animate-fade-in">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-forest-500/30 bg-forest-500/10 px-4 py-1.5 text-sm text-forest-400">
            <span className="h-2 w-2 rounded-full bg-forest-400 animate-pulse" />
            Live data for Northern Kenya — 7 Counties Monitored
          </div>

          <h1 className="font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
            Climate Intelligence for{' '}
            <span className="bg-gradient-to-r from-forest-400 to-sky-400 bg-clip-text text-transparent">
              Resilient Pastoral
            </span>{' '}
            Communities
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Monitor drought risk, grazing conditions, and weather forecasts in one platform.
            Built for pastoralists in Northern Kenya — works on any phone, even with slow internet.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/dashboard"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-forest-900/30 hover:bg-forest-500 transition-all sm:w-auto"
            >
              View Dashboard <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/map"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-8 py-4 text-base font-semibold text-foreground hover:bg-muted transition-all sm:w-auto"
            >
              <MapPin className="h-4 w-4" /> Explore Grazing Map
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { value: '7', label: 'Counties Covered' },
              { value: '2.4M', label: 'Pastoralists Reached' },
              { value: '340+', label: 'Water Points Mapped' },
              { value: '24/7', label: 'Live Monitoring' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-border bg-card/60 p-4 backdrop-blur">
                <div className="font-display text-2xl font-bold text-forest-400">{stat.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              Everything a Pastoral Community Needs
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              From satellite data to SMS alerts — one platform connecting climate data to on-the-ground decisions.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-xl border border-border bg-card p-6 hover:shadow-lg transition-shadow">
                <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${f.bg}`}>
                  <f.icon className={`h-6 w-6 ${f.color}`} />
                </div>
                <h3 className="font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* User Types */}
      <section className="py-24 px-4 bg-muted/30">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">Built for Every Stakeholder</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {USER_TYPES.map((u) => (
              <div key={u.title} className={`rounded-xl border-2 ${u.color} bg-card p-8`}>
                <u.icon className="h-8 w-8 mb-4 text-foreground" />
                <h3 className="font-display text-xl font-bold text-foreground">{u.title}</h3>
                <ul className="mt-4 space-y-2">
                  {u.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-forest-500" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SMS Preview */}
      <section className="py-24 px-4">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                Climate Alerts That Reach Everyone
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                No smartphone needed. PCIP sends actionable drought warnings and grazing advisories directly to any mobile phone via SMS — in English and Swahili.
              </p>
              <div className="mt-8 space-y-3">
                {[
                  'Drought risk warnings with regional specificity',
                  '7-day rainfall forecasts for planning',
                  'Grazing migration advisories',
                  'Water point status updates',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm">
                    <div className="h-2 w-2 rounded-full bg-forest-500" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* SMS Mockup */}
            <div className="relative">
              <div className="rounded-2xl border border-border bg-card p-1 shadow-2xl max-w-xs mx-auto">
                <div className="rounded-xl bg-muted/50 p-4">
                  <div className="text-xs font-mono text-muted-foreground mb-3">Messages — PCIP</div>
                  {[
                    {
                      text: '⚠️ PCIP ALERT: Drought risk increasing in Marsabit County. Move livestock toward Laisamis grazing zones. Water at Bubisa Borehole remains available.',
                      time: '07:00',
                      type: 'warning',
                    },
                    {
                      text: '🌧️ PCIP: Rainfall expected in Turkana North (15-25mm) over next 3 days. Good time to move herds to northern pastures.',
                      time: '07:00',
                      type: 'info',
                    },
                    {
                      text: '✅ PCIP: Vegetation improving in Samburu East. NDVI index up 18% from last week. Pasture quality: MEDIUM.',
                      time: 'Yesterday',
                      type: 'good',
                    },
                  ].map((msg, i) => (
                    <div
                      key={i}
                      className={`mb-3 rounded-xl p-3 text-xs leading-relaxed ${
                        msg.type === 'warning' ? 'bg-orange-500/15 text-orange-200 border border-orange-500/30' :
                        msg.type === 'info' ? 'bg-sky-500/15 text-sky-200 border border-sky-500/30' :
                        'bg-forest-500/15 text-forest-200 border border-forest-500/30'
                      }`}
                    >
                      {msg.text}
                      <div className="mt-1 text-right opacity-60">{msg.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data Sources */}
      <section id="data" className="py-24 px-4 bg-muted/30">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">Trusted Data Sources</h2>
          <p className="mt-4 text-muted-foreground">Built on internationally recognized climate and satellite datasets.</p>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {DATA_SOURCES.map((ds) => (
              <div key={ds.name} className="rounded-xl border border-border bg-card p-4 text-center">
                <div className="font-display font-bold text-foreground">{ds.name}</div>
                <div className="mt-1 text-xs text-muted-foreground">{ds.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section id="partners" className="py-24 px-4">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">In Partnership With</h2>
          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {PARTNERS.map((p) => (
              <div key={p.name} className="rounded-xl border border-border bg-card p-6 text-center">
                <div className="font-display text-2xl font-bold text-foreground">{p.name}</div>
                <div className="mt-2 text-xs text-muted-foreground">{p.full}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Ready to Monitor Your Region?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Access real-time climate intelligence for Northern Kenya's pastoral communities.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/dashboard"
              className="flex items-center justify-center gap-2 rounded-xl bg-forest-600 px-8 py-4 font-semibold text-white hover:bg-forest-500 transition-colors"
            >
              Open Dashboard <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/sms-alerts"
              className="flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-8 py-4 font-semibold text-foreground hover:bg-muted transition-colors"
            >
              <MessageSquare className="h-4 w-4" /> Register for SMS Alerts
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="mx-auto max-w-7xl flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-forest-600">
              <Leaf className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="font-display font-semibold text-foreground">PCIP</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Pastoral Climate Intelligence Platform · Northern Kenya · Climate data updated every 6 hours
          </p>
          <p className="text-xs text-muted-foreground">
            Data from NASA, CHIRPS, KMD · © {new Date().getFullYear()} PCIP
          </p>
        </div>
      </footer>
    </div>
  );
}
