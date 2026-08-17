// Bu ekran artık currentUser.role'e bakıp İKİ FARKLI arayüz gösteriyor.
// Aynı dosya, "if" ile dallanıyor -> ayrı ayrı iki dosya yazmaktan daha az
// tekrar (duplication) demek, çünkü ortak kısımlar (stiller, layout) paylaşılıyor.

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing } from '../theme/theme';
import { useAuth } from '../context/AuthContext';
import { useLeaves } from '../context/LeaveContext';
import { useEmployees } from '../context/EmployeeContext';
import SummaryCard from '../components/SummaryCard';

function statusStyle(status) {
  if (status === 'Onaylandı') return { color: colors.success };
  if (status === 'Reddedildi') return { color: colors.danger };
  return { color: colors.warning };
}

function LeaveRow({ item, showName }) {
  return (
    <View style={styles.leaveRow}>
      <View style={{ flex: 1 }}>
        {showName && <Text style={styles.leaveName}>{item.employeeName}</Text>}
        <Text style={styles.leaveType}>{item.type}</Text>
      </View>
      <Text style={[styles.statusBadge, statusStyle(item.status)]}>{item.status}</Text>
    </View>
  );
}

export default function HomeScreen() {
  const { currentUser } = useAuth();
  const { requests } = useLeaves();
  const { employees } = useEmployees();
  const isAdmin = currentUser.role === 'admin';

  if (isAdmin) {
    const pendingCount = requests.filter((r) => r.status === 'Bekliyor').length;
    const recent = requests.slice(0, 3);

    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView contentContainerStyle={{ padding: spacing.md }}>
          <Text style={styles.greeting}>Merhaba {currentUser.name.split(' ')[0]} 👋</Text>
          <Text style={styles.subGreeting}>Şirket geneli özet</Text>

          <View style={styles.row}>
            <SummaryCard icon="people-outline" label="Toplam Çalışan" value={employees.length} color={colors.primary} />
            <SummaryCard icon="time-outline" label="Bekleyen İzin" value={pendingCount} color={colors.warning} />
          </View>

          <Text style={styles.sectionTitle}>Son İzin Talepleri</Text>
          {recent.map((item) => (
            <LeaveRow key={item.id} item={item} showName />
          ))}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // --- Çalışan (employee) görünümü ---
  const myRequests = requests.filter((r) => r.employeeId === currentUser.id);
  const myPending = myRequests.filter((r) => r.status === 'Bekliyor').length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: spacing.md }}>
        <Text style={styles.greeting}>Merhaba {currentUser.name.split(' ')[0]} 👋</Text>
        <Text style={styles.subGreeting}>{currentUser.position} · {currentUser.department}</Text>

        <View style={styles.row}>
          <SummaryCard icon="calendar-outline" label="Bekleyen İzin Talebim" value={myPending} color={colors.warning} />
          <SummaryCard icon="briefcase-outline" label="İşe Başlama" value={currentUser.startDate} color={colors.primary} />
        </View>

        <Text style={styles.sectionTitle}>İzin Geçmişim</Text>
        {myRequests.length === 0 ? (
          <Text style={styles.emptyText}>Henüz izin talebin yok.</Text>
        ) : (
          myRequests.map((item) => <LeaveRow key={item.id} item={item} />)
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  greeting: { fontSize: 24, fontWeight: '700', color: colors.text },
  subGreeting: { fontSize: 14, color: colors.textMuted, marginBottom: spacing.md },
  row: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.text, marginTop: spacing.sm, marginBottom: spacing.sm },
  leaveRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card,
    borderRadius: 12, padding: spacing.md, marginBottom: spacing.sm,
  },
  leaveName: { fontSize: 14, fontWeight: '600', color: colors.text },
  leaveType: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  statusBadge: { fontSize: 12, fontWeight: '700' },
  emptyText: { fontSize: 13, color: colors.textMuted, fontStyle: 'italic' },
});
