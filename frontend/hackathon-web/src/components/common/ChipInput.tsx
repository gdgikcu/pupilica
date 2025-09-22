// Çoklu seçim chip input bileşeni
import React, { useState, KeyboardEvent } from 'react';
import { X, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { normalizeTurkish } from '@/lib/normalize-tr';

interface ChipInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  suggestions?: string[];
  placeholder?: string;
  className?: string;
  maxItems?: number;
}

export function ChipInput({
  value,
  onChange,
  suggestions = [],
  placeholder = "Eklemek için yazın ve Enter'a basın",
  className,
  maxItems
}: ChipInputProps) {
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Filtrelenmiş öneriler
  const filteredSuggestions = suggestions.filter(suggestion => {
    if (!inputValue.trim()) return false;
    if (value.includes(suggestion)) return false;
    return normalizeTurkish(suggestion).includes(normalizeTurkish(inputValue));
  }).slice(0, 5);

  const addChip = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    if (value.includes(trimmed)) return;
    if (maxItems && value.length >= maxItems) return;

    onChange([...value, trimmed]);
    setInputValue('');
    setShowSuggestions(false);
  };

  const removeChip = (index: number) => {
    const newValue = [...value];
    newValue.splice(index, 1);
    onChange(newValue);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addChip(inputValue);
    } else if (e.key === 'Backspace' && !inputValue && value.length > 0) {
      removeChip(value.length - 1);
    }
  };

  const canAddMore = !maxItems || value.length < maxItems;

  return (
    <div className={cn("space-y-2", className)}>
      {/* Seçili chip'ler */}
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((item, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="px-3 py-1 text-sm flex items-center gap-2"
            >
              {item}
              <button
                onClick={() => removeChip(index)}
                className="hover:bg-secondary rounded-full p-0.5 transition-colors"
                aria-label={`${item} kaldır`}
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}

      {/* Input ve öneriler */}
      {canAddMore && (
        <div className="relative">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setShowSuggestions(true);
              }}
              onKeyDown={handleKeyDown}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              placeholder={placeholder}
              className="flex-1"
            />
            {inputValue.trim() && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => addChip(inputValue)}
                className="px-3"
              >
                <Plus className="w-4 h-4" />
              </Button>
            )}
          </div>

          {/* Öneriler dropdown */}
          {showSuggestions && filteredSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-lg z-50 max-h-32 overflow-y-auto">
              {filteredSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => addChip(suggestion)}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-accent/50 first:rounded-t-lg last:rounded-b-lg transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Limit uyarısı */}
      {maxItems && value.length >= maxItems && (
        <p className="text-xs text-muted-foreground">
          Maksimum {maxItems} öğe seçebilirsiniz.
        </p>
      )}
    </div>
  );
}