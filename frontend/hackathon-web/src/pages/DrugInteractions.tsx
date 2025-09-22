import React, { useState } from "react";
import {
  Search,
  AlertTriangle,
  Info,
  Clock,
  Shield,
  Heart,
  Brain,
  Eye,
  Pill,
  ExternalLink,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { useDrugInteractions } from "@/lib/api/hooks";
import { DrugInteraction } from "@/lib/api/types";

const DrugInteractions: React.FC = () => {
  const [drugName, setDrugName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Query drug interactions when searchTerm is set
  const {
    data: interactionsData,
    isLoading,
    error,
    refetch,
  } = useDrugInteractions(searchTerm);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (drugName.trim()) {
      setSearchTerm(drugName.trim());
    }
  };

  const getSeverityInfo = (severity: DrugInteraction["severity"]) => {
    switch (severity) {
      case "minor":
        return {
          color: "bg-green-50 text-green-800 border-green-200",
          icon: <Info className="w-4 h-4" />,
          text: "Düşük Risk",
          description: "Genellikle güvenli, ancak takip edilmeli",
        };
      case "moderate":
        return {
          color: "bg-yellow-50 text-yellow-800 border-yellow-200",
          icon: <AlertTriangle className="w-4 h-4" />,
          text: "Orta Risk",
          description: "Dikkatli izleme gerekebilir",
        };
      case "major":
        return {
          color: "bg-orange-50 text-orange-800 border-orange-200",
          icon: <AlertTriangle className="w-4 h-4" />,
          text: "Yüksek Risk",
          description: "Doktor kontrolünde kullanılmalı",
        };
      case "contraindicated":
        return {
          color: "bg-red-50 text-red-800 border-red-200",
          icon: <AlertTriangle className="w-4 h-4" />,
          text: "Kullanılmamalı",
          description: "Bu ilaçlar birlikte alınmamalı",
        };
      default:
        return {
          color: "bg-gray-50 text-gray-800 border-gray-200",
          icon: <Info className="w-4 h-4" />,
          text: "Bilinmiyor",
          description: "Daha fazla bilgi için doktorunuza danışın",
        };
    }
  };

  const getActionAdvice = (severity: DrugInteraction["severity"]) => {
    switch (severity) {
      case "minor":
        return {
          title: "🟢 Ne Yapmalısınız?",
          advice:
            "Bu etkileşim genellikle hafiftir. İlaçlarınızı normal şekilde alabilirsiniz, ancak herhangi bir yan etki hissederseniz doktorunuza bildirin.",
        };
      case "moderate":
        return {
          title: "🟡 Ne Yapmalısınız?",
          advice:
            "Bu ilaçları birlikte alıyorsanız düzenli olarak kontrol olun. Dozlar ayarlanması gerekebilir. Yeni semptomlar fark ederseniz hemen doktorunuza başvurun.",
        };
      case "major":
        return {
          title: "🟠 Ne Yapmalısınız?",
          advice:
            "Bu ciddi bir etkileşimdir. Mutlaka doktorunuzla konuşun. İlaç dozları değiştirilmesi veya alternatif ilaçlar bulunması gerekebilir.",
        };
      case "contraindicated":
        return {
          title: "🔴 Ne Yapmalısınız?",
          advice:
            "Bu ilaçlar birlikte kullanılmamalıdır! Derhal doktorunuza başvurun ve alternatif tedavi seçeneklerini görüşün.",
        };
      default:
        return {
          title: "❓ Ne Yapmalısınız?",
          advice:
            "Bu etkileşim hakkında daha fazla bilgi için doktorunuza veya eczacınıza danışın.",
        };
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header title="İlaç Etkileşimleri" />

      <main className="container max-w-screen-lg mx-auto px-4 py-6 pb-[72px] space-y-6">
        {/* Search Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Pill className="w-5 h-5 text-primary" />
              İlaç Etkileşimi Sorgula
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="drugName">İlaç Adı</Label>
                <div className="flex gap-2">
                  <Input
                    id="drugName"
                    value={drugName}
                    onChange={(e) => setDrugName(e.target.value)}
                    placeholder="İlaç adını giriniz (örn: aspirin, paracetamol)"
                    className="flex-1"
                  />
                  <Button
                    type="submit"
                    disabled={!drugName.trim() || isLoading}
                  >
                    <Search className="w-4 h-4 mr-2" />
                    {isLoading ? "Sorgulanıyor..." : "Sorgula"}
                  </Button>
                </div>
              </div>
            </form>

            {/* Info Alert */}
            <Alert className="mt-4">
              <Info className="w-4 h-4" />
              <AlertDescription>
                İlaç adını Türkçe veya İngilizce olarak girebilirsiniz. Sonuçlar
                DrugBank ve FDA veri kaynaklarından alınmaktadır.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* Loading State */}
        {isLoading && searchTerm && (
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-48" />
            </CardHeader>
            <CardContent className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-20 w-full" />
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Error State */}
        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="w-4 h-4" />
            <AlertDescription>
              <strong>Hata:</strong> {error.message}
              {error.status && (
                <span className="block text-sm mt-1">
                  Hata Kodu: {error.status}
                </span>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => refetch()}
                className="mt-2"
              >
                Tekrar Dene
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Results Section */}
        {interactionsData?.data &&
          interactionsData.data.data?.drug_name &&
          searchTerm &&
          !isLoading && (
            <div className="space-y-6">
              {/* Summary Card */}
              <Card className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    {interactionsData.data.data.drug_name.toUpperCase()}{" "}
                    Güvenlik Raporu
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {interactionsData.data.data.interactions?.interactions
                          ?.length || 0}
                      </div>
                      <div className="text-sm text-blue-700">
                        Tespit Edilen Etkileşim
                      </div>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {interactionsData.data.data.interactions
                          ?.total_reports || 0}
                      </div>
                      <div className="text-sm text-green-700">
                        FDA Rapor Sayısı
                      </div>
                    </div>
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <div className="text-lg font-bold text-purple-600">
                        {interactionsData.data.data.interactions?.last_updated
                          ? new Date(
                              interactionsData.data.data.interactions.last_updated
                            ).toLocaleDateString("tr-TR")
                          : "Güncel"}
                      </div>
                      <div className="text-sm text-purple-700">
                        Son Güncelleme
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Interactions List */}
              {interactionsData.data.data.interactions?.interactions &&
              interactionsData.data.data.interactions.interactions.length >
                0 ? (
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-orange-500" />
                    İlaç Etkileşimleri ve Öneriler
                  </h3>

                  {interactionsData.data.data.interactions.interactions.map(
                    (interaction, index) => {
                      const severityInfo = getSeverityInfo(
                        interaction.severity
                      );
                      const actionAdvice = getActionAdvice(
                        interaction.severity
                      );

                      return (
                        <Card key={index} className="overflow-hidden">
                          <CardHeader className="pb-4">
                            <div className="flex items-start justify-between">
                              <div>
                                <CardTitle className="text-lg flex items-center gap-2">
                                  <Heart className="w-5 h-5 text-red-500" />
                                  {interaction.interacting_drug}
                                </CardTitle>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {interactionsData.data.data.drug_name} ile
                                  etkileşim
                                </p>
                              </div>
                              <Badge
                                className={`${severityInfo.color} flex items-center gap-1`}
                              >
                                {severityInfo.icon}
                                {severityInfo.text}
                              </Badge>
                            </div>
                          </CardHeader>

                          <CardContent className="space-y-4">
                            {/* Risk Level Explanation */}
                            <div
                              className={`p-4 rounded-lg ${severityInfo.color
                                .replace("text-", "bg-")
                                .replace("border-", "border-l-4 border-l-")}`}
                            >
                              <h4 className="font-medium mb-2">
                                Bu Etkileşim Ne Anlama Geliyor?
                              </h4>
                              <p className="text-sm">
                                {severityInfo.description}
                              </p>
                            </div>

                            {/* What You Should Know */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <h4 className="font-medium mb-2 flex items-center gap-2">
                                <Brain className="w-4 h-4" />
                                Bilmeniz Gerekenler
                              </h4>
                              <p className="text-sm text-gray-700">
                                {interaction.description}
                              </p>
                            </div>

                            {/* Action Advice */}
                            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-l-blue-500">
                              <h4 className="font-medium mb-2">
                                {actionAdvice.title}
                              </h4>
                              <p className="text-sm text-blue-800">
                                {actionAdvice.advice}
                              </p>
                            </div>

                            {/* Monitoring Info */}
                            {interaction.clinical_effect && (
                              <div className="bg-amber-50 p-4 rounded-lg border-l-4 border-l-amber-500">
                                <h4 className="font-medium mb-2 flex items-center gap-2">
                                  <Eye className="w-4 h-4" />
                                  İzleme Önerileri
                                </h4>
                                <p className="text-sm text-amber-800">
                                  {interaction.clinical_effect}
                                </p>
                              </div>
                            )}

                            <Separator />

                            {/* Source Info */}
                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <ExternalLink className="w-3 h-3" />
                                Kaynak:{" "}
                                {interactionsData.data.data.interactions
                                  ?.source || "FDA Open Data"}
                              </span>
                              <span>Güvenilir tıbbi kaynak</span>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    }
                  )}
                </div>
              ) : (
                /* No Interactions Found */
                <Card className="border-l-4 border-l-green-500">
                  <CardContent className="py-8 text-center">
                    <Shield className="w-16 h-16 mx-auto mb-4 text-green-500" />
                    <h3 className="text-lg font-semibold text-green-700 mb-2">
                      Harika Haber! 🎉
                    </h3>
                    <p className="text-green-600 mb-4">
                      <strong>{interactionsData.data.data.drug_name}</strong>{" "}
                      için bilinen önemli etkileşim bulunamadı.
                    </p>
                    <div className="bg-green-50 p-4 rounded-lg text-left">
                      <h4 className="font-medium text-green-800 mb-2">
                        Yine de Dikkat Edin:
                      </h4>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Bu sonuç %100 güvenli olduğu anlamına gelmez</li>
                        <li>• Yeni ilaç başlamadan önce doktorunuza danışın</li>
                        <li>
                          • Herhangi bir yan etki hissederseniz hemen başvurun
                        </li>
                        <li>
                          • Dozaj değişiklikleri için mutlaka doktor onayı alın
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

        {/* Enhanced Help Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Important Safety Tips */}
          <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
            <CardHeader>
              <CardTitle className="text-red-900 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Güvenlik İpuçları
              </CardTitle>
            </CardHeader>
            <CardContent className="text-red-800 space-y-3">
              <div className="space-y-2">
                <h4 className="font-medium">🚨 Acil Durumlar</h4>
                <p className="text-sm">
                  Nefes darlığı, şiddetli baş ağrısı, kalp çarpıntısı veya
                  alerjik reaksiyon belirtileri görürseniz derhal 112'yi arayın.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">💊 İlaç Alımı</h4>
                <p className="text-sm">
                  Yeni ilaç başlamadan, dozu değiştirmeden veya ilacı bırakmadan
                  önce mutlaka doktorunuza danışın.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">📋 Liste Tutun</h4>
                <p className="text-sm">
                  Aldığınız tüm ilaçların (reçeteli, reçetesiz, bitkisel)
                  listesini her zaman yanınızda bulundurun.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* What To Do Next */}
          <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-900 flex items-center gap-2">
                <Heart className="w-5 h-5" />
                Sonraki Adımlar
              </CardTitle>
            </CardHeader>
            <CardContent className="text-blue-800 space-y-3">
              <div className="space-y-2">
                <h4 className="font-medium">👩‍⚕️ Doktorunuzla Konuşun</h4>
                <p className="text-sm">
                  Bu sonuçları doktorunuzla paylaşın. Gerekirse dozaj ayarlaması
                  veya alternatif ilaçlar önerilebilir.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">💊 Eczacınıza Danışın</h4>
                <p className="text-sm">
                  Eczacınız ilaç etkileşimleri konusunda size praktik öneriler
                  verebilir.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">📱 Düzenli Kontrol</h4>
                <p className="text-sm">
                  Yeni ilaç eklediğinizde bu sayfayı tekrar kontrol edin ve
                  güncel kalın.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Data Source Disclaimer */}
        <Card className="bg-gray-50 border-gray-200">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-gray-600">
                <p className="font-medium text-gray-800 mb-2">
                  Veri Kaynağı ve Sorumluluk
                </p>
                <p className="mb-2">
                  Bu bilgiler FDA (Amerikan Gıda ve İlaç Dairesi) açık veri
                  kaynağından alınmaktadır ve yalnızca bilgilendirme amaçlıdır.{" "}
                  <strong>Tıbbi tavsiye yerine geçmez.</strong>
                </p>
                <p>
                  Sağlığınızla ilgili tüm kararları mutlaka sağlık
                  uzmanlarınızla birlikte alın. Bu uygulama sadece farkındalık
                  yaratmak için tasarlanmıştır.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default DrugInteractions;
