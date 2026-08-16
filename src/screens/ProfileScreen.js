import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../theme/theme';
import { useAuth } from '../context/AuthContext';

const MENU = [
  { icon: 'person-outline', label: 'Hesap Bilgilerim' },
  { icon: 'notifications-outline', label: 'Bildirimler' },
  { icon: 'lock-closed-outline', label: 'Güvenlik' },
  { icon: 'help-circle-outline', label: 'Yardım & Destek' },
];

function initials(name) {
  return name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase();
}

export default function ProfileScreen() {
  const { currentUser, logout } = useAuth();

  function confirmLogout() {
    // Alert.alert: React Native'in yerleşik onay penceresi.
    // Web'deki window.confirm()'ün mobil karşılığı diyebiliriz.
    Alert.alert('Çıkış yap', 'Hesabından çıkış yapmak istediğine emin misin?', [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Çıkış Yap', style: 'destructive', onPress: logout },
    ]);
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials(currentUser.name)}</Text>
        </View>
        <Text style={styles.name}>{currentUser.name}</Text>
        <Text style={styles.email}>{currentUser.email}</Text>
        <View style={styles.roleBadge}>
          <Text style={styles.roleBadgeText}>
            {currentUser.role === 'admin' ? 'Yönetici' : 'Çalışan'}
          </Text>
        </View>
      </View>

      <View style={styles.menu}>
        {MENU.map((item) => (
          <TouchableOpacity key={item.label} style={styles.menuRow}>
            <Ionicons name={item.icon} size={20} color={colors.primary} style={{ width: 30 }} />
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={confirmLogout}>
        <Ionicons name="log-out-outline" size={18} color={colors.danger} />
        <Text style={styles.logoutText}>Çıkış Yap</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { alignItems: 'center', paddingVertical: spacing.lg },
  avatar: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 22 },
  name: { fontSize: 18, fontWeight: '700', color: colors.text },
  email: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  roleBadge: {
    backgroundColor: colors.primary + '20', paddingHorizontal: spacing.sm, paddingVertical: 4,
    borderRadius: radius.sm, marginTop: spacing.sm,
  },
  roleBadgeText: { fontSize: 11, fontWeight: '700', color: colors.primary },
  menu: { backgroundColor: colors.card, marginHorizontal: spacing.md, borderRadius: radius.md, overflow: 'hidden' },
  menuRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md, paddingHorizontal: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border,
  },
  menuLabel: { flex: 1, fontSize: 14, color: colors.text, fontWeight: '500' },
  logoutButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm,
    marginHorizontal: spacing.md, marginTop: spacing.lg, paddingVertical: spacing.md,
    backgroundColor: colors.card, borderRadius: radius.md,
  },
  logoutText: { color: colors.danger, fontWeight: '700', fontSize: 14 },
});
