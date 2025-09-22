// Ana header bileşeni - avatar menüsü ile
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, 
  Activity, 
  Palette, 
  Download, 
  RotateCcw,
  LogOut,
  Settings
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useTheme } from 'next-themes';
import { toast } from '@/hooks/use-toast';
import { loadProfile, exportAllData, resetAllData } from '@/lib/profile';

interface HeaderProps {
  title?: string;
  showAvatar?: boolean;
}

export function Header({ title, showAvatar = true }: HeaderProps) {
  const [showResetDialog, setShowResetDialog] = useState(false);
  const { theme, setTheme } = useTheme();
  const profile = loadProfile();

  const handleExportData = () => {
    try {
      const data = exportAllData();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `saglik-verilerim-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast({
        title: "Veriler dışa aktarıldı",
        description: "Sağlık verileriniz başarıyla indirildi."
      });
    } catch (error) {
      toast({
        title: "Hata",
        description: "Veriler dışa aktarılırken bir hata oluştu.",
        variant: "destructive"
      });
    }
  };

  const handleResetData = () => {
    try {
      resetAllData();
      setShowResetDialog(false);
      
      toast({
        title: "Veriler sıfırlandı",
        description: "Tüm verileriniz başarıyla silindi."
      });
      
      // Sayfayı yenile
      window.location.reload();
    } catch (error) {
      toast({
        title: "Hata", 
        description: "Veriler sıfırlanırken bir hata oluştu.",
        variant: "destructive"
      });
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const getInitials = (name: string) => {
    if (!name) return 'KU'; // Kullanıcı
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container max-w-screen-sm mx-auto px-4 h-14 flex items-center justify-between">
          {/* Logo/Title */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-health rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              {title && (
                <h1 className="text-health-lg">{title}</h1>
              )}
            </Link>
          </div>

          {/* Avatar Menu */}
          {showAvatar && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                      {getInitials(profile.name)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {profile.name || "Kullanıcı"}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      Sağlık takibi
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                
                <DropdownMenuItem asChild>
                  <Link to="/profile" className="flex items-center">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profilim</span>
                  </Link>
                </DropdownMenuItem>
                
                <DropdownMenuItem asChild>
                  <Link to="/digital-twin" className="flex items-center">
                    <Activity className="mr-2 h-4 w-4" />
                    <span>Dijital İkiz</span>
                  </Link>
                </DropdownMenuItem>
                
                <DropdownMenuItem asChild>
                  <Link to="/settings" className="flex items-center">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Ayarlar</span>
                  </Link>
                </DropdownMenuItem>
                
                <DropdownMenuSeparator />
                
                <DropdownMenuItem onClick={toggleTheme}>
                  <Palette className="mr-2 h-4 w-4" />
                  <span>Tema: {theme === 'dark' ? 'Koyu' : 'Açık'}</span>
                </DropdownMenuItem>
                
                <DropdownMenuItem onClick={handleExportData}>
                  <Download className="mr-2 h-4 w-4" />
                  <span>Verileri Dışa Aktar</span>
                </DropdownMenuItem>
                
                <DropdownMenuSeparator />
                
                <DropdownMenuItem 
                  onClick={() => setShowResetDialog(true)}
                  className="text-destructive focus:text-destructive"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  <span>Verileri Sıfırla</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </header>

      {/* Reset Confirmation Dialog */}
      <AlertDialog open={showResetDialog} onOpenChange={setShowResetDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Verileri Sıfırla</AlertDialogTitle>
            <AlertDialogDescription>
              Bu işlem tüm verilerinizi kalıcı olarak silecektir. Bu işlem geri alınamaz.
              <br /><br />
              Silinecek veriler:
              <ul className="list-disc list-inside mt-2 text-sm">
                <li>Profil bilgileri</li>
                <li>İlaç listesi</li>
                <li>Öğün planları</li>
                <li>Laboratuvar sonuçları</li>
                <li>Alışveriş listeleri</li>
                <li>Tüm tercihler</li>
              </ul>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>İptal</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleResetData}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Evet, Sıfırla
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}