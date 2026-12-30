// Scroll timeline and small helpers for the opening flight. No rendering here.
import { flightRoute as stops } from '../i18n/content';

export const N = stops.length;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (x: number) => { const t = clamp(x); return t * t * t * (t * (6 * t - 15) + 10); };

/** Scroll progress where the descent ends / where the last city has appeared. */
export const DESCENT_END = 0.52;
export const ROUTE_END = 0.9;

export interface Moment { p: number; u: number; shown: number; on: boolean }

/** p: 0..1 scroll. u: position on the route (0..N-1). shown: index of the last visible city. */
export function moment(p: number): Moment {
  const raw = clamp((p - DESCENT_END) / (ROUTE_END - DESCENT_END)) * (N - 1);
  const leg = Math.min(Math.floor(raw), N - 2);
  return { p, u: leg + ease((raw - leg) / 0.9), shown: Math.floor(raw + 0.12), on: p >= DESCENT_END - 0.02 };
}

/** Leg index, position inside the leg and interpolated coordinates. */
export function along(u: number) {
  const leg = Math.min(Math.floor(u), N - 2), v = u - leg, a = stops[leg], b = stops[leg + 1];
  return { leg, v, lon: mix(a.lon, b.lon, v), lat: mix(a.lat, b.lat, v) };
}

/** Cumulative great-circle distance in km at each stop. */
export const distance = stops.reduce<number[]>((out, s, i) => {
  if (!i) return [0];
  const o = stops[i - 1], r = Math.PI / 180;
  const h = Math.sin(((s.lat - o.lat) * r) / 2) ** 2 + Math.cos(o.lat * r) * Math.cos(s.lat * r) * Math.sin(((s.lon - o.lon) * r) / 2) ** 2;
  return [...out, out[i - 1] + 12742 * Math.asin(Math.sqrt(h))];
}, []);
