// Storage Helper - localStorage ile JSON veri yönetimi

export const STORAGE_KEYS = {
  MEAL_PLAN: 'hm.mealplan.v1',
  THEME: 'hm.theme',
  MEDICATIONS: 'hm.meds.v1',
  PANTRY: 'hm.pantry.v1',
  HEALTH_PROFILE: 'hm.profile.v1',
  GROCERY: 'hm.grocery.v1',
  LABS: 'hm.labs.v1',
} as const;

// Generic storage functions with error handling
export function getStoredData<T>(key: string, defaultValue: T): T {
  try {
    const stored = localStorage.getItem(key);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
  }
  return defaultValue;
}

export function setStoredData<T>(key: string, data: T): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Error writing to localStorage (${key}):`, error);
    return false;
  }
}

export function removeStoredData(key: string): boolean {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing from localStorage (${key}):`, error);
    return false;
  }
}

// Theme persistence
export function getStoredTheme(): string {
  return getStoredData(STORAGE_KEYS.THEME, 'system');
}

export function setStoredTheme(theme: string): void {
  setStoredData(STORAGE_KEYS.THEME, theme);
}


export function getJSON<T>(key: string, fallback: T): T {
  try { const s = localStorage.getItem(key); return s ? JSON.parse(s) as T : fallback; }
  catch { return fallback; }
}

export function setJSON<T>(key: string, value: T) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}