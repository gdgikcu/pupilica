// Öneri Sayfası - Sağlık önerisi alma
import React, { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Loader2,
  Lightbulb,
  Pill,
  Apple,
  AlertCircle,
  Heart,
  User,
  Activity,
  TestTube,
  Utensils,
} from "lucide-react";
import { useHealthSuggestion } from "@/lib/api/hooks";
import { SuggestRequest } from "@/lib/api/types";
import { toast } from "@/hooks/use-toast";

export default function Suggestion() {
  const [formData, setFormData] = useState<SuggestRequest>({
    age: 25,
    gender: "female",
    height: 165,
    weight: 60,
    symptoms: "",
    lab_results: "",
    drugs: "",
    fridge_contents: "",
  });

  const suggestionMutation = useHealthSuggestion({
    onSuccess: (response) => {
      toast({
        title: "Öneri alındı",
        description: "Sağlık önerileriniz başarıyla oluşturuldu.",
      });
    },
    onError: (error) => {
      toast({
        title: "Hata",
        description: `Öneri alınırken hata oluştu: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  const handleInputChange = (
    field: keyof SuggestRequest,
    value: string | number
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.symptoms.trim()) {
      toast({
        title: "Uyarı",
        description: "Lütfen en az bir semptom belirtin.",
        variant: "destructive",
      });
      return;
    }

    suggestionMutation.mutate(formData);
  };

  const isFormValid =
    formData.age > 0 &&
    formData.height > 0 &&
    formData.weight > 0 &&
    formData.symptoms.trim();

  return (
    <PageLayout>
      <SectionHeader
        title="Sağlık Önerisi"
        description="Kişiselleştirilmiş sağlık önerileri alın"
      />

      <div className="space-y-6">
        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Bilgilerinizi Girin
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Kişisel Bilgiler */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="age">Yaş</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) =>
                      handleInputChange("age", parseInt(e.target.value) || 0)
                    }
                    min="1"
                    max="120"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="gender">Cinsiyet</Label>
                  <select
                    id="gender"
                    className="w-full p-2 border rounded-md"
                    value={formData.gender}
                    onChange={(e) =>
                      handleInputChange("gender", e.target.value)
                    }
                    required
                  >
                    <option value="female">Kadın</option>
                    <option value="male">Erkek</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="height">Boy (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={formData.height}
                    onChange={(e) =>
                      handleInputChange(
                        "height",
                        parseFloat(e.target.value) || 0
                      )
                    }
                    min="50"
                    max="250"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="weight">Kilo (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    value={formData.weight}
                    onChange={(e) =>
                      handleInputChange(
                        "weight",
                        parseFloat(e.target.value) || 0
                      )
                    }
                    min="20"
                    max="300"
                    step="0.1"
                    required
                  />
                </div>
              </div>

              {/* Semptomlar */}
              <div>
                <Label htmlFor="symptoms" className="flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  Semptomlar *
                </Label>
                <Textarea
                  id="symptoms"
                  value={formData.symptoms}
                  onChange={(e) =>
                    handleInputChange("symptoms", e.target.value)
                  }
                  placeholder="Yaşadığınız semptomları detaylarıyla yazın (örn: baş ağrısı, yorgunluk, uyku problemi)"
                  rows={3}
                  required
                />
              </div>

              {/* Lab Sonuçları */}
              <div>
                <Label
                  htmlFor="lab_results"
                  className="flex items-center gap-2"
                >
                  <TestTube className="w-4 h-4" />
                  Laboratuvar Sonuçları
                </Label>
                <Textarea
                  id="lab_results"
                  value={formData.lab_results || ""}
                  onChange={(e) =>
                    handleInputChange("lab_results", e.target.value)
                  }
                  placeholder="Varsa son laboratuvar sonuçlarınızı yazın (örn: vitamin D eksikliği, düşük B12)"
                  rows={2}
                />
              </div>

              {/* İlaçlar */}
              <div>
                <Label htmlFor="drugs" className="flex items-center gap-2">
                  <Pill className="w-4 h-4" />
                  Kullandığınız İlaçlar
                </Label>
                <Textarea
                  id="drugs"
                  value={formData.drugs}
                  onChange={(e) => handleInputChange("drugs", e.target.value)}
                  placeholder="Şu anda kullandığınız ilaç, vitamin veya takviyeleri yazın"
                  rows={2}
                />
              </div>

              {/* Buzdolabı İçeriği */}
              <div>
                <Label
                  htmlFor="fridge_contents"
                  className="flex items-center gap-2"
                >
                  <Utensils className="w-4 h-4" />
                  Buzdolabınızdaki Yiyecekler
                </Label>
                <Textarea
                  id="fridge_contents"
                  value={formData.fridge_contents || ""}
                  onChange={(e) =>
                    handleInputChange("fridge_contents", e.target.value)
                  }
                  placeholder="Buzdolabınızda hangi yiyecekler var? (beslenme önerileri için)"
                  rows={2}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={!isFormValid || suggestionMutation.isPending}
              >
                {suggestionMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Öneri Hazırlanıyor...
                  </>
                ) : (
                  <>
                    <Lightbulb className="w-4 h-4 mr-2" />
                    Öneri Al
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Sonuçlar */}
        {suggestionMutation.data && suggestionMutation.data.data && (
          <div className="space-y-4">
            {/* Takviyeler */}
            {suggestionMutation.data.data.suggestion.supplements.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Pill className="w-5 h-5 text-blue-500" />
                    Önerilen Takviyeler
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {suggestionMutation.data.data.suggestion.supplements.map(
                      (supplement, index) => (
                        <div
                          key={index}
                          className="p-4 border rounded-lg space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold">{supplement.name}</h4>
                            <Badge variant="outline">{supplement.dosage}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            <strong>Süre:</strong> {supplement.duration}
                          </p>
                          {supplement.notes && (
                            <p className="text-sm text-orange-600">
                              <strong>Not:</strong> {supplement.notes}
                            </p>
                          )}
                        </div>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Beslenme Önerileri */}
            {suggestionMutation.data.data.suggestion.foods.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Apple className="w-5 h-5 text-green-500" />
                    Beslenme Önerileri
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {suggestionMutation.data.data.suggestion.foods.map(
                      (food, index) => (
                        <div
                          key={index}
                          className="p-4 border rounded-lg space-y-2"
                        >
                          <h4 className="font-semibold">{food.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {food.reason}
                          </p>
                          <p className="text-sm text-blue-600">
                            <strong>Sıklık:</strong> {food.frequency}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Genel Öneriler */}
            {suggestionMutation.data.data.suggestion.suggestions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="w-5 h-5 text-red-500" />
                    Genel Sağlık Önerileri
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {suggestionMutation.data.data.suggestion.suggestions.map(
                      (item, index) => (
                        <div
                          key={index}
                          className="p-4 border rounded-lg space-y-2"
                        >
                          <p className="font-medium">{item.suggestion}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.reason}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Hata Durumu */}
        {suggestionMutation.isError && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Hata:</strong> {suggestionMutation.error?.message}
              <br />
              <Button
                variant="outline"
                size="sm"
                className="mt-2"
                onClick={() => suggestionMutation.reset()}
              >
                Tekrar Dene
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Disclaimer */}
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-sm">
            <strong>Önemli Uyarı:</strong> Bu öneriler genel bilgi amaçlıdır.
            Herhangi bir sağlık sorununuz varsa mutlaka bir sağlık uzmanına
            danışın. İlaç değişikliği yapmadan önce doktorunuzla konuşun.
          </AlertDescription>
        </Alert>
      </div>
    </PageLayout>
  );
}
