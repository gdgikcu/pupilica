// İlaç Ekleme/Düzenleme Formu
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Plus, X } from 'lucide-react';
import { DoseForm, Medication } from '@/types/health';
import { cn } from '@/lib/utils';

interface MedicationFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (medication: Omit<Medication, 'id'>) => void;
  medication?: Medication;
}

const doseFormOptions: { value: DoseForm; label: string }[] = [
  { value: 'tablet', label: 'Tablet' },
  { value: 'kapsül', label: 'Kapsül' },
  { value: 'damla', label: 'Damla' },
  { value: 'şurup', label: 'Şurup' },
  { value: 'sprey', label: 'Sprey' },
  { value: 'enjeksiyon', label: 'Enjeksiyon' },
  { value: 'diğer', label: 'Diğer' },
];

const frequencyOptions = [
  { value: 'günde 1', label: 'Günde 1 kez' },
  { value: 'günde 2', label: 'Günde 2 kez' },
  { value: 'günde 3', label: 'Günde 3 kez' },
  { value: 'haftada 1', label: 'Haftada 1 kez' },
  { value: 'gerektikçe', label: 'Gerektikçe' },
];

export function MedicationForm({ isOpen, onClose, onSubmit, medication }: MedicationFormProps) {
  const [formData, setFormData] = useState({
    name: medication?.name || '',
    form: medication?.form || 'tablet' as DoseForm,
    strength: medication?.strength || '',
    dose: medication?.dose || '',
    frequency: medication?.schedule.frequency || 'günde 1' as "günde 1" | "günde 2" | "günde 3" | "haftada 1" | "gerektikçe",
    times: medication?.schedule.times || [],
    startDate: medication?.startDate || '',
    endDate: medication?.endDate || '',
    notes: medication?.notes || '',
    prescribingDoctor: medication?.prescribingDoctor || '',
    active: medication?.active ?? true,
    tags: medication?.tags || [],
  });

  const [newTime, setNewTime] = useState('');
  const [newTag, setNewTag] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const medicationData: Omit<Medication, 'id'> = {
      name: formData.name.trim(),
      form: formData.form,
      strength: formData.strength,
      dose: formData.dose,
      schedule: {
        times: formData.times,
        frequency: formData.frequency as "günde 1" | "günde 2" | "günde 3" | "haftada 1" | "gerektikçe",
      },
      startDate: formData.startDate || undefined,
      endDate: formData.endDate || undefined,
      notes: formData.notes || undefined,
      prescribingDoctor: formData.prescribingDoctor || undefined,
      active: formData.active,
      tags: formData.tags,
    };

    onSubmit(medicationData);
    onClose();
  };

  const addTime = () => {
    if (newTime && !formData.times.includes(newTime)) {
      setFormData({
        ...formData,
        times: [...formData.times, newTime].sort()
      });
      setNewTime('');
    }
  };

  const removeTime = (timeToRemove: string) => {
    setFormData({
      ...formData,
      times: formData.times.filter(time => time !== timeToRemove)
    });
  };

  const addTag = () => {
    if (newTag && !formData.tags.includes(newTag)) {
      setFormData({
        ...formData,
        tags: [...formData.tags, newTag]
      });
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle>
            {medication ? 'İlaç Düzenle' : 'Yeni İlaç Ekle'}
          </SheetTitle>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-6">
          {/* İlaç Adı */}
          <div>
            <label className="text-sm font-medium">İlaç Adı *</label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Örn: Aspirin"
              className="mt-1"
              required
            />
          </div>

          {/* Form ve Güç */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium">Form</label>
              <select 
                value={formData.form}
                onChange={(e) => setFormData({...formData, form: e.target.value as DoseForm})}
                className="w-full mt-1 px-3 py-2 border border-border rounded-md bg-background text-sm"
              >
                {doseFormOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Güç</label>
              <Input
                value={formData.strength}
                onChange={(e) => setFormData({...formData, strength: e.target.value})}
                placeholder="500 mg"
                className="mt-1"
              />
            </div>
          </div>

          {/* Doz */}
          <div>
            <label className="text-sm font-medium">Doz</label>
            <Input
              value={formData.dose}
              onChange={(e) => setFormData({...formData, dose: e.target.value})}
              placeholder="1 tablet"
              className="mt-1"
            />
          </div>

          {/* Sıklık */}
          <div>
            <label className="text-sm font-medium">Sıklık</label>
            <select 
              value={formData.frequency}
              onChange={(e) => setFormData({...formData, frequency: e.target.value as "günde 1" | "günde 2" | "günde 3" | "haftada 1" | "gerektikçe"})}
              className="w-full mt-1 px-3 py-2 border border-border rounded-md bg-background text-sm"
            >
              {frequencyOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Saatler */}
          <div>
            <label className="text-sm font-medium">Alma Saatleri</label>
            <div className="mt-1 space-y-2">
              <div className="flex gap-2">
                <Input
                  type="time"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="flex-1"
                />
                <Button 
                  type="button" 
                  onClick={addTime}
                  size="sm"
                  className="px-3"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              {formData.times.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.times.map(time => (
                    <Badge 
                      key={time} 
                      variant="secondary"
                      className="pr-1 text-xs"
                    >
                      {time}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-4 w-4 p-0 ml-1 hover:bg-transparent"
                        onClick={() => removeTime(time)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Tarihler */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium">Başlangıç Tarihi</label>
              <Input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Bitiş Tarihi</label>
              <Input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                className="mt-1"
              />
            </div>
          </div>

          {/* Doktor */}
          <div>
            <label className="text-sm font-medium">Reçete Eden Doktor</label>
            <Input
              value={formData.prescribingDoctor}
              onChange={(e) => setFormData({...formData, prescribingDoctor: e.target.value})}
              placeholder="Dr. Adı Soyadı"
              className="mt-1"
            />
          </div>

          {/* Etiketler */}
          <div>
            <label className="text-sm font-medium">Etiketler</label>
            <div className="mt-1 space-y-2">
              <div className="flex gap-2">
                <Input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="antibiyotik, vitamin..."
                  className="flex-1"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                />
                <Button 
                  type="button" 
                  onClick={addTag}
                  size="sm"
                  className="px-3"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map(tag => (
                    <Badge 
                      key={tag} 
                      variant="outline"
                      className="pr-1 text-xs"
                    >
                      {tag}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-4 w-4 p-0 ml-1 hover:bg-transparent"
                        onClick={() => removeTag(tag)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Notlar */}
          <div>
            <label className="text-sm font-medium">Notlar</label>
            <Textarea
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
              placeholder="Yemeklerle birlikte alınmalı..."
              className="mt-1"
              rows={3}
            />
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              {medication ? 'Güncelle' : 'Ekle'}
            </Button>
            <Button type="button" variant="outline" onClick={onClose}>
              İptal
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}