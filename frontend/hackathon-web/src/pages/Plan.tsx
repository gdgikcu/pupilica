// Plan Sayfası - Haftalık Öğün Planlayıcı
import { useState, useEffect, useMemo } from 'react';
import { PageLayout } from '@/components/layout/PageLayout.tsx';
import { SectionHeader } from '@/components/common/SectionHeader.tsx';
import { Button } from '@/components/ui/button.tsx';
import { ChevronLeft, ChevronRight, Zap, Filter } from 'lucide-react';
import { format, startOfWeek, addWeeks, subWeeks, addDays, isSameMonth } from 'date-fns';
import { tr } from 'date-fns/locale';
import { WeeklyMealPlan, MealType } from '@/types/health.ts';
import { getStoredData, setStoredData, STORAGE_KEYS } from '@/lib/storage.ts';
import { sampleMeals } from '@/data/seedData.ts';
import { DayTabs } from '@/components/plan/DayTabs.tsx';
import { MealSlotCard } from '@/components/plan/MealSlotCard.tsx';

const mealTypeLabels: Record<MealType, string> = {
  breakfast: 'Kahvaltı',
  lunch: 'Öğle Yemeği',
  snack: 'Ara Öğün',
  dinner: 'Akşam Yemeği',
};

type PlanMeal = WeeklyMealPlan['days'][number]['meals'][MealType][number];

const Plan = () => {
  const [weekStart, setWeekStart] = useState(() =>
      startOfWeek(new Date(), { weekStartsOn: 1 })
  );
  const [selectedDay, setSelectedDay] = useState(0);
  const [mealPlan, setMealPlan] = useState<WeeklyMealPlan | null>(null);
  const [showCalorieType, setShowCalorieType] = useState<'day' | 'week'>('day');

  const headerLabel = useMemo(() => {
    const end = addDays(weekStart, 6);
    if (isSameMonth(weekStart, end)) {
      return `${format(weekStart, 'd', { locale: tr })}–${format(end, 'd MMM yy', { locale: tr })}`;
    }
    return `${format(weekStart, 'd MMM', { locale: tr })} – ${format(end, 'd MMM yy', { locale: tr })}`;
  }, [weekStart]);

  useEffect(() => {
    const stored = getStoredData(STORAGE_KEYS.MEAL_PLAN, null);
    if (!stored) {
      const newPlan: WeeklyMealPlan = {
        weekStart: format(weekStart, 'yyyy-MM-dd'),
        days: Array.from({ length: 7 }, (_, i) => ({
          date: format(addDays(weekStart, i), 'yyyy-MM-dd'),
          meals: { breakfast: [], lunch: [], snack: [], dinner: [] },
        })),
      };
      setMealPlan(newPlan);
      setStoredData(STORAGE_KEYS.MEAL_PLAN, newPlan);
    } else {
      setMealPlan(stored);
    }
  }, [weekStart]);

  const navigateWeek = (direction: 'prev' | 'next') => {
    setWeekStart(direction === 'prev' ? subWeeks(weekStart, 1) : addWeeks(weekStart, 1));
  };

  const getCurrentDayMeals = () => mealPlan?.days[selectedDay] ?? null;

  const calculateDayCalories = (dayIndex: number) => {
    if (!mealPlan) return 0;
    return (Object.values(mealPlan.days[dayIndex].meals) as PlanMeal[][])
        .flat()
        .reduce((t, meal) => t + Number(meal.calories ?? 0), 0);
  };

  const calculateWeekCalories = () => {
    if (!mealPlan) return 0;
    return mealPlan.days.reduce((t, _, i) => t + calculateDayCalories(i), 0);
  };

  const addMealToSlot = (mealType: MealType, meal: PlanMeal) => {
    if (!mealPlan) return;
    const updated: WeeklyMealPlan = {
      ...mealPlan,
      days: mealPlan.days.map((d, i) =>
          i === selectedDay
              ? { ...d, meals: { ...d.meals, [mealType]: [...d.meals[mealType], meal] } }
              : d
      ),
    };
    setMealPlan(updated);
    setStoredData(STORAGE_KEYS.MEAL_PLAN, updated);
  };

  const removeMealFromSlot = (mealType: MealType, mealId: string) => {
    if (!mealPlan) return;
    const updated: WeeklyMealPlan = {
      ...mealPlan,
      days: mealPlan.days.map((d, i) =>
          i === selectedDay
              ? { ...d, meals: { ...d.meals, [mealType]: d.meals[mealType].filter(m => m.id !== mealId) } }
              : d
      ),
    };
    setMealPlan(updated);
    setStoredData(STORAGE_KEYS.MEAL_PLAN, updated);
  };

  const currentDayMeals = getCurrentDayMeals();
  const dayCalories = calculateDayCalories(selectedDay);
  const weekCalories = calculateWeekCalories();

  return (
      <PageLayout>
        {/* Sticky Header */}
        <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm -mx-4 px-4 pb-4 border-b border-border mb-6">
          {/* ÜST SATIR: Hafta navigasyonu + Tarih (wrap/trim; kaydırma yok) */}
          <div className="flex items-center justify-between gap-2 mb-2 sm:mb-3">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <Button variant="outline" size="sm" onClick={() => navigateWeek('prev')} aria-label="Önceki hafta">
                <ChevronLeft className="w-4 h-4" />
              </Button>

              <h1
                  className="font-semibold text-base sm:text-lg md:text-xl whitespace-normal sm:whitespace-nowrap leading-tight min-w-0 truncate"
                  title={headerLabel}
              >
                {headerLabel}
              </h1>

              <Button variant="outline" size="sm" onClick={() => navigateWeek('next')} aria-label="Sonraki hafta">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            {/* DESKTOP/ TABLET: Aksiyonlar sağda, yazılı */}
            <div className="hidden sm:flex gap-2">
              <Button variant="outline" size="sm" onClick={() => {/* hızlı doldur modal */}}>
                <Zap className="w-4 h-4 mr-2" />
                Hızlı Doldur
              </Button>
              <Button variant="outline" size="sm" onClick={() => {/* filtre modal */}}>
                <Filter className="w-4 h-4 mr-2" />
                Filtreler
              </Button>
            </div>
          </div>

          {/* ALT SATIR (SADECE MOBİL): Hızlı Doldur (tam yazılı) + Filtre (ikon) */}
          <div className="flex sm:hidden gap-2 mb-2">
            <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => {/* hızlı doldur modal */}}
            >
              <Zap className="w-4 h-4 mr-2" />
              Hızlı Doldur
            </Button>

            <Button
                variant="outline"
                size="icon"
                aria-label="Filtreler"
                onClick={() => {/* filtre modal */}}
            >
              <Filter className="w-4 h-4" />
            </Button>
          </div>

          {/* Kalori özeti */}
          <div className="flex items-center justify-between">
            <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCalorieType(showCalorieType === 'day' ? 'week' : 'day')}
                className="w-full sm:w-auto"
            >
              {showCalorieType === 'day'
                  ? `Bugün: ${dayCalories.toLocaleString()} kcal`
                  : `Hafta: ${weekCalories.toLocaleString()} kcal`}
            </Button>
          </div>

          {/* Gün sekmeleri */}
          <DayTabs
              selectedDay={selectedDay}
              onDaySelect={setSelectedDay}
              weekStart={weekStart}
          />
        </div>

        {/* Seçili günün öğünleri */}
        {currentDayMeals && (
            <div className="space-y-6">
              {(Object.keys(mealTypeLabels) as MealType[]).map((mealType) => (
                  <div key={mealType}>
                    <SectionHeader
                        title={mealTypeLabels[mealType]}
                        description={`${currentDayMeals.meals[mealType].length} öğe`}
                    />
                    <div className="space-y-3">
                      {currentDayMeals.meals[mealType].map((meal) => (
                          <MealSlotCard
                              key={meal.id}
                              meal={meal}
                              onRemove={() => removeMealFromSlot(mealType, meal.id)}
                          />
                      ))}
                      <MealSlotCard
                          isEmpty
                          onAddMeal={() => {
                            const randomMeal = sampleMeals[Math.floor(Math.random() * sampleMeals.length)] as PlanMeal;
                            addMealToSlot(mealType, randomMeal);
                          }}
                      />
                    </div>
                  </div>
              ))}
            </div>
        )}
      </PageLayout>
  );
};

export default Plan;
