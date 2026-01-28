import React from 'react';
import { Pressable, View } from 'react-native';
import Animated, { FadeInUp, FadeOutRight, LinearTransition } from 'react-native-reanimated';
import { SymbolView } from 'expo-symbols';
import * as Haptics from 'expo-haptics';

import { ThemedText } from './themed-text';
import { useTheme } from '@/hooks/use-theme';
import type { WaterEntry } from '@/hooks/use-water-intake';

interface WaterEntryItemProps {
  entry: WaterEntry;
  onRemove: (id: string) => void;
  index: number;
}

function WaterEntryItem({ entry, onRemove, index }: WaterEntryItemProps) {
  const theme = useTheme();

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatAmount = (ml: number) => {
    if (ml >= 1000) {
      return `${(ml / 1000).toFixed(1)}L`;
    }
    return `${ml}ml`;
  };

  const handleRemove = () => {
    if (process.env.EXPO_OS === 'ios') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onRemove(entry.id);
  };

  return (
    <Animated.View
      entering={FadeInUp.delay(index * 50)}
      exiting={FadeOutRight}
      layout={LinearTransition}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.backgroundElement,
        borderRadius: 12,
        borderCurve: 'continuous',
        padding: 12,
        gap: 12,
      }}
    >
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: theme.primaryLight,
          opacity: 0.2,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      />
      <SymbolView
        name="drop.fill"
        tintColor={theme.primary}
        size={20}
        resizeMode="scaleAspectFit"
        style={{ position: 'absolute', left: 22 }}
      />
      <View style={{ flex: 1 }}>
        <ThemedText style={{ fontSize: 16, fontWeight: '600' }}>
          {formatAmount(entry.amount)}
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={{ fontSize: 14 }}>
          {formatTime(entry.timestamp)}
        </ThemedText>
      </View>
      <Pressable
        onPress={handleRemove}
        hitSlop={8}
        style={{
          padding: 8,
        }}
      >
        <SymbolView
          name="xmark.circle.fill"
          tintColor={theme.textSecondary}
          size={22}
          resizeMode="scaleAspectFit"
        />
      </Pressable>
    </Animated.View>
  );
}

interface WaterEntryListProps {
  entries: WaterEntry[];
  onRemove: (id: string) => void;
}

export function WaterEntryList({ entries, onRemove }: WaterEntryListProps) {
  const theme = useTheme();
  const sortedEntries = [...entries].sort((a, b) => b.timestamp - a.timestamp);

  if (entries.length === 0) {
    return (
      <View
        style={{
          alignItems: 'center',
          padding: 32,
          gap: 12,
        }}
      >
        <SymbolView
          name="drop"
          tintColor={theme.textSecondary}
          size={48}
          resizeMode="scaleAspectFit"
        />
        <ThemedText themeColor="textSecondary" style={{ textAlign: 'center' }}>
          No water logged today yet.{'\n'}Tap a button above to add water.
        </ThemedText>
      </View>
    );
  }

  return (
    <View style={{ gap: 8 }}>
      <ThemedText
        themeColor="textSecondary"
        style={{ fontSize: 14, fontWeight: '600', textTransform: 'uppercase' }}
      >
        {"Today's Log"}
      </ThemedText>
      {sortedEntries.map((entry, index) => (
        <WaterEntryItem key={entry.id} entry={entry} onRemove={onRemove} index={index} />
      ))}
    </View>
  );
}
