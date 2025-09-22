// Sağlık Uygulaması - Temel Veri Tipleri

export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export type MealType = 'breakfast' | 'lunch' | 'snack' | 'dinner';

export type DoseForm = 'tablet' | 'kapsül' | 'damla' | 'şurup' | 'sprey' | 'enjeksiyon' | 'diğer';

export type DietTag = 'vegan' | 'vejetaryen' | 'glutensiz' | 'laktozsuz' | 'ketojenik' | 'düşük_karbonhidrat' | 'yüksek_protein';

export type AllergenType = 'gluten' | 'süt' | 'yumurta' | 'fıstık' | 'kabuklu_deniz_ürünleri' | 'soya' | 'balık' | 'ceviz';

// Öğün Planı
export interface MealItem {
  id: string;
  name: string;
  image?: string;
  calories: number;
  prepTime: number; // dakika
  tags: DietTag[];
  allergens: AllergenType[];
}

export interface DayMealPlan {
  date: string; // YYYY-MM-DD
  meals: {
    breakfast: MealItem[];
    lunch: MealItem[];
    snack: MealItem[];
    dinner: MealItem[];
  };
}

export interface WeeklyMealPlan {
  weekStart: string; // YYYY-MM-DD (Pazartesi)
  days: DayMealPlan[];
}

// İlaç Yönetimi
export interface MedSchedule {
  times: string[]; // "08:00", "13:00", "21:00"
  frequency: 'günde 1' | 'günde 2' | 'günde 3' | 'haftada 1' | 'gerektikçe';
}

export interface Medication {
  id: string;
  name: string;
  form: DoseForm;
  strength: string; // "500 mg", "20 mg/ml"
  dose: string; // "1 tablet", "10 ml", "2 püskürtme"
  schedule: MedSchedule;
  startDate?: string; // ISO
  endDate?: string; // ISO
  notes?: string;
  prescribingDoctor?: string;
  active: boolean;
  tags?: string[]; // "antibiyotik", "ağrı kesici" vb.
}

// Dijital İkiz - Sağlık Profili
export interface HealthProfile {
  id: string;
  name: string;
  age: number;
  height: number; // cm
  weight: number; // kg
  targetCalories: number;
  dietaryRestrictions: DietTag[];
  allergies: AllergenType[];
  avatar?: string;
}

export interface BiomarkerReading {
  date: string;
  value: number;
  unit: string;
  normalRange: [number, number];
}

export interface Biomarker {
  id: string;
  name: string;
  shortName: string; // "CRP", "LDL", "HbA1c"
  readings: BiomarkerReading[];
  trend: 'up' | 'down' | 'stable';
}

export interface HealthAlert {
  id: string;
  type: 'info' | 'warning' | 'critical';
  title: string;
  description: string;
  timestamp: string;
  dismissed: boolean;
}

export interface CoachSummary {
  lastCallDate: string;
  mood: 'neutral' | 'positive' | 'tense';
  recommendations: string[];
}