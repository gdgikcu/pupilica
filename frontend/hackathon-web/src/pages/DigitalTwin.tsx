// Dijital İkiz Sayfası - Sağlık Özeti
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout.tsx';
import { SectionHeader } from '@/components/common/SectionHeader.tsx';
import { Card, CardContent, CardHeader } from '@/components/ui/card.tsx';
import { Badge } from '@/components/ui/badge.tsx';
import { Button } from '@/components/ui/button.tsx';
import { 
  User, 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  AlertTriangle, 
  Info,
  Calendar,
  Pill,
  CheckCircle2
} from 'lucide-react';
import { 
  sampleBiomarkers, 
  sampleHealthAlerts, 
  sampleCoachSummary
} from '@/data/seedData.ts';
import { loadProfile, loadLabResults, calculateBMI } from '@/lib/profile.ts';
import { getStoredData, STORAGE_KEYS } from '@/lib/storage.ts';
import { Medication } from '@/types/health.ts';
import { cn } from '@/lib/utils.ts';

const DigitalTwin = () => {
  const [profile] = useState(loadProfile());
  const [labResults] = useState(loadLabResults());
  const [biomarkers] = useState(sampleBiomarkers);
  const [alerts] = useState(sampleHealthAlerts.filter(alert => !alert.dismissed));
  const [coachSummary] = useState(sampleCoachSummary);
  const [medications] = useState(getStoredData<Medication[]>(STORAGE_KEYS.MEDICATIONS, []));
  
  const todayMedications = medications.filter(med => med.active && med.schedule.times.length > 0);

  // Bugün alınacak ilaç dozlarını hesapla
  const getTodayDoses = () => {
    const doses: { time: string; medication: string; taken: boolean }[] = [];
    todayMedications.forEach(med => {
      med.schedule.times.forEach(time => {
        doses.push({
          time,
          medication: med.name,
          taken: Math.random() > 0.5, // Rastgele simülasyon
        });
      });
    });
    return doses.sort((a, b) => a.time.localeCompare(b.time));
  };

  const todayDoses = getTodayDoses();
  const completedDoses = todayDoses.filter(dose => dose.taken).length;

  const getBMI = () => {
    if (!profile.heightCm || !profile.weightKg) return null;
    return calculateBMI(profile.weightKg, profile.heightCm);
  };

  const getMoodEmoji = (mood: string) => {
    switch (mood) {
      case 'positive': return '😊';
      case 'tense': return '😰';
      default: return '😐';
    }
  };

  return (
    <PageLayout>
      <SectionHeader 
        title="Dijital İkiz"
        description="Sağlık durumunuzun genel görünümü"
      />

      {/* Disclaimer */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 dark:bg-amber-900/20 dark:border-amber-800">
        <p className="text-xs text-amber-800 dark:text-amber-200">
          ⚠️ Bu bilgiler yalnızca genel takip amaçlıdır. Tıbbi karar almak için doktorunuza danışın.
        </p>
      </div>

      <div className="space-y-6">
        {/* Profil Kartı */}
        <Card className="card-modern">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-health rounded-full flex items-center justify-center text-white">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-health-lg">{profile.name}</h3>
                <p className="text-sm text-muted-foreground">{profile.age} yaş</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-semibold text-foreground">{profile.heightCm || '-'}</div>
                <div className="text-xs text-muted-foreground">cm</div>
              </div>
              <div>
                <div className="text-lg font-semibold text-foreground">{profile.weightKg || '-'}</div>
                <div className="text-xs text-muted-foreground">kg</div>
              </div>
              <div>
                <div className="text-lg font-semibold text-foreground">{getBMI() || '-'}</div>
                <div className="text-xs text-muted-foreground">BMI</div>
              </div>
            </div>
            
            <div className="mt-4 space-y-2">
              <div className="text-xs text-muted-foreground">Hedef Kalori</div>
              <div className="text-sm font-medium text-primary">
                {profile.targetKcal ? `${profile.targetKcal.toLocaleString()} kcal/gün` : 'Belirlenmedi'}
              </div>
            </div>

            {profile.dietStyles.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1">
                {profile.dietStyles.map(style => (
                  <Badge key={style} variant="secondary" className="text-xs">
                    {style}
                  </Badge>
                ))}
              </div>
            )}

            {profile.foodAllergies.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {profile.foodAllergies.map(allergy => (
                  <Badge key={allergy} variant="outline" className="text-xs">
                    🚫 {allergy}
                  </Badge>
                ))}
              </div>
            )}

            <div className="mt-4">
              <Button variant="outline" size="sm" asChild>
                <Link to="/profile">Profili Düzenle</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Biyobelirteç Trendleri */}
        <Card className="card-modern">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-health-lg">Laboratuvar Sonuçları</h3>
                <p className="text-sm text-muted-foreground">
                  {labResults.length} sonuç kaydedildi
                </p>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link to="/profile">Yeni Ekle</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {labResults.length === 0 ? (
              <div className="text-center py-6 text-muted-foreground">
                <Activity className="w-8 h-8 mx-auto mb-2 text-muted-foreground/50" />
                <p className="text-sm">Henüz lab sonucunuz bulunmamaktadır.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {labResults.slice(-5).map(result => {
                  const isNormal = result.normalRange ? 
                    result.value >= result.normalRange[0] && result.value <= result.normalRange[1] :
                    true;
                  
                  return (
                    <div key={result.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          'w-8 h-8 rounded-full flex items-center justify-center',
                          isNormal ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                        )}>
                          {isNormal ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                        </div>
                        <div>
                          <div className="font-medium text-sm">{result.testName}</div>
                          <div className="text-xs text-muted-foreground">
                            {result.value} {result.unit} • {new Date(result.date).toLocaleDateString('tr-TR')}
                          </div>
                        </div>
                      </div>
                      <Badge variant={isNormal ? 'default' : 'destructive'} className="text-xs">
                        {isNormal ? 'Normal' : 'Dikkat'}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Günlük Kalori Bütçesi */}
        <Card className="card-modern">
          <CardHeader>
            <h3 className="text-health-lg">Günlük Kalori Bütçesi</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Hedef</span>
                <span className="font-medium">
                  {profile.targetKcal ? `${profile.targetKcal} kcal` : 'Belirlenmedi'}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Planlanan</span>
                <span className="font-medium text-primary">1.203 kcal</span>
              </div>
              {profile.targetKcal && (
                <>
                  <div className="w-full bg-secondary rounded-full h-3">
                    <div className="bg-primary h-3 rounded-full w-[65%] relative">
                      <div className="absolute right-0 top-0 h-3 w-1 bg-accent rounded-r-full"></div>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground text-center">
                    %65 tamamlandı • {profile.targetKcal - 1203} kcal kaldı
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* İlaçlarım Kartı */}
        <Card className="card-modern">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-health-lg">İlaçlarım</h3>
                <p className="text-sm text-muted-foreground">
                  {todayMedications.length} aktif ilaç
                </p>
              </div>
              <Button variant="outline" size="sm" asChild>
                <a href="/medications">Tümünü Gör</a>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Bugün alınacaklar */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium">Bugün ({todayDoses.length} doz)</h4>
                <span className="text-xs text-muted-foreground">
                  {completedDoses}/{todayDoses.length} tamamlandı
                </span>
              </div>
              
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {todayDoses.map((dose, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={cn(
                      'w-5 h-5 rounded-full flex items-center justify-center',
                      dose.taken ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                    )}>
                      {dose.taken && <CheckCircle2 className="w-3 h-3" />}
                    </div>
                    <div className="flex-1 text-sm">
                      <div className="font-medium">{dose.time}</div>
                      <div className="text-xs text-muted-foreground">{dose.medication}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sağlık Uyarıları */}
        {alerts.length > 0 && (
          <Card className="card-modern">
            <CardHeader>
              <h3 className="text-health-lg">Sağlık Uyarıları</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.map(alert => (
                  <div key={alert.id} className="flex gap-3 p-3 rounded-xl bg-secondary/50">
                    <div className={cn(
                      'w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5',
                      alert.type === 'critical' ? 'bg-red-100 text-red-600' :
                      alert.type === 'warning' ? 'bg-amber-100 text-amber-600' :
                      'bg-blue-100 text-blue-600'
                    )}>
                      {alert.type === 'critical' || alert.type === 'warning' ? (
                        <AlertTriangle className="w-3 h-3" />
                      ) : (
                        <Info className="w-3 h-3" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm">{alert.title}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {alert.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Koç Özeti */}
        <Card className="card-modern">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="text-2xl">{getMoodEmoji(coachSummary.mood)}</div>
              <div>
                <h3 className="text-health-lg">Koç Özeti</h3>
                <p className="text-sm text-muted-foreground">
                  Son görüşme: {new Date(coachSummary.lastCallDate).toLocaleDateString('tr-TR')}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <h4 className="text-sm font-medium">Öneriler</h4>
              <ul className="space-y-2">
                {coachSummary.recommendations.map((rec, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
};

export default DigitalTwin;