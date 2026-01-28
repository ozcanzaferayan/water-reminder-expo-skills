import { ScrollView, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { SymbolView } from 'expo-symbols';

import { ThemedText } from '@/components/themed-text';
import { WeeklyChart } from '@/components/weekly-chart';
import { useWaterIntake } from '@/hooks/use-water-intake';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

export default function HistoryScreen() {
  const theme = useTheme();
  const { weeklyData, dailyGoal, todayIntake } = useWaterIntake();

  const daysGoalMet = weeklyData.filter((day) => day.total >= dailyGoal).length;
  const streak = calculateStreak(weeklyData, dailyGoal);

  function calculateStreak(data: typeof weeklyData, goal: number): number {
    let count = 0;
    for (let i = data.length - 1; i >= 0; i--) {
      if (data[i].total >= goal) {
        count++;
      } else {
        break;
      }
    }
    return count;
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={{
        padding: Spacing.four,
        gap: Spacing.four,
        paddingBottom: 120,
      }}
      contentInsetAdjustmentBehavior="automatic"
    >
      <WeeklyChart data={weeklyData} goal={dailyGoal} />

      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Animated.View
          entering={FadeInUp.delay(200)}
          style={{
            flex: 1,
            backgroundColor: theme.backgroundElement,
            borderRadius: 16,
            borderCurve: 'continuous',
            padding: 16,
            alignItems: 'center',
            gap: 8,
          }}
        >
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: theme.success,
              opacity: 0.2,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          />
          <SymbolView
            name="flame.fill"
            tintColor={theme.success}
            size={24}
            resizeMode="scaleAspectFit"
            style={{ position: 'absolute', top: 28 }}
          />
          <ThemedText style={{ fontSize: 28, fontWeight: '700', fontVariant: ['tabular-nums'] }}>
            {streak}
          </ThemedText>
          <ThemedText themeColor="textSecondary" style={{ fontSize: 14 }}>
            Day Streak
          </ThemedText>
        </Animated.View>

        <Animated.View
          entering={FadeInUp.delay(300)}
          style={{
            flex: 1,
            backgroundColor: theme.backgroundElement,
            borderRadius: 16,
            borderCurve: 'continuous',
            padding: 16,
            alignItems: 'center',
            gap: 8,
          }}
        >
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: theme.primary,
              opacity: 0.2,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          />
          <SymbolView
            name="checkmark.circle.fill"
            tintColor={theme.primary}
            size={24}
            resizeMode="scaleAspectFit"
            style={{ position: 'absolute', top: 28 }}
          />
          <ThemedText style={{ fontSize: 28, fontWeight: '700', fontVariant: ['tabular-nums'] }}>
            {daysGoalMet}/7
          </ThemedText>
          <ThemedText themeColor="textSecondary" style={{ fontSize: 14 }}>
            Goals Met
          </ThemedText>
        </Animated.View>
      </View>

      <Animated.View
        entering={FadeInUp.delay(400)}
        style={{
          backgroundColor: theme.backgroundElement,
          borderRadius: 16,
          borderCurve: 'continuous',
          padding: 20,
          gap: 16,
        }}
      >
        <ThemedText style={{ fontSize: 18, fontWeight: '600' }}>Quick Stats</ThemedText>

        <View style={{ gap: 12 }}>
          <StatRow
            icon="drop.fill"
            label="Today's intake"
            value={`${(todayIntake.total / 1000).toFixed(1)}L`}
            theme={theme}
          />
          <StatRow
            icon="chart.bar.fill"
            label="Weekly average"
            value={`${(weeklyData.reduce((a, b) => a + b.total, 0) / 7000).toFixed(1)}L`}
            theme={theme}
          />
          <StatRow
            icon="trophy.fill"
            label="Best day this week"
            value={`${(Math.max(...weeklyData.map((d) => d.total)) / 1000).toFixed(1)}L`}
            theme={theme}
          />
        </View>
      </Animated.View>
    </ScrollView>
  );
}

function StatRow({
  icon,
  label,
  value,
  theme,
}: {
  icon: string;
  label: string;
  value: string;
  theme: ReturnType<typeof useTheme>;
}) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <SymbolView
        name={icon as any}
        tintColor={theme.primary}
        size={20}
        resizeMode="scaleAspectFit"
      />
      <ThemedText style={{ flex: 1 }}>{label}</ThemedText>
      <ThemedText style={{ fontWeight: '600', fontVariant: ['tabular-nums'] }}>{value}</ThemedText>
    </View>
  );
}
