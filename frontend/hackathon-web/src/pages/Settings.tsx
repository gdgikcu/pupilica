// Ayarlar Sayfası
import { PageLayout } from '@/components/layout/PageLayout.tsx';
import { SectionHeader } from '@/components/common/SectionHeader.tsx';
import { Card, CardContent } from '@/components/ui/card.tsx';
import { Button } from '@/components/ui/button.tsx';
import { Switch } from '@/components/ui/switch.tsx';
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Database, 
  HelpCircle,
  ExternalLink 
} from 'lucide-react';

const Settings = () => {
  return (
    <PageLayout>
      <SectionHeader 
        title="Ayarlar"
        description="Uygulamanızı kişiselleştirin"
      />

      <div className="space-y-6">
        {/* Profil */}
        <Card className="card-modern">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-sm">Profil Ayarları</h3>
                <p className="text-xs text-muted-foreground">Kişisel bilgilerinizi düzenleyin</p>
              </div>
              <Button variant="ghost" size="sm">
                <ExternalLink className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Bildirimler */}
        <Card className="card-modern">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <Bell className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Bildirimler</h3>
                <p className="text-xs text-muted-foreground">Hatırlatma ve uyarı ayarları</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">İlaç hatırlatmaları</span>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Öğün hatırlatmaları</span>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Sağlık uyarıları</span>
                <Switch defaultChecked />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tema */}
        <Card className="card-modern">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Palette className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-sm">Görünüm</h3>
                <p className="text-xs text-muted-foreground">Açık/koyu tema seçimi</p>
              </div>
              <Button variant="outline" size="sm">
                Sistem
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Veri ve Gizlilik */}
        <Card className="card-modern">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center">
                <Shield className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Veri ve Gizlilik</h3>
                <p className="text-xs text-muted-foreground">Verilerinizi yönetin</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Database className="w-4 h-4 mr-2" />
                Verileri Dışa Aktar
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start text-destructive">
                Tüm Verileri Sil
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Yardım */}
        <Card className="card-modern">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-sm">Yardım ve Destek</h3>
                <p className="text-xs text-muted-foreground">SSS, iletişim ve geri bildirim</p>
              </div>
              <Button variant="ghost" size="sm">
                <ExternalLink className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Uygulama Bilgisi */}
        <div className="text-center py-6">
          <p className="text-xs text-muted-foreground">
            Sağlık Uygulaması v1.0.0
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Tıbbi tavsiye amacıyla kullanılmamalıdır
          </p>
        </div>
      </div>
    </PageLayout>
  );
};

export default Settings;