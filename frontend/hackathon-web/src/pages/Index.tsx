import { PageLayout } from '@/components/layout/PageLayout.tsx';
import { SectionHeader } from '@/components/common/SectionHeader.tsx';
import { Button } from '@/components/ui/button.tsx';
import { Card, CardContent } from '@/components/ui/card.tsx';
import { Calendar, Brain, Pill, Utensils } from 'lucide-react'; // <-- Activity yerine Utensils
import { Link } from 'react-router-dom';

const Index = () => {
  return (
      <PageLayout>
        {/* Ana karşılama bölümü */}
        <div className="text-center mb-8">
          <div className="gradient-health rounded-3xl p-8 mb-6 text-white">
            <h1 className="text-2xl font-bold mb-2">Sağlığınızı Takip Edin</h1>
            <p className="text-white/90 text-sm leading-relaxed">
              Öğünlerinizi planlayın, sağlık durumunuzu takip edin,
              ilaçlarınızı düzenli alın
            </p>
          </div>
        </div>

        <SectionHeader
            title="Hızlı Erişim"
            description="En sık kullandığınız özellikler"
        />

        {/* Hızlı erişim kartları */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Link to="/plan">
            <Card className="card-modern hover:shadow-lg transition-all duration-200 cursor-pointer group">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-sm mb-1">Öğün Planı</h3>
                <p className="text-xs text-muted-foreground">Haftalık beslenme</p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/digital-twin">
            <Card className="card-modern hover:shadow-lg transition-all duration-200 cursor-pointer group">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/20 transition-colors">
                  <Brain className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-sm mb-1">Dijital İkiz</h3>
                <p className="text-xs text-muted-foreground">Sağlık özeti</p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/medications">
            <Card className="card-modern hover:shadow-lg transition-all duration-200 cursor-pointer group">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                  <Pill className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-sm mb-1">İlaçlarım</h3>
                <p className="text-xs text-muted-foreground">İlaç takibi</p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/pantry">
            <Card className="card-modern hover:shadow-lg transition-all duration-200 cursor-pointer group">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/20 transition-colors">
                  <Utensils className="w-6 h-6 text-accent" /> {/* <-- burada değişti */}
                </div>
                <h3 className="font-semibold text-sm mb-1">Kilerimden Tarif</h3>
                <p className="text-xs text-muted-foreground">Tarif öner</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Günün özeti */}
        <SectionHeader
            title="Bugün"
            description="Güncel durum ve hatırlatmalar"
        />

        <Card className="card-modern mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm">Kalori Hedefi</h3>
              <span className="text-xs text-primary font-medium">1.850 kcal</span>
            </div>
            <div className="w-full bg-secondary rounded-full h-2 mb-2">
              <div className="bg-primary h-2 rounded-full w-[65%]"></div>
            </div>
            <p className="text-xs text-muted-foreground">
              1.203 kcal tüketildi • 647 kcal kaldı
            </p>
          </CardContent>
        </Card>

        <Card className="card-modern">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm mb-1">Bugünkü İlaçlar</h3>
                <p className="text-xs text-muted-foreground">3 doz planlandı</p>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link to="/medications">Görüntüle</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </PageLayout>
  );
};

export default Index;
