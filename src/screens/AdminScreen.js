import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, fonts } from '../theme/theme';
import { useLeaves } from '../context/LeaveContext';

function badgeColor(status) {
  if (status === 'Onaylandı') return colors.success;
  if (status === 'Reddedildi') return colors.danger;
  return colors.warning;
}

export default function AdminScreen() {
  const { requests, updateStatus } = useLeaves();
  const pending = requests.filter((r) => r.status === 'Bekliyor');
  const resolved = requests.filter((r) => r.status !== 'Bekliyor');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>Yönetim</Text>
      <Text style={styles.subtitle}>İzin taleplerini onayla veya reddet</Text>

      <ScrollView contentContainerStyle={{ padding: spacing.md }}>
        <Text style={styles.sectionTitle}>
          Bekleyen Talepler {pending.length > 0 && `(${pending.length})`}
        </Text>

        {pending.length === 0 ? (
          <Text style={styles.emptyText}>Bekleyen talep yok 🎉</Text>
        ) : (
          pending.map((item) => (
            <View key={item.id} style={styles.card}>
              <Text style={styles.name}>{item.employeeName}</Text>
              <Text style={styles.type}>{item.type}</Text>
              <Text style={styles.dates}>{item.startDate} – {item.endDate}</Text>

              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={[styles.actionButton, styles.approveButton]}
                  onPress={() => updateStatus(item.id, 'Onaylandı')}
                >
                  <Ionicons name="checkmark" size={16} color="#fff" />
                  <Text style={styles.actionText}>Onayla</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.actionButton, styles.rejectButton]}
                  onPress={() => updateStatus(item.id, 'Reddedildi')}
                >
                  <Ionicons name="close" size={16} color="#fff" />
                  <Text style={styles.actionText}>Reddet</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        <Text style={styles.sectionTitle}>Geçmiş</Text>
        {resolved.map((item) => (
          <View key={item.id} style={styles.historyRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.employeeName}</Text>
              <Text style={styles.type}>{item.type}</Text>
            </View>
            <Text style={[styles.badge, { color: badgeColor(item.status) }]}>{item.status}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  title: { fontSize: 24, fontFamily: fonts.display, color: colors.text, paddingHorizontal: spacing.md, paddingTop: spacing.sm },
  subtitle: { fontSize: 13, color: colors.textMuted, paddingHorizontal: spacing.md, marginTop: 2 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: colors.text, marginTop: spacing.sm, marginBottom: spacing.sm },
  emptyText: { fontSize: 13, color: colors.textMuted, fontStyle: 'italic', marginBottom: spacing.md },
  card: { backgroundColor: colors.card, borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.sm },
  name: { fontSize: 15, fontWeight: '600', color: colors.text },
  type: { fontSize: 13, color: colors.textMuted, marginTop: 4 },
  dates: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  actionRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  actionButton: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    paddingVertical: 10, borderRadius: radius.sm,
  },
  approveButton: { backgroundColor: colors.success },
  rejectButton: { backgroundColor: colors.danger },
  actionText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  historyRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card,
    borderRadius: radius.sm, padding: spacing.md, marginBottom: spacing.sm,
  },
  badge: { fontSize: 12, fontWeight: '700' },
});
