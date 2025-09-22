// Lab sonucu ekleme modalı
import React, { useState } from 'react';
import { Calendar, X } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { toast } from '@/hooks/use-toast';
import { addLabResult } from '@/lib/profile';
import { LAB_TESTS, LabResult } from '@/types/profile';
import { cn } from '@/lib/utils';

interface LabResultModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onResultAdded: () => void;
}

export function LabResultModal({ open, onOpenChange, onResultAdded }: LabResultModalProps) {
  const [formData, setFormData] = useState({
    testName: '',
    value: '',
    unit: '',
    date: new Date(),
    notes: '',
    fileName: '',
    fileSize: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedTest = LAB_TESTS.find(test => test.name === formData.testName);

  const handleTestChange = (testName: string) => {
    const test = LAB_TESTS.find(t => t.name === testName);
    setFormData(prev => ({
      ...prev,
      testName,
      unit: test?.unit || ''
    }));
    setErrors(prev => ({ ...prev, testName: '' }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // UI-only simülasyon
      setFormData(prev => ({
        ...prev,
        fileName: file.name,
        fileSize: (file.size / 1024).toFixed(1) + ' KB'
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.testName.trim()) {
      newErrors.testName = 'Test adı seçiniz';
    }
    if (!formData.value.trim()) {
      newErrors.value = 'Değer boş olamaz';
    } else if (isNaN(Number(formData.value))) {
      newErrors.value = 'Geçerli bir sayı giriniz';
    }
    if (!formData.unit.trim()) {
      newErrors.unit = 'Birim giriniz';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const result: Omit<LabResult, 'id'> = {
      testName: formData.testName,
      value: Number(formData.value),
      unit: formData.unit,
      date: formData.date.toISOString(),
      notes: formData.notes.trim() || undefined,
      normalRange: selectedTest?.normalRange
    };

    if (addLabResult(result)) {
      toast({
        title: "Lab sonucu eklendi",
        description: `${formData.testName} sonucunuz başarıyla kaydedildi.`
      });
      
      // Form'u sıfırla
      setFormData({
        testName: '',
        value: '',
        unit: '',
        date: new Date(),
        notes: '',
        fileName: '',
        fileSize: ''
      });
      setErrors({});
      
      onResultAdded();
      onOpenChange(false);
    } else {
      toast({
        title: "Hata",
        description: "Lab sonucu kaydedilirken bir hata oluştu.",
        variant: "destructive"
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Yeni Lab Sonucu Ekle</DialogTitle>
          <DialogDescription>
            Laboratuvar test sonucunuzu giriniz. Tüm veriler cihazınızda saklanır.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Test Adı */}
          <div className="space-y-2">
            <Label htmlFor="testName">Test Adı *</Label>
            <Select value={formData.testName} onValueChange={handleTestChange}>
              <SelectTrigger className={cn(errors.testName && "border-destructive")}>
                <SelectValue placeholder="Test seçiniz" />
              </SelectTrigger>
              <SelectContent>
                {LAB_TESTS.map(test => (
                  <SelectItem key={test.name} value={test.name}>
                    {test.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.testName && (
              <p className="text-sm text-destructive">{errors.testName}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Değer */}
            <div className="space-y-2">
              <Label htmlFor="value">Değer *</Label>
              <Input
                id="value"
                type="number"
                step="0.01"
                value={formData.value}
                onChange={(e) => {
                  setFormData(prev => ({ ...prev, value: e.target.value }));
                  setErrors(prev => ({ ...prev, value: '' }));
                }}
                className={cn(errors.value && "border-destructive")}
                placeholder="0.00"
              />
              {errors.value && (
                <p className="text-sm text-destructive">{errors.value}</p>
              )}
            </div>

            {/* Birim */}
            <div className="space-y-2">
              <Label htmlFor="unit">Birim *</Label>
              <Input
                id="unit"
                value={formData.unit}
                onChange={(e) => {
                  setFormData(prev => ({ ...prev, unit: e.target.value }));
                  setErrors(prev => ({ ...prev, unit: '' }));
                }}
                className={cn(errors.unit && "border-destructive")}
                placeholder="mg/dL"
              />
              {errors.unit && (
                <p className="text-sm text-destructive">{errors.unit}</p>
              )}
            </div>
          </div>

          {/* Tarih */}
          <div className="space-y-2">
            <Label>Test Tarihi</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  {format(formData.date, "dd MMMM yyyy", { locale: tr })}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={formData.date}
                  onSelect={(date) => date && setFormData(prev => ({ ...prev, date }))}
                  disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                  initialFocus
                  className="p-3 pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Dosya yükleme (UI-only) */}
          <div className="space-y-2">
            <Label htmlFor="file">Dosya Ekle (PDF/Fotoğraf)</Label>
            <div className="flex items-center gap-2">
              <Input
                id="file"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => document.getElementById('file')?.click()}
              >
                Dosya Seç
              </Button>
              {formData.fileName && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="truncate">{formData.fileName}</span>
                  <span>({formData.fileSize})</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setFormData(prev => ({ ...prev, fileName: '', fileSize: '' }))}
                    className="p-1 h-auto"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              Yalnızca görüntülenir, içerik işlenmez.
            </p>
          </div>

          {/* Not */}
          <div className="space-y-2">
            <Label htmlFor="notes">Not</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Ek notlar..."
              rows={3}
            />
          </div>

          {/* Normal aralık bilgisi */}
          {selectedTest && (
            <div className="bg-secondary/50 rounded-lg p-3">
              <p className="text-xs text-muted-foreground">
                Normal aralık: {selectedTest.normalRange[0]} - {selectedTest.normalRange[1]} {selectedTest.unit}
              </p>
            </div>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              İptal
            </Button>
            <Button type="submit">
              Sonucu Kaydet
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}