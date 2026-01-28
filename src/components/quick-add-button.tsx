import React from 'react';
import { Pressable, View } from 'react-native';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

import { ThemedText } from './themed-text';
import { useTheme } from '@/hooks/use-theme';
import { SymbolView } from 'expo-symbols';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface QuickAddButtonProps {
  amount: number;
  icon: string;
  onPress: () => void;
}

export function QuickAddButton({ amount, icon, onPress }: QuickAddButtonProps) {
  const theme = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handlePress = () => {
    if (process.env.EXPO_OS === 'ios') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    onPress();
  };

  const formatAmount = (ml: number) => {
    if (ml >= 1000) {
      return `${(ml / 1000).toFixed(1)}L`;
    }
    return `${ml}ml`;
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        {
          backgroundColor: theme.backgroundElement,
          borderRadius: 16,
          borderCurve: 'continuous',
          padding: 16,
          alignItems: 'center',
          gap: 8,
          flex: 1,
        },
        animatedStyle,
      ]}
    >
      <View
        style={{
          width: 48,
          height: 48,
          borderRadius: 24,
          backgroundColor: theme.primary,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <SymbolView
          name={icon as any}
          tintColor="#FFFFFF"
          size={24}
          resizeMode="scaleAspectFit"
        />
      </View>
      <ThemedText style={{ fontSize: 16, fontWeight: '600' }}>
        {formatAmount(amount)}
      </ThemedText>
    </AnimatedPressable>
  );
}

interface QuickAddGridProps {
  onAddWater: (amount: number) => void;
}

export function QuickAddGrid({ onAddWater }: QuickAddGridProps) {
  const quickAmounts = [
    { amount: 150, icon: 'drop.fill' },
    { amount: 250, icon: 'cup.and.saucer.fill' },
    { amount: 350, icon: 'mug.fill' },
    { amount: 500, icon: 'waterbottle.fill' },
  ];

  return (
    <Animated.View
      entering={FadeIn.delay(200)}
      style={{
        flexDirection: 'row',
        gap: 12,
      }}
    >
      {quickAmounts.map((item) => (
        <QuickAddButton
          key={item.amount}
          amount={item.amount}
          icon={item.icon}
          onPress={() => onAddWater(item.amount)}
        />
      ))}
    </Animated.View>
  );
}
