// src/lib/medToday.ts
import { getJSON, setJSON } from "./storage";

const TAKEN_KEY = "hm.med.taken.v1"; // günlük doz işaretleri burada tutulur

type TakenIndex = Record<
    string, // "YYYY-MM-DD"
    Record<string, string[]> // medId -> ["08:00", "12:30", ...]
>;

// Yerel güne göre "YYYY-MM-DD"
export function todayISO(): string {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
}

// "8:00" -> "08:00", "08:00:00" -> "08:00"
function normTime(t: string): string {
    const x = String(t).trim();
    if (/^\d:\d{2}$/.test(x)) return `0${x}`;
    if (/^\d{2}:\d{2}(:\d{2})?$/.test(x)) return x.slice(0, 5);
    return x; // olduğu gibi bırak (yine de çoğu durumda 08:00)
}

export function isTaken(medId: string, time: string, date = todayISO()): boolean {
    const db = getJSON<TakenIndex>(TAKEN_KEY, {});
    const arr = db[date]?.[medId] ?? [];
    return arr.includes(normTime(time));
}

export function toggleTaken(medId: string, time: string, date = todayISO()): void {
    const db = getJSON<TakenIndex>(TAKEN_KEY, {});
    const t = normTime(time);

    const day = db[date] ?? {};
    const current = new Set(day[medId] ?? []);
    if (current.has(t)) current.delete(t);
    else current.add(t);

    day[medId] = Array.from(current);
    db[date] = day;
    setJSON(TAKEN_KEY, db);
}

// (İsteğe bağlı) bugünkü tüm işaretleri temizlemek için:
export function clearTodayTaken(date = todayISO()): void {
    const db = getJSON<TakenIndex>(TAKEN_KEY, {});
    delete db[date];
    setJSON(TAKEN_KEY, db);
}
