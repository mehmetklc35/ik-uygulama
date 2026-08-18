// Bu ekran artık currentUser.role'e bakıp İKİ FARKLI arayüz gösteriyor.
// Aynı dosya, "if" ile dallanıyor -> ayrı ayrı iki dosya yazmaktan daha az
// tekrar (duplication) demek, çünkü ortak kısımlar (stiller, layout) paylaşılıyor.
//
// TASARIM NOTU: Üstte tam genişlikte koyu gradyanlı bir "hero" alan var,
// içerik kartları bunun üstüne hafifçe taşarak (negatif margin) oturuyor.
// Bu, düz beyaz arkaplan + kartlar yerine daha katmanlı/modern bir his veriyor.

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadow, fonts, gradients } from '../theme/theme';
import { useAuth } from '../context/AuthContext';
import { useLeaves } from '../context/LeaveContext';
import { useEmployees } from '../context/EmployeeContext';
import { useAttendance } from '../context/AttendanceContext';
import SummaryCard from '../components/SummaryCard';
import { diffHoursMinutes } from '../utils/format';

function statusStyle(status) {
  if (status === 'Onaylandı') return { color: colors.success };
  if (status === 'Reddedildi') return { color: colors.danger };
  return { color: colors.warning };
}

function LeaveRow({ item, showName }) {
  return (
    <View style={[styles.leaveRow, shadow.sm]}>
      <View style={{ flex: 1 }}>
        {showName && <Text style={styles.leaveName}>{item.employeeName}</Text>}
        <Text style={styles.leaveType}>{item.type}</Text>
      </View>
      <Text style={[styles.statusBadge, statusStyle(item.status)]}>{item.status}</Text>
    </View>
  );
}

// Çalışanın giriş/çıkış yaptığı kart. today.checkIn/checkOut durumuna göre
// üç farklı hal gösteriyor: hiç giriş yapılmamış / giriş yapılmış-çıkış bekleniyor / gün tamamlanmış.
function AttendanceCard({ navigation }) {
  const { currentUser } = useAuth();
  const { getTodayRecord, checkIn, checkOut } = useAttendance();
  const today = getTodayRecord(currentUser.id);

  return (
    <View style={[styles.attendanceCard, shadow.md]}>
      <View style={{ flex: 1 }}>
        <Text style={styles.attendanceLabel}>BUGÜNKÜ MESAİ</Text>
        {!today && <Text style={styles.attendanceStatus}>Henüz giriş yapmadın</Text>}
        {today && !today.checkOut && (
          <Text style={styles.attendanceStatus}>Giriş: {today.checkIn}</Text>
        )}
        {today && today.checkOut && (
          <Text style={styles.attendanceStatus}>
            {today.checkIn} – {today.checkOut}  ·  {diffHoursMinutes(today.checkIn, today.checkOut)}
          </Text>
        )}
        <TouchableOpacity onPress={() => navigation.navigate('MyAttendance')}>
          <Text style={styles.attendanceLink}>Mesai geçmişim →</Text>
        </TouchableOpacity>
      </View>

      {!today && (
        <TouchableOpacity activeOpacity={0.85} onPress={() => checkIn(currentUser.id)}>
          <LinearGradient colors={gradients.flow} start={{x:0,y:0}} end={{x:1,y:1}} style={styles.checkButton}>
            <Ionicons name="log-in-outline" size={16} color="#fff" />
            <Text style={styles.checkButtonText}>Giriş Yap</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}
      {today && !today.checkOut && (
        <TouchableOpacity activeOpacity={0.85} onPress={() => checkOut(currentUser.id)}>
          <LinearGradient colors={['#EF4444','#B91C1C']} start={{x:0,y:0}} end={{x:1,y:1}} style={styles.checkButton}>
            <Ionicons name="log-out-outline" size={16} color="#fff" />
            <Text style={styles.checkButtonText}>Çıkış Yap</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}
      {today && today.checkOut && (
        <View style={styles.doneBadge}>
          <Ionicons name="checkmark-circle" size={24} color={colors.success} />
        </View>
      )}
    </View>
  );
}

function Hero({ eyebrow, title, subtitle }) {
  const insets = useSafeAreaInsets();
  return (
    <LinearGradient colors={gradients.hero} start={{x:0,y:0}} end={{x:1,y:1}} style={[styles.hero, { paddingTop: insets.top + spacing.md }]}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.greeting}>{title}</Text>
      <Text style={styles.subGreeting}>{subtitle}</Text>
    </LinearGradient>
  );
}

export default function HomeScreen({ navigation }) {
  const { currentUser } = useAuth();
  const { requests } = useLeaves();
  const { employees } = useEmployees();
  const { getTodayCheckedInCount } = useAttendance();
  const isAdmin = currentUser.role === 'admin';
  const firstName = currentUser.name.split(' ')[0];

  if (isAdmin) {
    const pendingCount = requests.filter((r) => r.status === 'Bekliyor').length;
    const recent = requests.slice(0, 3);
    const checkedInToday = getTodayCheckedInCount(employees.map((e) => e.id));

    return (
      <View style={styles.container}>
        <Hero eyebrow="HÜNER MÜHENDİSLİK" title={`Merhaba ${firstName}`} subtitle="Şirket geneli özet" />
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.row}>
            <SummaryCard icon="people-outline" label="Toplam Çalışan" value={employees.length} gradientColors={[colors.primary, colors.primaryDark]} />
            <SummaryCard icon="time-outline" label="Bekleyen İzin" value={pendingCount} gradientColors={['#F59E0B', '#B45309']} />
          </View>
          <View style={styles.row}>
            <SummaryCard
              icon="checkmark-done-outline"
              label="Bugün Giriş Yapan"
              value={`${checkedInToday} / ${employees.length}`}
              gradientColors={['#22C55E', '#15803D']}
            />
          </View>

          <Text style={styles.sectionTitle}>Son İzin Talepleri</Text>
          {recent.map((item) => (
            <LeaveRow key={item.id} item={item} showName />
          ))}
        </ScrollView>
      </View>
    );
  }

  // --- Çalışan (employee) görünümü ---
  const myRequests = requests.filter((r) => r.employeeId === currentUser.id);
  const myPending = myRequests.filter((r) => r.status === 'Bekliyor').length;

  return (
    <View style={styles.container}>
      <Hero eyebrow="HÜNER MÜHENDİSLİK" title={`Merhaba ${firstName}`} subtitle={`${currentUser.position} · ${currentUser.department}`} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <AttendanceCard navigation={navigation} />

        <View style={styles.row}>
          <SummaryCard icon="calendar-outline" label="Bekleyen İzin Talebim" value={myPending} gradientColors={['#F59E0B', '#B45309']} />
          <SummaryCard icon="briefcase-outline" label="İşe Başlama" value={currentUser.startDate} gradientColors={[colors.primary, colors.primaryDark]} />
        </View>

        <Text style={styles.sectionTitle}>İzin Geçmişim</Text>
        {myRequests.length === 0 ? (
          <Text style={styles.emptyText}>Henüz izin talebin yok.</Text>
        ) : (
          myRequests.map((item) => <LeaveRow key={item.id} item={item} />)
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  hero: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  eyebrow: {
    fontFamily: fonts.bodyBold,
    fontSize: 10,
    color: colors.accentLight,
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  greeting: { fontSize: 21, fontFamily: fonts.display, color: '#fff' },
  subGreeting: { fontSize: 12, fontFamily: fonts.body, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  scrollContent: { padding: spacing.md, paddingTop: 0, marginTop: -spacing.xs },
  row: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm },
  sectionTitle: { fontSize: 16, fontFamily: fonts.displaySemi, color: colors.text, marginTop: spacing.sm, marginBottom: spacing.sm },
  leaveRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card,
    borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.sm,
  },
  leaveName: { fontSize: 14, fontFamily: fonts.bodySemi, color: colors.text },
  leaveType: { fontSize: 12, fontFamily: fonts.body, color: colors.textMuted, marginTop: 2 },
  statusBadge: { fontSize: 12, fontFamily: fonts.bodyBold },
  emptyText: { fontSize: 13, color: colors.textMuted, fontFamily: fonts.body, fontStyle: 'italic' },
  attendanceCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card,
    borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.md,
  },
  attendanceLabel: { fontSize: 11, color: colors.textMuted, fontFamily: fonts.bodyBold, letterSpacing: 0.6 },
  attendanceStatus: { fontSize: 15, color: colors.text, fontFamily: fonts.displaySemi, marginTop: 4 },
  attendanceLink: { fontSize: 12, color: colors.accentDeep, fontFamily: fonts.bodySemi, marginTop: 8 },
  checkButton: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: spacing.md, paddingVertical: 11, borderRadius: radius.md,
  },
  checkButtonText: { color: '#fff', fontFamily: fonts.bodyBold, fontSize: 13 },
  doneBadge: { paddingHorizontal: spacing.sm },
});
