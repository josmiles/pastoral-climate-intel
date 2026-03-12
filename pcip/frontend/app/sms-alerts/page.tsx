'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import { MessageSquare, Bell, CheckCircle, Phone, MapPin, Globe, Shield } from 'lucide-react';

const REGIONS = [
  'Marsabit', 'Turkana Central', 'Samburu North',
  'Wajir', 'Mandera', 'Isiolo', 'Garissa'
];

const ALERT_TYPES = [
  { id: 'DROUGHT_WARNING', label: 'Drought Warnings', icon: '⚠️', description: 'Receive alerts when drought risk increases in your region' },
  { id: 'RAINFALL_FORECAST', label: 'Rainfall Forecasts', icon: '🌧️', description: '7-day rainfall predictions for better grazing decisions' },
  { id: 'GRAZING_ADVISORY', label: 'Grazing Advisories', icon: '🌿', description: 'Weekly grazing quality and migration recommendations' },
  { id: 'WATER_SCARCITY', label: 'Water Point Alerts', icon: '💧', description: 'Notifications when water points become critical or dry' },
];

const EXAMPLE_ALERTS = [
  {
    type: 'Drought Warning',
    color: 'border-orange-500/40 bg-orange-500/5',
    textColor: 'text-orange-300',
    message: '⚠️ PCIP: Drought risk increasing in Marsabit County. NDVI down 22% this month. Move livestock toward Laisamis area. More info: pcip.ke',
  },
  {
    type: 'Rainfall Forecast',
    color: 'border-sky-500/40 bg-sky-500/5',
    textColor: 'text-sky-300',
    message: '🌧️ PCIP: Rain expected Turkana North 15–25mm next 3 days (Fri–Sun). Good opportunity to move herds north. Contact: 0800-PCIP-KE',
  },
  {
    type: 'Grazing Advisory',
    color: 'border-forest-500/40 bg-forest-500/5',
    textColor: 'text-green-300',
    message: '✅ PCIP: Samburu East vegetation improving. NDVI +18% past week. Pasture quality: MEDIUM. Safe for livestock movement into zone 3B.',
  },
];

export default function SMSAlertsPage() {
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [region, setRegion] = useState('');
  const [language, setLanguage] = useState('en');
  const [selectedAlerts, setSelectedAlerts] = useState<string[]>(['DROUGHT_WARNING', 'RAINFALL_FORECAST']);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleAlert = (id: string) => {
    setSelectedAlerts((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    if (!phone || !region) return;
    setLoading(true);
    // In production: POST /api/v1/users/register
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 overflow-y-auto p-6 lg:p-8">
        <div className="max-w-4xl space-y-8">
          {/* Header */}
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">SMS Alert System</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Register your phone number to receive climate alerts. Works on any mobile phone — no smartphone required.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Registration Form */}
            <div className="space-y-6">
              {submitted ? (
                <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-8 text-center">
                  <CheckCircle className="mx-auto h-12 w-12 text-green-400 mb-4" />
                  <h2 className="font-display text-xl font-bold text-foreground">You're registered!</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    You'll receive SMS alerts for <strong className="text-foreground">{region}</strong> in{' '}
                    {language === 'sw' ? 'Swahili' : 'English'}.
                  </p>
                  <div className="mt-4 rounded-lg bg-card border border-border p-3 text-xs text-muted-foreground font-mono">
                    {phone}
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-sm text-forest-400 hover:underline"
                  >
                    Register another number
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-border bg-card p-6 space-y-5">
                  <h2 className="font-semibold text-foreground flex items-center gap-2">
                    <Phone className="h-4 w-4" /> Register for Alerts
                  </h2>

                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground">Phone Number *</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+254 7XX XXX XXX"
                      className="w-full rounded-lg border border-border bg-background px-3 py-3 text-sm text-foreground placeholder-muted-foreground focus:border-forest-500 focus:outline-none focus:ring-1 focus:ring-forest-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground">Your Name (optional)</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Mzee Abdi Hassan"
                      className="w-full rounded-lg border border-border bg-background px-3 py-3 text-sm text-foreground placeholder-muted-foreground focus:border-forest-500 focus:outline-none focus:ring-1 focus:ring-forest-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" /> Your Region *
                    </label>
                    <select
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="w-full rounded-lg border border-border bg-background px-3 py-3 text-sm text-foreground focus:border-forest-500 focus:outline-none focus:ring-1 focus:ring-forest-500"
                    >
                      <option value="">Select your county region...</option>
                      {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                      <Globe className="h-3.5 w-3.5" /> Language
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[{ value: 'en', label: 'English' }, { value: 'sw', label: 'Kiswahili' }].map((lang) => (
                        <button
                          key={lang.value}
                          onClick={() => setLanguage(lang.value)}
                          className={`rounded-lg border py-2 text-sm font-medium transition-all ${
                            language === lang.value
                              ? 'border-forest-500 bg-forest-500/15 text-forest-400'
                              : 'border-border text-muted-foreground hover:border-border/80'
                          }`}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                      <Bell className="h-3.5 w-3.5" /> Alert Types
                    </label>
                    <div className="space-y-2">
                      {ALERT_TYPES.map((at) => (
                        <button
                          key={at.id}
                          onClick={() => toggleAlert(at.id)}
                          className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition-all ${
                            selectedAlerts.includes(at.id)
                              ? 'border-forest-500/50 bg-forest-500/8'
                              : 'border-border bg-background'
                          }`}
                        >
                          <div className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border ${
                            selectedAlerts.includes(at.id)
                              ? 'border-forest-500 bg-forest-500'
                              : 'border-border'
                          }`}>
                            {selectedAlerts.includes(at.id) && (
                              <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-foreground">{at.icon} {at.label}</div>
                            <div className="text-xs text-muted-foreground mt-0.5">{at.description}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={!phone || !region || loading}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-forest-600 py-3 text-sm font-semibold text-white hover:bg-forest-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {loading ? (
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : (
                      <MessageSquare className="h-4 w-4" />
                    )}
                    {loading ? 'Registering...' : 'Register for SMS Alerts'}
                  </button>

                  <div className="flex items-start gap-2 text-xs text-muted-foreground">
                    <Shield className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
                    Your phone number is only used to send climate alerts. Reply STOP to unsubscribe at any time.
                  </div>
                </div>
              )}
            </div>

            {/* Example alerts + stats */}
            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="font-semibold text-foreground mb-4">Example SMS Alerts</h2>
                <div className="space-y-3">
                  {EXAMPLE_ALERTS.map((alert) => (
                    <div key={alert.type} className={`rounded-lg border ${alert.color} p-4`}>
                      <div className={`text-[10px] font-semibold uppercase tracking-wider mb-2 ${alert.textColor}`}>{alert.type}</div>
                      <p className="text-xs text-muted-foreground leading-relaxed font-mono">{alert.message}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="font-semibold text-foreground mb-4">Platform Stats</h2>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: '12,847', label: 'Registered Users' },
                    { value: '234K', label: 'SMS Sent This Month' },
                    { value: '7', label: 'Counties Covered' },
                    { value: '98.2%', label: 'Delivery Rate' },
                  ].map((s) => (
                    <div key={s.label} className="rounded-lg bg-muted/50 p-3 text-center">
                      <div className="font-display text-xl font-bold text-forest-400">{s.value}</div>
                      <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
