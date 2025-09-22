// Gün Sekmeleri - mobil yatay kaydırma
import { format, addDays } from 'date-fns';
import { tr } from 'date-fns/locale';
import { cn } from '@/lib/utils';

interface DayTabsProps {
  selectedDay: number;
  onDaySelect: (dayIndex: number) => void;
  weekStart: Date;
}

const dayLabels = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

export function DayTabs({ selectedDay, onDaySelect, weekStart }: DayTabsProps) {
  return (
    <div className="flex overflow-x-auto scrollbar-hide gap-2 pb-2">
      {Array.from({ length: 7 }, (_, index) => {
        const date = addDays(weekStart, index);
        const isSelected = selectedDay === index;
        const isToday = format(date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
        
        return (
          <button
            key={index}
            onClick={() => onDaySelect(index)}
            className={cn(
              'flex-shrink-0 px-4 py-3 rounded-xl text-center transition-all duration-200 min-w-[64px] relative',
              isSelected
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-secondary/50 text-secondary-foreground hover:bg-secondary'
            )}
          >
            <div className="text-xs font-medium mb-1">
              {dayLabels[index]}
            </div>
            <div className={cn(
              'text-sm font-semibold',
              isToday && !isSelected && 'text-primary'
            )}>
              {format(date, 'd')}
            </div>
            
            {/* Bugün işaretleyicisi */}
            {isToday && !isSelected && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full"></div>
            )}
            
            {/* Seçili gün altı çizgisi animasyonu */}
            {isSelected && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-primary-foreground rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}