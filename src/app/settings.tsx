import { ScrollView, View, Pressable } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { SymbolView } from 'expo-symbols';
import * as Haptics from 'expo-haptics';

import { ThemedText } from '@/components/themed-text';
import { useWaterIntake } from '@/hooks/use-water-intake';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

const GOAL_PRESETS = [1500, 2000, 2500, 3000, 3500, 4000];

export default function SettingsScreen() {
  const theme = useTheme();
  const { dailyGoal, setDailyGoal } = useWaterIntake();

  const handleGoalSelect = (goal: number) => {
    if (process.env.EXPO_OS === 'ios') {
      Haptics.selectionAsync();
    }
    setDailyGoal(goal);
  };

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
        entering={FadeInUp.delay(100)}
        style={{
          backgroundColor: theme.backgroundElement,
          borderRadius: 20,
          borderCurve: 'continuous',
          padding: 20,
          gap: 16,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <SymbolView
            name="target"
            tintColor={theme.primary}
            size={24}
            resizeMode="scaleAspectFit"
          />
          <ThemedText style={{ fontSize: 18, fontWeight: '600' }}>Daily Goal</ThemedText>
        </View>

        <ThemedText themeColor="textSecondary">
          Set your daily water intake goal. The recommended amount is 2-3 liters per day.
        </ThemedText>

        <View style={{ gap: 8 }}>
          {GOAL_PRESETS.map((goal, index) => (
            <Animated.View key={goal} entering={FadeInUp.delay(150 + index * 50)}>
              <Pressable
                onPress={() => handleGoalSelect(goal)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: dailyGoal === goal ? theme.primary : theme.backgroundSelected,
                  borderRadius: 12,
                  borderCurve: 'continuous',
                  padding: 16,
                  gap: 12,
                }}
              >
                <View
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 12,
                    borderWidth: 2,
                    borderColor: dailyGoal === goal ? '#FFFFFF' : theme.textSecondary,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {dailyGoal === goal && (
                    <View
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: 6,
                        backgroundColor: '#FFFFFF',
                      }}
                    />
                  )}
                </View>
                <ThemedText
                  style={{
                    flex: 1,
                    fontSize: 16,
                    fontWeight: '500',
                    color: dailyGoal === goal ? '#FFFFFF' : theme.text,
                  }}
                >
                  {(goal / 1000).toFixed(1)} Liters
                </ThemedText>
                <ThemedText
                  style={{
                    fontSize: 14,
                    color: dailyGoal === goal ? 'rgba(255,255,255,0.8)' : theme.textSecondary,
                  }}
                >
                  {goal}ml
                </ThemedText>
              </Pressable>
            </Animated.View>
          ))}
        </View>
      </Animated.View>

      <Animated.View
        entering={FadeInUp.delay(500)}
        style={{
          backgroundColor: theme.backgroundElement,
          borderRadius: 20,
          borderCurve: 'continuous',
          padding: 20,
          gap: 16,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <SymbolView
            name="info.circle.fill"
            tintColor={theme.primary}
            size={24}
            resizeMode="scaleAspectFit"
          />
          <ThemedText style={{ fontSize: 18, fontWeight: '600' }}>Tips</ThemedText>
        </View>

        <View style={{ gap: 12 }}>
          <TipRow
            icon="sunrise.fill"
            text="Start your day with a glass of water"
            theme={theme}
          />
          <TipRow
            icon="clock.fill"
            text="Drink water regularly throughout the day"
            theme={theme}
          />
          <TipRow
            icon="fork.knife"
            text="Have a glass of water before each meal"
            theme={theme}
          />
          <TipRow
            icon="figure.run"
            text="Increase intake during exercise"
            theme={theme}
          />
        </View>
      </Animated.View>

      <Animated.View
        entering={FadeInUp.delay(600)}
        style={{
          alignItems: 'center',
          padding: 20,
          gap: 8,
        }}
      >
        <ThemedText themeColor="textSecondary" style={{ fontSize: 14 }}>
          Water Reminder App
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={{ fontSize: 12 }}>
          Stay hydrated, stay healthy
        </ThemedText>
      </Animated.View>
    </ScrollView>
  );
}

function TipRow({
  icon,
  text,
  theme,
}: {
  icon: string;
  text: string;
  theme: ReturnType<typeof useTheme>;
}) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <SymbolView
        name={icon as any}
        tintColor={theme.textSecondary}
        size={18}
        resizeMode="scaleAspectFit"
      />
      <ThemedText themeColor="textSecondary" style={{ flex: 1, fontSize: 14 }}>
        {text}
      </ThemedText>
    </View>
  );
}
