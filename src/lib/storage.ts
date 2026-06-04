import type { AppData, Session } from '../types/entities'

export const STORAGE_KEYS = {
  data: 'pms:data',
  session: 'pms:session',
} as const

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export function removeFromStorage(key: string): void {
  localStorage.removeItem(key)
}

export function exportAllData(data: AppData, session: Session | null): string {
  return JSON.stringify({ data, session, exportedAt: new Date().toISOString() }, null, 2)
}

export function importAllData(json: string): { data: AppData; session: Session | null } | null {
  try {
    const parsed = JSON.parse(json) as { data: AppData; session?: Session | null }
    if (!parsed.data) return null
    return { data: parsed.data, session: parsed.session ?? null }
  } catch {
    return null
  }
}
