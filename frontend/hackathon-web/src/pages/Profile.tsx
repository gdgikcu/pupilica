// Profil sayfası - Kullanıcı bilgileri yönetimi (typed, lint-clean)
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Save,
  Calculator,
  Activity,
  Users,
  AlertTriangle,
  Plus,
  Pill,
} from "lucide-react";

import { Header } from "@/components/layout/Header.tsx";
import { SectionCard } from "@/components/profile/SectionCard.tsx";
import { LabResultModal } from "@/components/profile/LabResultModal.tsx";
import { ChipInput } from "@/components/common/ChipInput.tsx";

import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";

import { toast } from "@/hooks/use-toast.ts";

import {
  loadProfile,
  saveProfile,
  loadLabResults,
  calculateBMI,
  getBMICategory,
  calculateRecommendedCalories,
} from "@/lib/profile.ts";

import {
  ProfileData,
  LabResult,
  DIET_STYLES,
  FOOD_ALLERGIES,
  MEDICATION_ALLERGIES,
  HEALTH_TAGS,
} from "@/types/profile.ts";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";

const Profile: React.FC = () => {
  const [profile, setProfile] = useState<ProfileData>(loadProfile());
  const [labResults, setLabResults] = useState<LabResult[]>(loadLabResults());
  const [showLabModal, setShowLabModal] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // BMI ve kalori hesaplamaları
  const bmi =
    profile.weightKg && profile.heightCm
      ? calculateBMI(profile.weightKg, profile.heightCm)
      : null;
  const bmiCategory = bmi ? getBMICategory(bmi) : null;
  const recommendedCalories = calculateRecommendedCalories(profile);

  const handleProfileChange = <K extends keyof ProfileData>(
    field: K,
    value: ProfileData[K]
  ) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleSaveProfile = () => {
    if (saveProfile(profile)) {
      toast({
        title: "Profil kaydedildi",
        description: "Bilgileriniz başarıyla güncellendi.",
      });
      setHasChanges(false);
    } else {
      toast({
        title: "Hata",
        description: "Profil kaydedilirken bir hata oluştu.",
        variant: "destructive",
      });
    }
  };

  const handleApplyRecommendedCalories = () => {
    if (recommendedCalories > 0) {
      handleProfileChange("targetKcal", recommendedCalories);
    }
  };

  const handleLabResultAdded = () => {
    setLabResults(loadLabResults());
  };

  // Klavye kısayolu - Ctrl/Cmd+S ile kaydet
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === "s" || e.key === "S")) {
        e.preventDefault();
        if (hasChanges) handleSaveProfile();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasChanges]);

  return (
    <div className="min-h-screen bg-background">
      <Header title="Profilim" />

      {/* Sticky save bar */}
      {hasChanges && (
        <div className="sticky top-14 z-30 bg-primary/10 border-b border-border backdrop-blur">
          <div className="container max-w-screen-md mx-auto px-4 py-3 flex items-center justify-between">
            <p className="text-sm text-primary font-medium">
              Kaydedilmemiş değişiklikler var
            </p>
            <Button onClick={handleSaveProfile} size="sm" className="gap-2">
              <Save className="w-4 h-4" />
              Kaydet
            </Button>
          </div>
        </div>
      )}

      <main className="container max-w-screen-md mx-auto px-4 py-6 pb-[72px] space-y-6">
        {/* Grid: Mobile tek sütun, Desktop iki sütun */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sol sütun */}
          <div className="space-y-6">
            {/* Kimlik & Temel Bilgiler */}
            <SectionCard
              title="Kimlik & Temel Bilgiler"
              description="Temel kişisel bilgileriniz"
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Ad Soyad *</Label>
                  <Input
                    id="name"
                    value={profile.name || ""}
                    onChange={(e) =>
                      handleProfileChange("name", e.target.value)
                    }
                    placeholder="Adınızı giriniz"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sex">Cinsiyet</Label>
                    <Select
                      value={profile.sex || ""}
                      onValueChange={(value) =>
                        handleProfileChange(
                          "sex",
                          (value || undefined) as ProfileData["sex"]
                        )
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Seçiniz" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Erkek</SelectItem>
                        <SelectItem value="female">Kadın</SelectItem>
                        <SelectItem value="other">Diğer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="age">Yaş</Label>
                    <Input
                      id="age"
                      type="number"
                      min={1}
                      max={120}
                      value={profile.age ?? ""}
                      onChange={(e) =>
                        handleProfileChange(
                          "age",
                          e.target.value ? Number(e.target.value) : undefined
                        )
                      }
                      placeholder="25"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="height">Boy (cm)</Label>
                    <Input
                      id="height"
                      type="number"
                      min={100}
                      max={250}
                      value={profile.heightCm ?? ""}
                      onChange={(e) =>
                        handleProfileChange(
                          "heightCm",
                          e.target.value ? Number(e.target.value) : undefined
                        )
                      }
                      placeholder="175"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weight">Kilo (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      min={30}
                      max={300}
                      step={0.1}
                      value={profile.weightKg ?? ""}
                      onChange={(e) =>
                        handleProfileChange(
                          "weightKg",
                          e.target.value ? Number(e.target.value) : undefined
                        )
                      }
                      placeholder="70"
                    />
                  </div>
                </div>

                {/* BMI Gösterge */}
                {bmi && bmiCategory && (
                  <div className="bg-secondary/50 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        BMI: {bmi.toFixed(1)}
                      </span>
                      <Badge
                        variant={
                          bmiCategory.color === "green"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {bmiCategory.label}
                      </Badge>
                    </div>
                  </div>
                )}
              </div>
            </SectionCard>

            {/* Hedefler */}
            <SectionCard
              title="Hedefler"
              description="Sağlık ve beslenme hedefleriniz"
            >
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="targetWeight">Hedef Kilo (kg)</Label>
                    <Input
                      id="targetWeight"
                      type="number"
                      min={30}
                      max={300}
                      step={0.1}
                      value={profile.targetWeightKg ?? ""}
                      onChange={(e) =>
                        handleProfileChange(
                          "targetWeightKg",
                          e.target.value ? Number(e.target.value) : undefined
                        )
                      }
                      placeholder="65"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="activity">Aktivite</Label>
                    <Select
                      value={profile.activity || ""}
                      onValueChange={(value) =>
                        handleProfileChange(
                          "activity",
                          (value || undefined) as ProfileData["activity"]
                        )
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Seçiniz" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Düşük</SelectItem>
                        <SelectItem value="moderate">Orta</SelectItem>
                        <SelectItem value="high">Yüksek</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="targetKcal">Günlük Hedef Kalori</Label>
                  <div className="flex gap-2">
                    <Input
                      id="targetKcal"
                      type="number"
                      min={1000}
                      max={5000}
                      value={profile.targetKcal ?? ""}
                      onChange={(e) =>
                        handleProfileChange(
                          "targetKcal",
                          e.target.value ? Number(e.target.value) : undefined
                        )
                      }
                      placeholder="2000"
                      className="flex-1"
                    />
                    {recommendedCalories > 0 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleApplyRecommendedCalories}
                        className="gap-2 whitespace-nowrap"
                      >
                        <Calculator className="w-4 h-4" />
                        Önerilen ({recommendedCalories})
                      </Button>
                    )}
                  </div>
                  {recommendedCalories > 0 && (
                    <p className="text-xs text-muted-foreground">
                      Yaş, cinsiyet, boy/kilo ve aktivite seviyenize göre
                      önerilen: {recommendedCalories} kcal
                    </p>
                  )}
                </div>
              </div>
            </SectionCard>
          </div>

          {/* Sağ sütun */}
          <div className="space-y-6">
            {/* Beslenme Tercihleri */}
            <SectionCard
              title="Beslenme Tercihleri"
              description="Diyet tarzınız ve tercihleriniz"
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Beslenme Stili</Label>
                  <ChipInput
                    value={profile.dietStyles ?? []}
                    onChange={(value) =>
                      handleProfileChange("dietStyles", value)
                    }
                    suggestions={DIET_STYLES}
                    placeholder="Diyet tarzınızı seçin veya yazın"
                    maxItems={5}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Gıda Alerjileri</Label>
                  <ChipInput
                    value={profile.foodAllergies ?? []}
                    onChange={(value) =>
                      handleProfileChange("foodAllergies", value)
                    }
                    suggestions={FOOD_ALLERGIES}
                    placeholder="Alerjilerinizi seçin veya yazın"
                  />
                </div>
              </div>
            </SectionCard>

            {/* Sağlık Bilgileri */}
            <SectionCard
              title="Sağlık Bilgileri"
              description="İlaç alerjileri ve sağlık durumu"
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>İlaç Alerjileri</Label>
                  <ChipInput
                    value={profile.medicationAllergies ?? []}
                    onChange={(value) =>
                      handleProfileChange("medicationAllergies", value)
                    }
                    suggestions={MEDICATION_ALLERGIES}
                    placeholder="İlaç alerjilerinizi yazın"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Sağlık Etiketleri</Label>
                  <ChipInput
                    value={profile.healthTags ?? []}
                    onChange={(value) =>
                      handleProfileChange("healthTags", value)
                    }
                    suggestions={HEALTH_TAGS}
                    placeholder="Sağlık durumunuzu belirtin"
                  />
                  <p className="text-xs text-muted-foreground">
                    Bu bilgiler ilaç etkileşim uyarıları için kullanılır.
                  </p>
                </div>
              </div>
            </SectionCard>
          </div>
        </div>

        {/* Laboratuvar Sonuçları */}
        <SectionCard
          title="Laboratuvar Sonuçları"
          description={`${labResults.length} adet sonuç kaydedildi`}
          action={
            <Button
              onClick={() => setShowLabModal(true)}
              size="sm"
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              Yeni Sonuç
            </Button>
          }
        >
          {labResults.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
              <p>Henüz lab sonucunuz bulunmamaktadır.</p>
              <p className="text-sm mt-1">
                İlk sonucunuzu eklemek için yukarıdaki butonu kullanın.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {labResults.slice(-6).map((result: LabResult) => {
                const isNormal = result.normalRange
                  ? result.value >= result.normalRange[0] &&
                    result.value <= result.normalRange[1]
                  : true;

                return (
                  <div
                    key={result.id}
                    className="bg-secondary/50 rounded-lg p-3"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm">{result.testName}</h4>
                      <Badge
                        variant={isNormal ? "default" : "destructive"}
                        className="text-xs"
                      >
                        {isNormal ? "Normal" : "Dikkat"}
                      </Badge>
                    </div>
                    <div className="text-lg font-semibold">
                      {result.value} {result.unit}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(result.date).toLocaleDateString("tr-TR")}
                    </div>
                    {result.normalRange && (
                      <div className="text-xs text-muted-foreground mt-1">
                        Normal: {result.normalRange[0]}-{result.normalRange[1]}{" "}
                        {result.unit}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </SectionCard>

        {/* Hızlı Erişim */}
        <SectionCard
          title="Hızlı Erişim"
          description="Diğer sayfalara hızlı geçiş"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            <Button
              variant="outline"
              asChild
              className="h-auto p-4 flex-col gap-2"
            >
              <Link to="/bmi">
                <Calculator className="w-8 h-8 text-primary" />
                <span>BMI Hesapla</span>
              </Link>
            </Button>

            <Button
              variant="outline"
              asChild
              className="h-auto p-4 flex-col gap-2"
            >
              <Link to="/drug-interactions">
                <Pill className="w-8 h-8 text-orange-600" />
                <span>İlaç Etkileşimi</span>
              </Link>
            </Button>

            <Button
              variant="outline"
              asChild
              className="h-auto p-4 flex-col gap-2"
            >
              <Link to="/digital-twin">
                <Activity className="w-8 h-8 text-primary" />
                <span>Dijital İkiz'i Gör</span>
              </Link>
            </Button>

            <Button
              variant="outline"
              asChild
              className="h-auto p-4 flex-col gap-2"
            >
              <Link to="/pantry-recipes">
                <Users className="w-8 h-8 text-accent" />
                <span>Kilerimden Tarif Öner</span>
              </Link>
            </Button>

            <Button
              variant="outline"
              asChild
              className="h-auto p-4 flex-col gap-2"
            >
              <Link to="/medications">
                <AlertTriangle className="w-8 h-8 text-primary" />
                <span>İlaçlarım</span>
              </Link>
            </Button>
          </div>
        </SectionCard>

        {/* Gizlilik Bilgisi */}
        <Card className="card-modern bg-secondary/20">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">
                  Gizlilik & Veri Güvenliği
                </p>
                <p>
                  Tüm sağlık verileriniz yalnızca cihazınızda (tarayıcı
                  hafızası) saklanır. Verileriniz hiçbir sunucuya gönderilmez ve
                  başka kişilerle paylaşılmaz.
                </p>
                <p className="mt-2">
                  Bu uygulama yalnızca takip amaçlıdır ve tıbbi tavsiye niteliği
                  taşımaz. Sağlık kararlarınız için mutlaka doktorunuza danışın.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Lab Result Modal */}
      <LabResultModal
        open={showLabModal}
        onOpenChange={setShowLabModal}
        onResultAdded={handleLabResultAdded}
      />
    </div>
  );
};

export default Profile;
