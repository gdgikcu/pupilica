// Market Sayfası - Alışveriş Listesi
import { useState, useEffect } from 'react';
import { PageLayout } from '@/components/layout/PageLayout.tsx';
import { SectionHeader } from '@/components/common/SectionHeader.tsx';
import { Chip } from '@/components/common/Chip.tsx';
import { Card, CardContent, CardHeader } from '@/components/ui/card.tsx';
import { Button } from '@/components/ui/button.tsx';
import { Input } from '@/components/ui/input.tsx';
import { Textarea } from '@/components/ui/textarea.tsx';
import { Checkbox } from '@/components/ui/checkbox.tsx';
import { Badge } from '@/components/ui/badge.tsx';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog.tsx';
import { 
  Plus, 
  Search, 
  Share, 
  MoreVertical, 
  Trash2,
  ShoppingCart,
  SortAsc,
  Merge
} from 'lucide-react';
import { getStoredData, setStoredData, STORAGE_KEYS } from '@/lib/storage.ts';
import { searchMatch } from '@/lib/normalize-tr.ts';
import { cn } from '@/lib/utils.ts';

interface GroceryItem {
  id: string;
  name: string;
  quantity: string;
  unit: string;
  category: string;
  completed: boolean;
  addedAt: string;
}

const categories = [
  'Sebze & Meyve',
  'Et & Balık', 
  'Süt Ürünleri',
  'Tahıl & Baklagil',
  'Şarküteri',
  'Dondurulmuş',
  'Temizlik',
  'Diğer'
];

const sortOptions = [
  { id: 'alphabetic', label: 'Alfabetik' },
  { id: 'category', label: 'Kategoriye Göre' },
  { id: 'recent', label: 'En Yeni' },
];

const Market = () => {
  const [groceryList, setGroceryList] = useState<GroceryItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [sortBy, setSortBy] = useState('category');
  const [showCompleted, setShowCompleted] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  
  // Form state
  const [newItem, setNewItem] = useState({
    name: '',
    quantity: '',
    unit: '',
    category: 'Diğer'
  });

  // Load grocery list from localStorage
  useEffect(() => {
    const stored = getStoredData(STORAGE_KEYS.GROCERY, []);
    setGroceryList(stored);
  }, []);

  // Save to localStorage
  const updateGroceryList = (newList: GroceryItem[]) => {
    setGroceryList(newList);
    setStoredData(STORAGE_KEYS.GROCERY, newList);
  };

  // Add new item
  const addItem = () => {
    if (!newItem.name.trim()) return;

    const item: GroceryItem = {
      id: Date.now().toString(),
      name: newItem.name.trim(),
      quantity: newItem.quantity || '1',
      unit: newItem.unit || 'adet',
      category: newItem.category,
      completed: false,
      addedAt: new Date().toISOString(),
    };

    updateGroceryList([...groceryList, item]);
    setNewItem({ name: '', quantity: '', unit: '', category: 'Diğer' });
    setIsAddDialogOpen(false);
  };

  // Toggle completion
  const toggleItem = (id: string) => {
    const updated = groceryList.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    updateGroceryList(updated);
  };

  // Remove item
  const removeItem = (id: string) => {
    const updated = groceryList.filter(item => item.id !== id);
    updateGroceryList(updated);
  };

  // Filter and sort items
  const filteredAndSortedItems = groceryList
    .filter(item => {
      if (searchTerm && !searchMatch(searchTerm, item.name)) return false;
      if (selectedCategory && item.category !== selectedCategory) return false;
      if (!showCompleted && item.completed) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'alphabetic':
          return a.name.localeCompare(b.name, 'tr');
        case 'recent':
          return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
        case 'category':
        default:
          if (a.category !== b.category) {
            return a.category.localeCompare(b.category, 'tr');
          }
          return a.name.localeCompare(b.name, 'tr');
      }
    });

  // Group by category for display
  const groupedItems = filteredAndSortedItems.reduce((groups, item) => {
    const category = item.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(item);
    return groups;
  }, {} as Record<string, GroceryItem[]>);

  const completedCount = groceryList.filter(item => item.completed).length;
  const totalCount = groceryList.length;

  return (
    <PageLayout>
      <SectionHeader 
        title="Alışveriş Listesi"
        description={`${totalCount} ürün • ${completedCount} tamamlandı`}
        action={
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-2">
                <Plus className="w-4 h-4" />
                Ekle
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Yeni Ürün Ekle</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Ürün Adı</label>
                  <Input
                    value={newItem.name}
                    onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                    placeholder="Örn: Domates"
                    className="mt-1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium">Miktar</label>
                    <Input
                      value={newItem.quantity}
                      onChange={(e) => setNewItem({...newItem, quantity: e.target.value})}
                      placeholder="1"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Birim</label>
                    <Input
                      value={newItem.unit}
                      onChange={(e) => setNewItem({...newItem, unit: e.target.value})}
                      placeholder="kg"
                      className="mt-1"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Kategori</label>
                  <select 
                    value={newItem.category}
                    onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                    className="w-full mt-1 px-3 py-2 border border-border rounded-md bg-background"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button onClick={addItem} className="flex-1">
                    Ekle
                  </Button>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    İptal
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      {/* Progress Bar */}
      {totalCount > 0 && (
        <Card className="card-modern mb-6 bg-gradient-soft">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">İlerleme</span>
              <span className="text-xs text-muted-foreground">
                {completedCount}/{totalCount}
              </span>
            </div>
            <div className="w-full bg-secondary rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Controls */}
      <div className="space-y-4 mb-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Ürün ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          <Chip
            pressed={selectedCategory === ''}
            onClick={() => setSelectedCategory('')}
            className="flex-shrink-0"
          >
            Tümü
          </Chip>
          {categories.map(category => (
            <Chip
              key={category}
              pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className="flex-shrink-0"
            >
              {category}
            </Chip>
          ))}
        </div>

        {/* Sort and Options */}
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <SortAsc className="w-4 h-4" />
            {sortOptions.find(opt => opt.id === sortBy)?.label}
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Share className="w-4 h-4" />
            Paylaş
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setShowCompleted(!showCompleted)}
            className={cn(!showCompleted && "bg-muted")}
          >
            {showCompleted ? 'Tamamlananları Gizle' : 'Tümünü Göster'}
          </Button>
        </div>
      </div>

      {/* Items List */}
      <div className="space-y-4">
        {Object.keys(groupedItems).length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <ShoppingCart className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p className="text-sm">
              {searchTerm || selectedCategory ? 'Arama kriterinize uygun ürün bulunamadı' : 'Alışveriş listeniz boş'}
            </p>
          </div>
        ) : (
          Object.entries(groupedItems).map(([category, items]) => (
            <div key={category}>
              <h3 className="font-semibold text-sm text-muted-foreground mb-3 px-1">
                {category} ({items.length})
              </h3>
              <div className="space-y-2">
                {items.map(item => (
                  <Card key={item.id} className="card-modern">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Checkbox
                          checked={item.completed}
                          onCheckedChange={() => toggleItem(item.id)}
                          className="flex-shrink-0"
                        />
                        
                        <div className="flex-1 min-w-0">
                          <div className={cn(
                            "font-medium text-sm",
                            item.completed && "line-through text-muted-foreground"
                          )}>
                            {item.name}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {item.quantity} {item.unit}
                          </div>
                        </div>

                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </PageLayout>
  );
};

export default Market;