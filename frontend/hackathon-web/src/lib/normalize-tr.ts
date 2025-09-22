// Türkçe karakterleri normalize etme - arama için
export function normalizeTurkish(text: string): string {
  return text
    .toLowerCase()
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
    .trim();
}

export function searchMatch(searchTerm: string, targetText: string): boolean {
  const normalizedSearch = normalizeTurkish(searchTerm);
  const normalizedTarget = normalizeTurkish(targetText);
  return normalizedTarget.includes(normalizedSearch);
}