// Öğün Slot Kartı - DnD destekli
import { MealItem } from '@/types/health';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Clock, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Chip } from '@/components/common/Chip';
import { MealSlotMenu } from './MealSlotMenu';

interface MealSlotCardProps {
  meal?: MealItem;
  isEmpty?: boolean;
  onAddMeal?: () => void;
  onRemove?: () => void;
  onEdit?: () => void;
  className?: string;
}

export function MealSlotCard({
  meal,
  isEmpty = false,
  onAddMeal,
  onRemove,
  onEdit,
  className,
}: MealSlotCardProps) {
  if (isEmpty) {
    return (
      <Card className={cn('card-modern border-dashed border-2 border-muted-foreground/20', className)}>
        <CardContent className="p-4">
          <Button 
            variant="ghost" 
            className="w-full h-20 text-muted-foreground hover:text-foreground hover:bg-muted/50 flex flex-col gap-2"
            onClick={onAddMeal}
          >
            <Plus className="w-6 h-6" />
            <span className="text-xs">Öğün Ekle</span>
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!meal) return null;

  return (
    <Card className={cn('card-modern hover:shadow-md transition-all duration-150', className)}>
      <CardContent className="p-4">
        <div className="flex gap-3">
          {/* Sol: Thumbnail */}
          <div className="w-14 h-14 bg-gradient-soft rounded-lg flex-shrink-0 flex items-center justify-center">
            {meal.image ? (
              <img 
                src={meal.image} 
                alt={meal.name}
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <Zap className="w-6 h-6 text-muted-foreground" />
            )}
          </div>

          {/* Orta: İçerik */}
          <div className="flex-1 min-w-0">
            <h3 className="text-health-sm font-semibold text-foreground mb-1 line-clamp-2">
              {meal.name}
            </h3>
            
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs text-primary font-medium">
                {meal.calories} kcal
              </span>
              {meal.prepTime && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {meal.prepTime} dk
                </div>
              )}
            </div>

            {/* Etiketler */}
            {meal.tags && meal.tags.length > 0 && (
              <div className="flex gap-1 flex-wrap">
                {meal.tags.slice(0, 2).map((tag) => (
                  <Chip key={tag} size="sm" variant="outline" className="text-[10px] px-2 py-0.5">
                    {tag.replace('_', ' ')}
                  </Chip>
                ))}
                {meal.tags.length > 2 && (
                  <span className="text-[10px] text-muted-foreground">+{meal.tags.length - 2}</span>
                )}
              </div>
            )}
          </div>

          {/* Sağ: Menü */}
          <div className="flex-shrink-0">
            <MealSlotMenu 
              meal={meal}
              onEdit={onEdit}
              onRemove={onRemove}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}