import { useCallback, useMemo } from 'react';
import { useStorage } from './use-storage';

export interface WaterEntry {
  id: string;
  amount: number;
  timestamp: number;
}

export interface DailyIntake {
  date: string;
  entries: WaterEntry[];
  total: number;
}

const DEFAULT_GOAL = 2000; // 2000ml = 2L

function getDateKey(date: Date = new Date()): string {
  return date.toISOString().split('T')[0];
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function useWaterIntake() {
  const today = getDateKey();
  const [dailyData, setDailyData] = useStorage<Record<string, DailyIntake>>('water_intake', {});
  const [dailyGoal, setDailyGoal] = useStorage<number>('daily_goal', DEFAULT_GOAL);

  const todayIntake = useMemo(() => {
    return dailyData[today] || { date: today, entries: [], total: 0 };
  }, [dailyData, today]);

  const addWater = useCallback(
    (amount: number) => {
      const entry: WaterEntry = {
        id: generateId(),
        amount,
        timestamp: Date.now(),
      };

      const currentDay = dailyData[today] || { date: today, entries: [], total: 0 };
      const updatedDay: DailyIntake = {
        ...currentDay,
        entries: [...currentDay.entries, entry],
        total: currentDay.total + amount,
      };

      setDailyData({
        ...dailyData,
        [today]: updatedDay,
      });
    },
    [dailyData, today, setDailyData]
  );

  const removeEntry = useCallback(
    (entryId: string) => {
      const currentDay = dailyData[today];
      if (!currentDay) return;

      const entry = currentDay.entries.find((e) => e.id === entryId);
      if (!entry) return;

      const updatedDay: DailyIntake = {
        ...currentDay,
        entries: currentDay.entries.filter((e) => e.id !== entryId),
        total: currentDay.total - entry.amount,
      };

      setDailyData({
        ...dailyData,
        [today]: updatedDay,
      });
    },
    [dailyData, today, setDailyData]
  );

  const progress = useMemo(() => {
    return Math.min(todayIntake.total / dailyGoal, 1);
  }, [todayIntake.total, dailyGoal]);

  const remaining = useMemo(() => {
    return Math.max(dailyGoal - todayIntake.total, 0);
  }, [dailyGoal, todayIntake.total]);

  const weeklyData = useMemo(() => {
    const days: DailyIntake[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const key = getDateKey(date);
      days.push(dailyData[key] || { date: key, entries: [], total: 0 });
    }
    return days;
  }, [dailyData]);

  return {
    todayIntake,
    dailyGoal,
    setDailyGoal,
    addWater,
    removeEntry,
    progress,
    remaining,
    weeklyData,
  };
}
