// Ana Sayfa Layout Bileşeni
import React from 'react';
import { cn } from '@/lib/utils';
import { BottomNavigation } from './BottomNavigation';
import { Header } from './Header';

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
  hasBottomNav?: boolean;
  title?: string;
  showHeader?: boolean;
}

export function PageLayout({ 
  children, 
  className, 
  hasBottomNav = true, 
  title,
  showHeader = false 
}: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      {showHeader && <Header title={title} />}
      <main
        className={cn(
          'container max-w-screen-sm mx-auto px-4',
          showHeader ? 'py-6' : 'py-6',
          hasBottomNav && 'pb-[72px]', // Alt navigasyon için boşluk
          className
        )}
      >
        {children}
      </main>
      {hasBottomNav && <BottomNavigation />}
    </div>
  );
}