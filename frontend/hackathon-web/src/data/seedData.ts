// Statik tohum verileri - sağlık uygulaması
import { MealItem, Medication, HealthProfile, Biomarker, HealthAlert, CoachSummary } from '@/types/health';

// Örnek öğünler
export const sampleMeals: MealItem[] = [
  {
    id: 'meal-1',
    name: 'Yumurtalı Avokado Tost',
    calories: 320,
    prepTime: 10,
    tags: ['yüksek_protein', 'glutensiz'],
    allergens: ['yumurta'],
  },
  {
    id: 'meal-2', 
    name: 'Izgara Tavuk Salatası',
    calories: 285,
    prepTime: 15,
    tags: ['yüksek_protein', 'düşük_karbonhidrat'],
    allergens: [],
  },
  {
    id: 'meal-3',
    name: 'Badem Sütlü Smoothie',
    calories: 180,
    prepTime: 5,
    tags: ['vegan', 'laktozsuz'],
    allergens: ['ceviz'],
  },
  {
    id: 'meal-4',
    name: 'Kinoa Çorbası',
    calories: 240,
    prepTime: 25,
    tags: ['vegan', 'glutensiz', 'yüksek_protein'],
    allergens: [],
  },
];

// Örnek ilaçlar
export const sampleMedications: Medication[] = [
  {
    id: 'med-1',
    name: 'D Vitamini',
    form: 'damla',
    strength: '1000 IU/ml',
    dose: '5 damla',
    schedule: {
      times: ['08:00'],
      frequency: 'günde 1',
    },
    active: true,
    notes: 'Kahvaltı ile birlikte',
    tags: ['vitamin'],
  },
  {
    id: 'med-2',
    name: 'Omega-3',
    form: 'kapsül',
    strength: '1000 mg',
    dose: '1 kapsül',
    schedule: {
      times: ['08:00', '20:00'],
      frequency: 'günde 2',
    },
    active: true,
    prescribingDoctor: 'Dr. Ayşe Yılmaz',
    tags: ['takviye'],
  },
  {
    id: 'med-3',
    name: 'İbuprofen',
    form: 'tablet',
    strength: '400 mg',
    dose: '1 tablet',
    schedule: {
      times: [],
      frequency: 'gerektikçe',
    },
    active: true,
    notes: 'Ağrı halinde, tokluk üzerine',
    tags: ['ağrı kesici'],
  },
];

// Sağlık profili
export const sampleHealthProfile: HealthProfile = {
  id: 'profile-1',
  name: 'Ayşe Demir',
  age: 32,
  height: 165,
  weight: 68,
  targetCalories: 1850,
  dietaryRestrictions: ['laktozsuz'],
  allergies: ['ceviz'],
};

// Biyobelirteçler
export const sampleBiomarkers: Biomarker[] = [
  {
    id: 'bio-1',
    name: 'C-Reaktif Protein',
    shortName: 'CRP',
    readings: [
      { date: '2024-01-15', value: 2.1, unit: 'mg/L', normalRange: [0, 3.0] },
      { date: '2024-02-15', value: 1.8, unit: 'mg/L', normalRange: [0, 3.0] },
      { date: '2024-03-15', value: 1.5, unit: 'mg/L', normalRange: [0, 3.0] },
    ],
    trend: 'down',
  },
  {
    id: 'bio-2',
    name: 'LDL Kolesterol',
    shortName: 'LDL',
    readings: [
      { date: '2024-01-15', value: 125, unit: 'mg/dL', normalRange: [0, 100] },
      { date: '2024-02-15', value: 118, unit: 'mg/dL', normalRange: [0, 100] },
      { date: '2024-03-15', value: 115, unit: 'mg/dL', normalRange: [0, 100] },
    ],
    trend: 'down',
  },
];

// Sağlık uyarıları
export const sampleHealthAlerts: HealthAlert[] = [
  {
    id: 'alert-1',
    type: 'warning',
    title: 'Kalori Bütçesi Aşımı',
    description: 'Bu hafta hedef kalorinin %18 üzerinde tüketim yapıyorsunuz.',
    timestamp: '2024-03-15T09:30:00Z',
    dismissed: false,
  },
  {
    id: 'alert-2',
    type: 'info',
    title: 'İlaç Hatırlatması',
    description: 'Omega-3 takviyenizin bitimi yaklaştı. Yenisini temin edin.',
    timestamp: '2024-03-14T20:00:00Z',
    dismissed: false,
  },
];

// Koç özeti
export const sampleCoachSummary: CoachSummary = {
  lastCallDate: '2024-03-10T10:00:00Z',
  mood: 'positive',
  recommendations: [
    'Protein alımınızı artırın, kas gelişimi için önemli',
    'Su tüketiminizi günde en az 2.5L yapın',
    'Haftada 3 kez kardio egzersizi ekleyin',
  ],
};