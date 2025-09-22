// UI-only kural motoru - ilaç etkileşim ve alerji uyarıları
import { Medication, AllergenType } from '@/types/health';

export interface MedicationAlert {
  type: 'allergy' | 'interaction' | 'timing';
  severity: 'low' | 'medium' | 'high';
  title: string;
  message: string;
}

// Basit alerjen eşleştirmesi
export function checkMedicationAllergies(
  medication: Medication,
  userAllergies: AllergenType[]
): MedicationAlert[] {
  const alerts: MedicationAlert[] = [];
  
  // Örnek: penisilin alerjisi kontrolü
  if (userAllergies.includes('fıstık') && 
      medication.name.toLowerCase().includes('penisilin')) {
    alerts.push({
      type: 'allergy',
      severity: 'high',
      title: 'Alerji Uyarısı',
      message: 'Penisilin alerjiniz bulunmaktadır. Doktorunuzla görüşün.'
    });
  }
  
  return alerts;
}

// Basit etkileşim kuralları (UI-only, tıbbi tavsiye değil)
export function checkMedicationInteractions(medications: Medication[]): MedicationAlert[] {
  const alerts: MedicationAlert[] = [];
  
  const nsaidMeds = medications.filter(med => 
    med.tags?.includes('ağrı kesici') || 
    med.name.toLowerCase().includes('ibuprofen') ||
    med.name.toLowerCase().includes('aspirin')
  );
  
  const bloodThinners = medications.filter(med =>
    med.tags?.includes('kan sulandırıcı')
  );
  
  // NSAID + kan sulandırıcı örnek uyarısı
  if (nsaidMeds.length > 0 && bloodThinners.length > 0) {
    alerts.push({
      type: 'interaction',
      severity: 'medium',
      title: 'Etkileşim Uyarısı',
      message: 'Ağrı kesici ve kan sulandırıcı birlikte kullanım için doktor onayı önerilir.'
    });
  }
  
  return alerts;
}

// Zamanlama çakışması kontrolü  
export function checkTimingConflicts(medications: Medication[]): MedicationAlert[] {
  const alerts: MedicationAlert[] = [];
  
  // Aynı saatte çok fazla ilaç uyarısı
  const timeMap = new Map<string, number>();
  
  medications.forEach(med => {
    med.schedule.times.forEach(time => {
      timeMap.set(time, (timeMap.get(time) || 0) + 1);
    });
  });
  
  for (const [time, count] of timeMap.entries()) {
    if (count > 3) {
      alerts.push({
        type: 'timing',
        severity: 'low',
        title: 'Zamanlama Uyarısı',
        message: `Saat ${time}'da ${count} ilaç planlanmış. Saatleri yaymayı düşünün.`
      });
    }
  }
  
  return alerts;
}