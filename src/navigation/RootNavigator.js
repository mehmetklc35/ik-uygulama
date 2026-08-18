// EN ÖNEMLİ DEĞİŞİKLİK BURADA:
// Tab.Navigator'a sabit bir ekran listesi vermek yerine, currentUser.role'e
// bakıp FARKLI ekran setleri render ediyoruz. Admin ve çalışan aynı uygulamayı
// açıyor ama navigasyon (ve dolayısıyla erişebildikleri ekranlar) tamamen farklı.

import React from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import EmployeesScreen from '../screens/EmployeesScreen';
import EmployeeDetailScreen from '../screens/EmployeeDetailScreen';
import EmployeeFormScreen from '../screens/EmployeeFormScreen';
import LeaveScreen from '../screens/LeaveScreen';
import LeaveRequestFormScreen from '../screens/LeaveRequestFormScreen';
import PayrollListScreen from '../screens/PayrollListScreen';
import PayslipDetailScreen from '../screens/PayslipDetailScreen';
import PerformanceListScreen from '../screens/PerformanceListScreen';
import PerformanceDetailScreen from '../screens/PerformanceDetailScreen';
import PerformanceFormScreen from '../screens/PerformanceFormScreen';
import AnnouncementsListScreen from '../screens/AnnouncementsListScreen';
import AnnouncementDetailScreen from '../screens/AnnouncementDetailScreen';
import AnnouncementFormScreen from '../screens/AnnouncementFormScreen';
import AttendanceListScreen from '../screens/AttendanceListScreen';
import AdminScreen from '../screens/AdminScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors, fonts } from '../theme/theme';
import { useAuth } from '../context/AuthContext';
import { useAnnouncements } from '../context/AnnouncementContext';

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();
const EmployeesStack = createNativeStackNavigator();
const LeaveStack = createNativeStackNavigator();
const PayrollStack = createNativeStackNavigator();
const PerformanceStack = createNativeStackNavigator();
const AnnouncementsStack = createNativeStackNavigator();

// Tüm stack'lerin üst başlık (header) görünümü bundan geliyor - Sora fontu,
// gölgesiz düz çizgi, marka lacivert/siyahı. Tek yerden tüm ekranlara yayılıyor.
const stackHeaderOptions = {
  headerStyle: { backgroundColor: colors.card },
  headerTitleStyle: { fontFamily: fonts.displaySemi, fontSize: 17, color: colors.text },
  headerTintColor: colors.primary,
  headerShadowVisible: false,
};

// Ana Sayfa'yı kendi stack'ine sardık ki "Mesai geçmişim" linkine tıklayınca
// YENİ BİR SEKME eklemeden aynı sekme içinde bir üst ekrana geçebilelim.
function HomeStackScreen() {
  return (
    <HomeStack.Navigator screenOptions={stackHeaderOptions}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
      <HomeStack.Screen name="MyAttendance" component={AttendanceListScreen} options={{ title: 'Mesai Geçmişim' }} />
    </HomeStack.Navigator>
  );
}

function EmployeesStackScreen() {
  return (
    <EmployeesStack.Navigator screenOptions={stackHeaderOptions}>
      <EmployeesStack.Screen name="EmployeesList" component={EmployeesScreen} options={{ headerShown: false }} />
      <EmployeesStack.Screen name="EmployeeDetail" component={EmployeeDetailScreen} options={{ title: 'Çalışan Detayı' }} />
      <EmployeesStack.Screen
        name="EmployeeForm"
        component={EmployeeFormScreen}
        options={({ route }) => ({
          title: route.params?.mode === 'edit' ? 'Çalışanı Düzenle' : 'Yeni Çalışan',
        })}
      />
      {/* Admin, bir çalışanın detayından bordro geçmişine bakabiliyor.
          Aynı PayrollListScreen/PayslipDetailScreen bileşenlerini, çalışanın
          kendi "Bordrom" sekmesindeki stack'te de kullanıyoruz (kod tekrarı yok). */}
      <EmployeesStack.Screen
        name="EmployeePayroll"
        component={PayrollListScreen}
        options={{ title: 'Bordro Geçmişi' }}
      />
      <EmployeesStack.Screen
        name="PayslipDetail"
        component={PayslipDetailScreen}
        options={{ title: 'Bordro Detayı' }}
      />
      <EmployeesStack.Screen
        name="EmployeePerformance"
        component={PerformanceListScreen}
        options={{ title: 'Performans Değerlendirmeleri' }}
      />
      <EmployeesStack.Screen
        name="PerformanceDetail"
        component={PerformanceDetailScreen}
        options={{ title: 'Değerlendirme Detayı' }}
      />
      <EmployeesStack.Screen
        name="PerformanceForm"
        component={PerformanceFormScreen}
        options={{ title: 'Yeni Değerlendirme' }}
      />
      <EmployeesStack.Screen
        name="EmployeeAttendance"
        component={AttendanceListScreen}
        options={{ title: 'Mesai Geçmişi' }}
      />
    </EmployeesStack.Navigator>
  );
}

function LeaveStackScreen() {
  return (
    <LeaveStack.Navigator screenOptions={stackHeaderOptions}>
      <LeaveStack.Screen name="LeaveList" component={LeaveScreen} options={{ headerShown: false }} />
      <LeaveStack.Screen
        name="LeaveRequestForm"
        component={LeaveRequestFormScreen}
        options={{ title: 'Yeni İzin Talebi' }}
      />
    </LeaveStack.Navigator>
  );
}

// Çalışanın kendi "Bordrom" sekmesi: liste -> detay.
function PayrollStackScreen() {
  return (
    <PayrollStack.Navigator screenOptions={stackHeaderOptions}>
      <PayrollStack.Screen name="PayrollList" component={PayrollListScreen} options={{ headerShown: false }} />
      <PayrollStack.Screen name="PayslipDetail" component={PayslipDetailScreen} options={{ title: 'Bordro Detayı' }} />
    </PayrollStack.Navigator>
  );
}

// Çalışanın kendi "Performansım" sekmesi: sadece görüntüleme, ekleme yok
// (çünkü sadece admin yeni değerlendirme oluşturabiliyor).
function PerformanceStackScreen() {
  return (
    <PerformanceStack.Navigator screenOptions={stackHeaderOptions}>
      <PerformanceStack.Screen name="PerformanceList" component={PerformanceListScreen} options={{ headerShown: false }} />
      <PerformanceStack.Screen name="PerformanceDetail" component={PerformanceDetailScreen} options={{ title: 'Değerlendirme Detayı' }} />
    </PerformanceStack.Navigator>
  );
}

// Duyurular hem admin hem çalışan için ORTAK bir sekme - kişiye özel değil,
// bu yüzden isAdmin dallanmasının DIŞINDA, herkesin göreceği yerde tanımlanacak.
function AnnouncementsStackScreen() {
  return (
    <AnnouncementsStack.Navigator screenOptions={stackHeaderOptions}>
      <AnnouncementsStack.Screen name="AnnouncementsList" component={AnnouncementsListScreen} options={{ headerShown: false }} />
      <AnnouncementsStack.Screen name="AnnouncementDetail" component={AnnouncementDetailScreen} options={{ title: 'Duyuru' }} />
      <AnnouncementsStack.Screen name="AnnouncementForm" component={AnnouncementFormScreen} options={{ title: 'Yeni Duyuru' }} />
    </AnnouncementsStack.Navigator>
  );
}

// Her sekme adının hangi ikonla eşleştiğini burada tanımlıyoruz.
// Admin ve çalışan sekme isimleri kısmen farklı olduğu için ikisini de listeye ekledik.
const TAB_ICONS = {
  'Ana Sayfa': 'home-outline',
  'Duyurular': 'megaphone-outline',
  'Çalışanlar': 'people-outline',
  'Yönetim': 'shield-checkmark-outline',
  'İzinlerim': 'calendar-outline',
  'Bordrom': 'cash-outline',
  'Performansım': 'star-outline',
  'Profil': 'person-outline',
};

export default function RootNavigator() {
  const { currentUser } = useAuth();
  const { getUnreadCount } = useAnnouncements();
  const isAdmin = currentUser.role === 'admin';
  const unreadAnnouncements = getUnreadCount(currentUser.id);
  // Cihazın alt güvenli alanı (gesture bar / home indicator) - sekme
  // çubuğunu bunun ÜSTÜNE oturtmazsak, sistemin geri tuşu/gesture alanıyla
  // çakışıp yanlış dokunmalara sebep oluyor.
  const insets = useSafeAreaInsets();
  const tabBarHeight = 52 + insets.bottom;

  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="Profil"
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarLabelStyle: { fontFamily: fonts.bodySemi, fontSize: 10.5, marginTop: -2 },
          tabBarStyle: {
            height: tabBarHeight,
            paddingTop: 8,
            paddingBottom: Math.max(insets.bottom, 10),
            borderTopWidth: 0,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 10,
          },
          tabBarIcon: ({ color, size, focused }) => (
            <View
              style={{
                backgroundColor: focused ? colors.accent + '1A' : 'transparent',
                paddingHorizontal: 16,
                paddingVertical: 3,
                borderRadius: 14,
              }}
            >
              <Ionicons name={TAB_ICONS[route.name]} size={size - 2} color={color} />
            </View>
          ),
        })}
      >
        <Tab.Screen name="Ana Sayfa" component={HomeStackScreen} />

        <Tab.Screen
          name="Duyurular"
          component={AnnouncementsStackScreen}
          options={{ tabBarBadge: unreadAnnouncements > 0 ? unreadAnnouncements : undefined }}
        />

        {isAdmin ? (
          <>
            <Tab.Screen name="Çalışanlar" component={EmployeesStackScreen} />
            <Tab.Screen name="Yönetim" component={AdminScreen} />
          </>
        ) : (
          <>
            <Tab.Screen name="İzinlerim" component={LeaveStackScreen} />
            <Tab.Screen name="Bordrom" component={PayrollStackScreen} />
            <Tab.Screen name="Performansım" component={PerformanceStackScreen} />
          </>
        )}

        <Tab.Screen name="Profil" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
