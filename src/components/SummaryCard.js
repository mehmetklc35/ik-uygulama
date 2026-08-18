// Hem HomeScreen hem AdminScreen aynı "özet kartı" görünümünü kullanıyor.
// Yatay (ikon solda, sayı+etiket sağda) düzen - eskiden dikey yığılan
// (ikon üstte, sayı altta, etiket en altta) haliyle çok daha uzundu.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadow, fonts } from '../theme/theme';

export default function SummaryCard({ icon, label, value, gradientColors }) {
  const grad = gradientColors || [colors.primary, colors.primaryDark];

  return (
    <View style={[styles.card, shadow.sm]}>
      <LinearGradient
        colors={grad}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.iconWrap}
      >
        <Ionicons name={icon} size={15} color="#fff" />
      </LinearGradient>
      <View style={{ flex: 1 }}>
        <Text style={styles.value} numberOfLines={1}>{value}</Text>
        <Text style={styles.label} numberOfLines={1}>{label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    gap: spacing.sm,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: { fontSize: 15, fontFamily: fonts.display, color: colors.text },
  label: { fontSize: 10.5, fontFamily: fonts.body, color: colors.textMuted, marginTop: 1 },
});
