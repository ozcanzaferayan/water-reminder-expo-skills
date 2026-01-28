import React from 'react';
import { View } from 'react-native';
import Animated, { FadeInUp, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { ThemedText } from './themed-text';
import { useTheme } from '@/hooks/use-theme';
import type { DailyIntake } from '@/hooks/use-water-intake';

interface WeeklyChartProps {
  data: DailyIntake[];
  goal: number;
}

function ChartBar({ day, goal, index }: { day: DailyIntake; goal: number; index: number }) {
  const theme = useTheme();
  const progress = Math.min(day.total / goal, 1);
  const heightValue = useSharedValue(0);

  React.useEffect(() => {
    heightValue.value = withTiming(progress * 120, { duration: 600 + index * 100 });
  }, [progress, index, heightValue]);

  const animatedBarStyle = useAnimatedStyle(() => ({
    height: heightValue.value,
  }));

  const getDayLabel = (dateString: string) => {
    const date = new Date(dateString);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[date.getDay()];
  };

  const isToday = (dateString: string) => {
    const today = new Date().toISOString().split('T')[0];
    return dateString === today;
  };

  return (
    <View style={{ alignItems: 'center', flex: 1 }}>
      <View
        style={{
          height: 120,
          justifyContent: 'flex-end',
          width: '100%',
          paddingHorizontal: 4,
        }}
      >
        <Animated.View
          style={[
            {
              backgroundColor: isToday(day.date) ? theme.primary : theme.primaryLight,
              borderRadius: 8,
              borderCurve: 'continuous',
              minHeight: 4,
              opacity: isToday(day.date) ? 1 : 0.6,
            },
            animatedBarStyle,
          ]}
        />
      </View>
      <ThemedText
        style={{
          fontSize: 12,
          fontWeight: isToday(day.date) ? '700' : '500',
          marginTop: 8,
          color: isToday(day.date) ? theme.primary : theme.textSecondary,
        }}
      >
        {getDayLabel(day.date)}
      </ThemedText>
    </View>
  );
}

export function WeeklyChart({ data, goal }: WeeklyChartProps) {
  const theme = useTheme();

  const totalWeek = data.reduce((sum, day) => sum + day.total, 0);
  const avgDaily = Math.round(totalWeek / 7);

  return (
    <Animated.View
      entering={FadeInUp.delay(100)}
      style={{
        backgroundColor: theme.backgroundElement,
        borderRadius: 20,
        borderCurve: 'continuous',
        padding: 20,
        gap: 16,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <ThemedText style={{ fontSize: 18, fontWeight: '600' }}>Weekly Overview</ThemedText>
        <View style={{ alignItems: 'flex-end' }}>
          <ThemedText style={{ fontSize: 14, fontWeight: '600', color: theme.primary }}>
            {(totalWeek / 1000).toFixed(1)}L total
          </ThemedText>
          <ThemedText themeColor="textSecondary" style={{ fontSize: 12 }}>
            ~{(avgDaily / 1000).toFixed(1)}L avg/day
          </ThemedText>
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: 4 }}>
        {data.map((day, index) => (
          <ChartBar key={day.date} day={day} goal={goal} index={index} />
        ))}
      </View>

      <View
        style={{
          height: 1,
          backgroundColor: theme.backgroundSelected,
          position: 'absolute',
          left: 20,
          right: 20,
          bottom: 72,
          opacity: 0.5,
        }}
      />
    </Animated.View>
  );
}
