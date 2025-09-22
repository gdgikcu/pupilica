// Öğün Slot Menü Bileşeni
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreVertical, Edit2, Trash2, ShoppingCart } from 'lucide-react';
import { MealItem } from '@/types/health';
import { getStoredData, setStoredData, STORAGE_KEYS } from '@/lib/storage';

interface MealSlotMenuProps {
  meal: MealItem;
  onEdit?: () => void;
  onRemove?: () => void;
}

export function MealSlotMenu({ meal, onEdit, onRemove }: MealSlotMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleAddToGrocery = () => {
    // Öğünün malzemelerini market listesine ekle
    const currentGrocery = getStoredData(STORAGE_KEYS.GROCERY, []);
    
    // Basit malzeme listesi simülasyonu (gerçek uygulamada tarifin malzemeleri olacak)
    const mealIngredients = [
      { name: `${meal.name} malzemeleri`, category: 'Diğer' }
    ];

    const newItems = mealIngredients.map(ingredient => ({
      id: Date.now().toString() + Math.random(),
      name: ingredient.name,
      quantity: '1',
      unit: 'portion',
      category: ingredient.category,
      completed: false,
      addedAt: new Date().toISOString(),
    }));

    setStoredData(STORAGE_KEYS.GROCERY, [...currentGrocery, ...newItems]);
    setIsOpen(false);
  };

  const handleEdit = () => {
    onEdit?.();
    setIsOpen(false);
  };

  const handleRemove = () => {
    onRemove?.();
    setIsOpen(false);
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <MoreVertical className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={handleEdit} className="cursor-pointer">
          <Edit2 className="w-4 h-4 mr-2" />
          Değiştir
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleAddToGrocery} className="cursor-pointer">
          <ShoppingCart className="w-4 h-4 mr-2" />
          Markete Ekle
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={handleRemove} 
          className="cursor-pointer text-destructive focus:text-destructive"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Kaldır
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}