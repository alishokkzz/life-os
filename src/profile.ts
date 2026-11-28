export type Preferences = { theme: string; accent: string; density: string; scale: string; widgets: Record<string, boolean>; notifications: boolean };
export const defaultPreferences: Preferences = { theme: 'dark', accent: '#8dcca5', density: 'comfortable', scale: 'medium', widgets: { tasks: true, events: true, money: true, habits: true }, notifications: false };
const profileKey = 'life-os-profile-v1', sessionKey = 'life-os-session-v1', preferencesKey = 'life-os-preferences-v1';
export function preferences(): Preferences { try { return { ...defaultPreferences, ...JSON.parse(localStorage.getItem(preferencesKey) || '{}') }; } catch { return defaultPreferences; } }
export function savePreferences(value: Preferences) { localStorage.setItem(preferencesKey, JSON.stringify(value)); }
async function digest(value: string, salt: string) { const bytes = new TextEncoder().encode(`${salt}:${value}`); return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))).map(x=>x.toString(16).padStart(2,'0')).join(''); }
export async function register(name: string, password: string) { const salt = crypto.randomUUID(); localStorage.setItem(profileKey, JSON.stringify({ name: name.trim(), salt, hash: await digest(password, salt) })); sessionStorage.setItem(sessionKey, '1'); return name.trim(); }
export async function login(password: string) { const profile = JSON.parse(localStorage.getItem(profileKey) || 'null'); if (!profile || await digest(password, profile.salt) !== profile.hash) return null; sessionStorage.setItem(sessionKey, '1'); return profile.name as string; }
export function currentUser() { try { const p = JSON.parse(localStorage.getItem(profileKey)||'null'); return sessionStorage.getItem(sessionKey) && p?.name ? p.name as string : null; } catch { return null; } }
export function logout() { sessionStorage.removeItem(sessionKey); }
