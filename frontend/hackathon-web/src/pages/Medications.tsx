// İlaçlar Sayfası - CRUD + hatırlatma + uyarılar
import React, { useEffect, useMemo, useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout.tsx";
import { SectionHeader } from "@/components/common/SectionHeader.tsx";
import { Chip } from "@/components/common/Chip.tsx";
import { Card, CardContent, CardHeader } from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { isTaken, toggleTaken, todayISO } from "@/lib/medToday";
import {
  Plus,
  Search,
  MoreVertical,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Pill,
  Edit2,
  Power,
  Trash2,
} from "lucide-react";
import { Medication } from "@/types/health.ts";
import { sampleMedications, sampleHealthProfile } from "@/data/seedData.ts";
import { getStoredData, setStoredData, STORAGE_KEYS } from "@/lib/storage.ts";
import {
  checkMedicationAllergies,
  checkMedicationInteractions,
  checkTimingConflicts,
} from "@/lib/rules.ts";
import { searchMatch } from "@/lib/normalize-tr.ts";
import { cn } from "@/lib/utils.ts";
import { MedicationForm } from "@/components/medications/MedicationForm.tsx";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu.tsx";

const filterChips = [
  { id: "active", label: "Aktif", color: "primary" },
  { id: "morning", label: "Sabah", color: "secondary" },
  { id: "noon", label: "Öğle", color: "secondary" },
  { id: "evening", label: "Akşam", color: "secondary" },
  { id: "asNeeded", label: "Gerektikçe", color: "secondary" },
];

type RuleAlert = { title: string; message: string };

const Medications = () => {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilters, setActiveFilters] = useState<string[]>(["active"]);
  const [profile] = useState(sampleHealthProfile);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMedication, setEditingMedication] = useState<Medication | undefined>();

  // re-render tetikleyici (chip toggle localStorage'a yazıldığı için)
  const [version, setVersion] = useState(0);
  const today = todayISO();

  // İlaçları yükle
  useEffect(() => {
    const stored = getStoredData(STORAGE_KEYS.MEDICATIONS, sampleMedications);
    setMedications(stored);
  }, []);

  // İlaç güncellemelerini kaydet
  const updateMedications = (newMedications: Medication[]) => {
    setMedications(newMedications);
    setStoredData(STORAGE_KEYS.MEDICATIONS, newMedications);
  };

  // Filtre toggle
  const toggleFilter = (filterId: string) => {
    setActiveFilters((prev) =>
        prev.includes(filterId) ? prev.filter((id) => id !== filterId) : [...prev, filterId],
    );
  };

  // İlaçları filtrele ve ara
  const filteredMedications = useMemo(
      () =>
          medications.filter((med) => {
            if (searchTerm && !searchMatch(searchTerm, med.name)) return false;
            if (activeFilters.includes("active") && !med.active) return false;
            if (activeFilters.includes("morning") && !med.schedule.times.some((t) => t < "12:00"))
              return false;
            if (
                activeFilters.includes("noon") &&
                !med.schedule.times.some((t) => t >= "12:00" && t < "18:00")
            )
              return false;
            if (activeFilters.includes("evening") && !med.schedule.times.some((t) => t >= "18:00"))
              return false;
            if (activeFilters.includes("asNeeded") && med.schedule.frequency !== "gerektikçe")
              return false;
            return true;
          }),
      [medications, searchTerm, activeFilters],
  );

  // Bugün alınacak dozlar
  const todayDoses = useMemo(() => {
    const doses: { time: string; medication: Medication; taken: boolean }[] = [];
    medications
        .filter((m) => m.active)
        .forEach((m) =>
            m.schedule.times.forEach((time) =>
                doses.push({
                  time,
                  medication: m,
                  taken: isTaken(m.id, time, today),
                }),
            ),
        );
    return doses.sort((a, b) => a.time.localeCompare(b.time));
  }, [medications, today, version]);

  const completedDoses = todayDoses.filter((d) => d.taken).length;

  // Uyarılar
  const alerts = useMemo<RuleAlert[]>(() => {
    const activeMeds = medications.filter((m) => m.active);
    const all: RuleAlert[] = [];
    activeMeds.forEach((m) => {
      const allergies = checkMedicationAllergies(m, profile.allergies);
      all.push(...allergies);
    });
    all.push(...checkMedicationInteractions(activeMeds));
    all.push(...checkTimingConflicts(activeMeds));
    return all;
  }, [medications, profile.allergies]);

  // İlaç durumunu değiştir
  const toggleMedicationStatus = (id: string) => {
    const updated = medications.map((med) => (med.id === id ? { ...med, active: !med.active } : med));
    updateMedications(updated);
  };

  // İlaç sil
  const removeMedication = (id: string) => {
    const updated = medications.filter((med) => med.id !== id);
    updateMedications(updated);
  };

  // Yeni ilaç ekle
  const addMedication = (medicationData: Omit<Medication, "id">) => {
    const newMedication: Medication = { ...medicationData, id: Date.now().toString() };
    updateMedications([...medications, newMedication]);
  };

  // İlaç düzenle
  const editMedication = (medicationData: Omit<Medication, "id">) => {
    if (!editingMedication) return;
    const updated = medications.map((med) =>
        med.id === editingMedication.id ? { ...medicationData, id: editingMedication.id } : med,
    );
    updateMedications(updated);
    setEditingMedication(undefined);
  };

  // Chip toggle (tekil saat)
  function onToggleChip(
      e: React.MouseEvent<HTMLButtonElement>,
      medId: string,
      time: string,
      active: boolean,
  ) {
    e.stopPropagation();
    e.preventDefault();
    if (!active) return;
    toggleTaken(medId, time, today);
    setVersion((v) => v + 1);
  }

  // Form işlemleri
  const handleFormSubmit = (medicationData: Omit<Medication, "id">) => {
    if (editingMedication) editMedication(medicationData);
    else addMedication(medicationData);
    setIsFormOpen(false);
  };

  const handleEdit = (medication: Medication) => {
    setEditingMedication(medication);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingMedication(undefined);
  };

  return (
      <PageLayout>
        <SectionHeader
            title="İlaçlarım"
            description={`${medications.filter((med) => med.active).length} aktif ilaç`}
            action={
              <Button size="sm" className="gap-2" onClick={() => setIsFormOpen(true)}>
                <Plus className="w-4 h-4" />
                Yeni İlaç
              </Button>
            }
        />

        {/* Bugün widget */}
        <Card className="card-modern mb-6 bg-gradient-soft">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-sm">Bugün</h3>
              </div>
              <span className="text-xs text-muted-foreground">
              {completedDoses}/{todayDoses.length} doz alındı
            </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {todayDoses.slice(0, 4).map((dose) => (
                  <button
                      key={`${dose.medication.id}-${dose.time}`}
                      onClick={(e) => onToggleChip(e, dose.medication.id, dose.time, dose.medication.active)}
                      disabled={!dose.medication.active}
                      className={cn(
                          "flex items-center gap-2 p-2 rounded-lg bg-card/50 text-left",
                          dose.medication.active
                              ? "hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
                              : "opacity-50 cursor-not-allowed",
                      )}
                      aria-pressed={dose.taken}
                  >
                    <div
                        className={cn(
                            "w-4 h-4 rounded-full flex items-center justify-center",
                            dose.taken ? "bg-green-500" : "bg-gray-300",
                        )}
                    >
                      {dose.taken && <CheckCircle2 className="w-3 h-3 text-white" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-medium truncate">{dose.time}</div>
                      <div className="text-[10px] text-muted-foreground truncate">{dose.medication.name}</div>
                    </div>
                  </button>
              ))}
            </div>

            {todayDoses.length > 4 && (
                <p className="text-xs text-muted-foreground text-center mt-2">
                  +{todayDoses.length - 4} doz daha
                </p>
            )}
          </CardContent>
        </Card>

        {/* Uyarılar */}
        {alerts.length > 0 && (
            <Card className="card-modern mb-6 border-amber-200 bg-amber-50/50 dark:border-amber-800 dark:bg-amber-900/20">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  <h3 className="text-health-sm font-semibold">Uyarılar</h3>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  {alerts.slice(0, 2).map((alert, index) => (
                      <div key={index} className="text-xs">
                        <div className="font-medium text-amber-800 dark:text-amber-200">{alert.title}</div>
                        <div className="text-amber-700 dark:text-amber-300">{alert.message}</div>
                      </div>
                  ))}
                  {alerts.length > 2 && (
                      <p className="text-xs text-amber-600">+{alerts.length - 2} uyarı daha</p>
                  )}
                </div>
              </CardContent>
            </Card>
        )}

        {/* Arama ve filtreler */}
        <div className="space-y-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
                placeholder="İlaç ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
            {filterChips.map((chip) => (
                <Chip
                    key={chip.id}
                    pressed={activeFilters.includes(chip.id)}
                    variant={activeFilters.includes(chip.id) ? "selected" : "default"}
                    onClick={() => toggleFilter(chip.id)}
                    className="flex-shrink-0"
                >
                  {chip.label}
                </Chip>
            ))}
          </div>
        </div>

        {/* İlaç listesi */}
        <div className="space-y-3">
          {filteredMedications.map((medication) => (
              <Card key={medication.id} className="card-modern">
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    {/* Sol: form etiketi */}
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <div className="text-xs font-medium text-primary uppercase">
                        {medication.form.slice(0, 3)}
                      </div>
                    </div>

                    {/* Orta: İçerik */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-sm line-clamp-1">{medication.name}</h3>
                        <Badge
                            variant={medication.active ? "default" : "secondary"}
                            className="text-xs ml-2 flex-shrink-0"
                        >
                          {medication.active ? "Aktif" : "Pasif"}
                        </Badge>
                      </div>

                      <div className="text-xs text-muted-foreground mb-2">
                        {medication.dose} • {medication.strength} • {medication.schedule.frequency}
                      </div>

                      {/* Zamanlar (TIKLANABİLİR CHIP'LER) */}
                      {medication.schedule.times.length > 0 && (
                          <div className="flex gap-1 flex-wrap mb-2">
                            {medication.schedule.times.map((time) => {
                              const taken = isTaken(medication.id, time, today);
                              return (
                                  <button
                                      key={time}
                                      onClick={(e) => onToggleChip(e, medication.id, time, medication.active)}
                                      className={cn(
                                          "px-2 py-1 rounded-full border text-xs inline-flex items-center gap-1",
                                          medication.active
                                              ? taken
                                                  ? "bg-green-600/10 border-green-600"
                                                  : "hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                              : "opacity-50 pointer-events-none",
                                      )}
                                      aria-pressed={taken}
                                      aria-label={`${time} dozu ${taken ? "alındı" : "alınmadı"}`}
                                  >
                                    <Clock className="w-3 h-3" />
                                    <span>{time}</span>
                                    {taken && <CheckCircle2 className="w-3 h-3" />}
                                  </button>
                              );
                            })}
                          </div>
                      )}

                      {/* Etiketler */}
                      {medication.tags && medication.tags.length > 0 && (
                          <div className="flex gap-1 flex-wrap">
                            {medication.tags.map((tag) => (
                                <Badge key={tag} variant="outline" className="text-[10px] px-1.5 py-0.5">
                                  {tag}
                                </Badge>
                            ))}
                          </div>
                      )}
                    </div>

                    {/* Sağ: Menü */}
                    <div className="flex-shrink-0">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(medication)} className="cursor-pointer">
                            <Edit2 className="w-4 h-4 mr-2" />
                            Düzenle
                          </DropdownMenuItem>
                          <DropdownMenuItem
                              onClick={() => toggleMedicationStatus(medication.id)}
                              className="cursor-pointer"
                          >
                            <Power className="w-4 h-4 mr-2" />
                            {medication.active ? "Pasifleştir" : "Aktifleştir"}
                          </DropdownMenuItem>
                          <DropdownMenuItem
                              onClick={() => removeMedication(medication.id)}
                              className="cursor-pointer text-destructive focus:text-destructive"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Sil
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>
          ))}

          {filteredMedications.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <Pill className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-sm">
                  {searchTerm ? "Arama kriterinize uygun ilaç bulunamadı" : "Henüz ilaç eklenmemiş"}
                </p>
              </div>
          )}
        </div>

        {/* Medication Form */}
        <MedicationForm
            isOpen={isFormOpen}
            onClose={handleCloseForm}
            onSubmit={handleFormSubmit}
            medication={editingMedication}
        />
      </PageLayout>
  );
};

export default Medications;
