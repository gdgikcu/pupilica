export type DoseForm = "tablet"|"kapsül"|"damla"|"şurup"|"sprey"|"enjeksiyon"|"diğer";

export interface MedSchedule { times: string[]; frequency: "günde 1"|"günde 2"|"günde 3"|"haftada 1"|"gerektikçe"; }
export interface Medication {
    id: string; name: string; form: DoseForm; strength: string; dose: string;
    schedule: MedSchedule; startDate?: string; endDate?: string; notes?: string;
    prescribingDoctor?: string; active: boolean; tags?: string[];
}

export interface PantryItem {
    id: string;
    name: string;
    amount: number;
    unit: "adet"|"g"|"kg"|"ml"|"L"|"paket";
    category: "Sebze"|"Et"|"Süt"|"Kuru Gıda"|"Baharat"|"Diğer";
    updatedAt: string; // ISO
}

