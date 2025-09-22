// Profil yardımcı fonksiyonları
import { ProfileData, LabResult } from '@/types/profile';
import { getStoredData, setStoredData, STORAGE_KEYS } from './storage';

// BMI Hesaplama
export function calculateBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}

// BMI Kategorisi
export function getBMICategory(bmi: number): { label: string; color: string } {
  if (bmi < 18.5) return { label: "Zayıf", color: "blue" };
  if (bmi < 25) return { label: "Normal", color: "green" };
  if (bmi < 30) return { label: "Kilolu", color: "amber" };
  return { label: "Obez", color: "red" };
}

// BMR Hesaplama (Mifflin-St Jeor)
export function calculateBMR(profile: ProfileData): number {
  if (!profile.age || !profile.weightKg || !profile.heightCm) return 0;
  
  let bmr: number;
  if (profile.sex === "male") {
    bmr = 88.362 + (13.397 * profile.weightKg) + (4.799 * profile.heightCm) - (5.677 * profile.age);
  } else {
    bmr = 447.593 + (9.247 * profile.weightKg) + (3.098 * profile.heightCm) - (4.330 * profile.age);
  }
  
  return Math.round(bmr);
}

// Aktivite seviyesine göre kalori önerisi
export function calculateRecommendedCalories(profile: ProfileData): number {
  const bmr = calculateBMR(profile);
  if (bmr === 0) return 0;
  
  const multipliers = {
    low: 1.2,
    moderate: 1.55,
    high: 1.9
  };
  
  const multiplier = multipliers[profile.activity || 'moderate'];
  return Math.round(bmr * multiplier);
}

// Profil verilerini yükle
export function loadProfile(): ProfileData {
  return getStoredData(STORAGE_KEYS.HEALTH_PROFILE, {
    name: "",
    dietStyles: [],
    foodAllergies: [],
    medicationAllergies: [],
    healthTags: []
  });
}

// Profil verilerini kaydet
export function saveProfile(profile: ProfileData): boolean {
  return setStoredData(STORAGE_KEYS.HEALTH_PROFILE, profile);
}

// Lab sonuçlarını yükle
export function loadLabResults(): LabResult[] {
  return getStoredData(STORAGE_KEYS.LABS, []);
}

// Lab sonuçlarını kaydet
export function saveLabResults(results: LabResult[]): boolean {
  return setStoredData(STORAGE_KEYS.LABS, results);
}

// Yeni lab sonucu ekle
export function addLabResult(result: Omit<LabResult, 'id'>): boolean {
  const results = loadLabResults();
  const newResult: LabResult = {
    ...result,
    id: Date.now().toString()
  };
  results.push(newResult);
  return saveLabResults(results);
}

// Tüm verileri dışa aktar
export function exportAllData(): string {
  const data = {
    profile: loadProfile(),
    labs: loadLabResults(),
    medications: getStoredData(STORAGE_KEYS.MEDICATIONS, []),
    mealPlan: getStoredData(STORAGE_KEYS.MEAL_PLAN, {}),
    pantry: getStoredData(STORAGE_KEYS.PANTRY, []),
    grocery: getStoredData(STORAGE_KEYS.GROCERY, [])
  };
  
  return JSON.stringify(data, null, 2);
}

// Tüm verileri sıfırla
export function resetAllData(): void {
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
}