import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius, fonts } from '../theme/theme';
import { useAuth } from '../context/AuthContext';
import { useAttendance } from '../context/AttendanceContext';
import { diffHoursMinutes } from '../utils/format';

export default function AttendanceListScreen({ route }) {
  const { currentUser } = useAuth();
  const { getRecordsForEmployee } = useAttendance();

  const employeeId = route?.params?.employeeId ?? currentUser.id;
  const employeeName = route?.params?.employeeName;
  const records = getRecordsForEmployee(employeeId);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>{employeeName ? `${employeeName} - Mesai` : 'Mesai Geçmişim'}</Text>

      <FlatList
        data={records}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.md }}
        ListEmptyComponent={<Text style={styles.emptyText}>Henüz mesai kaydı yok.</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.date}>{item.date}</Text>
              <Text style={styles.times}>
                Giriş: {item.checkIn ?? '—'}   Çıkış: {item.checkOut ?? '—'}
              </Text>
            </View>
            <Text style={styles.duration}>
              {item.checkIn && item.checkOut ? diffHoursMinutes(item.checkIn, item.checkOut) : '—'}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  title: {
    fontSize: 22, fontFamily: fonts.display, color: colors.text,
    paddingHorizontal: spacing.md, paddingTop: spacing.sm, marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card,
    borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.sm,
  },
  date: { fontSize: 15, fontWeight: '600', color: colors.text },
  times: { fontSize: 12, color: colors.textMuted, marginTop: 4 },
  duration: { fontSize: 14, fontWeight: '700', color: colors.primary, marginLeft: spacing.sm },
  emptyText: { fontSize: 13, color: colors.textMuted, fontStyle: 'italic', textAlign: 'center', marginTop: spacing.lg },
});
