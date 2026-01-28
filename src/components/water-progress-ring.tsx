import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { ThemedText } from './themed-text';
import { useTheme } from '@/hooks/use-theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface WaterProgressRingProps {
  progress: number;
  current: number;
  goal: number;
  size?: number;
  strokeWidth?: number;
}

export function WaterProgressRing({
  progress,
  current,
  goal,
  size = 240,
  strokeWidth = 16,
}: WaterProgressRingProps) {
  const theme = useTheme();
  const animatedProgress = useSharedValue(0);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  useEffect(() => {
    animatedProgress.value = withTiming(progress, {
      duration: 800,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
  }, [progress, animatedProgress]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - animatedProgress.value),
  }));

  const formatAmount = (ml: number) => {
    if (ml >= 1000) {
      return `${(ml / 1000).toFixed(1)}L`;
    }
    return `${ml}ml`;
  };

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={theme.backgroundElement}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <AnimatedCircle
          cx={center}
          cy={center}
          r={radius}
          stroke={theme.primary}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          animatedProps={animatedProps}
          rotation="-90"
          origin={`${center}, ${center}`}
        />
      </Svg>
      <View
        style={{
          position: 'absolute',
          alignItems: 'center',
          gap: 4,
        }}
      >
        <ThemedText
          style={{
            fontSize: 42,
            fontWeight: '700',
            fontVariant: ['tabular-nums'],
          }}
        >
          {formatAmount(current)}
        </ThemedText>
        <ThemedText
          themeColor="textSecondary"
          style={{
            fontSize: 16,
            fontWeight: '500',
          }}
        >
          of {formatAmount(goal)}
        </ThemedText>
        <ThemedText
          style={{
            fontSize: 24,
            fontWeight: '600',
            color: theme.primary,
            marginTop: 4,
          }}
        >
          {Math.round(progress * 100)}%
        </ThemedText>
      </View>
    </View>
  );
}
