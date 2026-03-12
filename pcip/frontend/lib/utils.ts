import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

export function ndviToColor(ndvi: number): string {
  if (ndvi > 0.5)  return '#16a34a';
  if (ndvi > 0.35) return '#65a30d';
  if (ndvi > 0.2)  return '#ca8a04';
  return '#dc2626';
}

export function droughtSeverityColor(severity: string): string {
  const colors: Record<string, string> = {
    NONE:        '#22c55e',
    WATCH:       '#fbbf24',
    WARNING:     '#f97316',
    EMERGENCY:   '#ef4444',
    EXCEPTIONAL: '#7c3aed',
  };
  return colors[severity] || '#6b7280';
}
