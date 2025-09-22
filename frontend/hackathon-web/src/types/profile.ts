// Profil veri tipleri
export interface ProfileData {
  name: string;
  sex?: "male" | "female" | "other";
  age?: number;
  heightCm?: number;
  weightKg?: number;
  targetWeightKg?: number;
  targetKcal?: number;
  activity?: "low" | "moderate" | "high";
  dietStyles: string[];           // ["vegan","low-carb",...]
  foodAllergies: string[];        // ["gluten","peanut",...]
  medicationAllergies: string[];  // ["penicillin",...]
  healthTags: string[];           // ["mide hassasiyeti", ...]
}

export interface LabResult {
  id: string;
  testName: string;
  value: number;
  unit: string;
  date: string;
  notes?: string;
  normalRange?: [number, number];
}

// Diyet stilleri seçenekleri
export const DIET_STYLES = [
  "omnivor",
  "vejetaryen", 
  "vegan",
  "pescetaryen",
  "düşük karbonhidrat",
  "ketojenik",
  "glutensiz",
  "laktozsuz"
];

// Gıda alerjileri seçenekleri
export const FOOD_ALLERGIES = [
  "yer fıstığı",
  "laktoz",
  "gluten", 
  "kabuklu deniz ürünleri",
  "yumurta",
  "soya",
  "balık",
  "ceviz",
  "badem",
  "susam",
  "süt"
];

// İlaç alerjileri seçenekleri
export const MEDICATION_ALLERGIES = [
  "penisilin",
  "aspirin",
  "ibuprofen",
  "asetaminofen",
  "antibiyotik",
  "sülfamid"
];

// Sağlık etiketleri seçenekleri
export const HEALTH_TAGS = [
  "mide hassasiyeti",
  "hipertansiyon",
  "diyabet",
  "böbrek problemi",
  "karaciğer problemi",
  "kalp rahatsızlığı",
  "astım",
  "migren"
];

// Lab testleri seçenekleri
export const LAB_TESTS = [
  { name: "CRP", unit: "mg/L", normalRange: [0, 3] as [number, number] },
  { name: "LDL Kolesterol", unit: "mg/dL", normalRange: [0, 100] as [number, number] },
  { name: "HDL Kolesterol", unit: "mg/dL", normalRange: [40, 60] as [number, number] },
  { name: "Trigliserit", unit: "mg/dL", normalRange: [0, 150] as [number, number] },
  { name: "HbA1c", unit: "%", normalRange: [4, 5.7] as [number, number] },
  { name: "Açlık Glukozu", unit: "mg/dL", normalRange: [70, 100] as [number, number] },
  { name: "TSH", unit: "mIU/L", normalRange: [0.4, 4.0] as [number, number] },
  { name: "Vitamin D", unit: "ng/mL", normalRange: [30, 50] as [number, number] },
  { name: "B12", unit: "pg/mL", normalRange: [200, 900] as [number, number] },
  { name: "Ferritin", unit: "ng/mL", normalRange: [12, 150] as [number, number] }
];