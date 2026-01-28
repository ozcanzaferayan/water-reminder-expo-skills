import { ScrollView, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { WaterProgressRing } from '@/components/water-progress-ring';
import { QuickAddGrid } from '@/components/quick-add-button';
import { WaterEntryList } from '@/components/water-entry-list';
import { useWaterIntake } from '@/hooks/use-water-intake';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

export default function HomeScreen() {
  const theme = useTheme();
  const { todayIntake, dailyGoal, addWater, removeEntry, progress, remaining } = useWaterIntake();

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
      <Animated.View
        entering={FadeIn}
        style={{
          alignItems: 'center',
          paddingVertical: Spacing.four,
        }}
      >
        <WaterProgressRing
          progress={progress}
          current={todayIntake.total}
          goal={dailyGoal}
        />

        {remaining > 0 && (
          <Animated.Text
            entering={FadeIn.delay(400)}
            style={{
              marginTop: Spacing.three,
              fontSize: 16,
              color: theme.textSecondary,
              fontWeight: '500',
            }}
          >
            {(remaining / 1000).toFixed(1)}L to reach your goal
          </Animated.Text>
        )}

        {remaining === 0 && (
          <Animated.Text
            entering={FadeIn.delay(400)}
            style={{
              marginTop: Spacing.three,
              fontSize: 16,
              color: theme.success,
              fontWeight: '600',
            }}
          >
            Goal reached! Great job staying hydrated!
          </Animated.Text>
        )}
      </Animated.View>

      <QuickAddGrid onAddWater={addWater} />

      <View style={{ marginTop: Spacing.two }}>
        <WaterEntryList entries={todayIntake.entries} onRemove={removeEntry} />
      </View>
    </ScrollView>
  );
}
