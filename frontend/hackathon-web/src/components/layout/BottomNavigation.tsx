// Alt Navigation - mobil öncelikli
import { Calendar, Brain, Pill, Home, Search, ShoppingCart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const navItems = [
  {
    name: 'Ana Sayfa',
    href: '/',
    icon: Home,
    label: 'Ana Sayfa',
  },
  {
    name: 'Plan',
    href: '/plan',
    icon: Calendar,
    label: 'Plan',
  },
  {
    name: 'Keşfet',
    href: '/pantry-recipes',
    icon: Search,
    label: 'Keşfet',
  },
  {
    name: 'Market',
    href: '/market',
    icon: ShoppingCart,
    label: 'Market',
  },
  {
    name: 'Dijital İkiz',
    href: '/digital-twin',
    icon: Brain,
    label: 'Dijital İkiz',
  },
  {
    name: 'İlaçlar',
    href: '/medications',
    icon: Pill,
    label: 'İlaçlar',
  },
];

export function BottomNavigation() {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-sm safe-area-pb">
      <div className="flex">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                'flex flex-1 flex-col items-center justify-center px-2 py-3 text-xs font-medium transition-all duration-150 ease-out min-h-[60px]',
                isActive
                  ? 'text-primary bg-primary/5'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              )}
            >
              <Icon 
                className={cn(
                  'h-5 w-5 mb-1 transition-transform duration-150',
                  isActive && 'scale-110'
                )}
              />
              <span className={cn(
                'text-[10px] leading-tight',
                isActive && 'font-semibold'
              )}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}