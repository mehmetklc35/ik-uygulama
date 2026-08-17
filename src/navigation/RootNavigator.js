// EN ÖNEMLİ DEĞİŞİKLİK BURADA:
// Tab.Navigator'a sabit bir ekran listesi vermek yerine, currentUser.role'e
// bakıp FARKLI ekran setleri render ediyoruz. Admin ve çalışan aynı uygulamayı
// açıyor ama navigasyon (ve dolayısıyla erişebildikleri ekranlar) tamamen farklı.

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import EmployeesScreen from '../screens/EmployeesScreen';
import EmployeeDetailScreen from '../screens/EmployeeDetailScreen';
import EmployeeFormScreen from '../screens/EmployeeFormScreen';
import LeaveScreen from '../screens/LeaveScreen';
import LeaveRequestFormScreen from '../screens/LeaveRequestFormScreen';
import PayrollListScreen from '../screens/PayrollListScreen';
import PayslipDetailScreen from '../screens/PayslipDetailScreen';
import AdminScreen from '../screens/AdminScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors } from '../theme/theme';
import { useAuth } from '../context/AuthContext';

const Tab = createBottomTabNavigator();
const EmployeesStack = createNativeStackNavigator();
const LeaveStack = createNativeStackNavigator();
const PayrollStack = createNativeStackNavigator();

function EmployeesStackScreen() {
  return (
    <EmployeesStack.Navigator>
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
    </EmployeesStack.Navigator>
  );
}

function LeaveStackScreen() {
  return (
    <LeaveStack.Navigator>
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
    <PayrollStack.Navigator>
      <PayrollStack.Screen name="PayrollList" component={PayrollListScreen} options={{ headerShown: false }} />
      <PayrollStack.Screen name="PayslipDetail" component={PayslipDetailScreen} options={{ title: 'Bordro Detayı' }} />
    </PayrollStack.Navigator>
  );
}

// Her sekme adının hangi ikonla eşleştiğini burada tanımlıyoruz.
// Admin ve çalışan sekme isimleri kısmen farklı olduğu için ikisini de listeye ekledik.
const TAB_ICONS = {
  'Ana Sayfa': 'home-outline',
  'Çalışanlar': 'people-outline',
  'Yönetim': 'shield-checkmark-outline',
  'İzinlerim': 'calendar-outline',
  'Bordrom': 'cash-outline',
  'Profil': 'person-outline',
};

export default function RootNavigator() {
  const { currentUser } = useAuth();
  const isAdmin = currentUser.role === 'admin';

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name={TAB_ICONS[route.name]} size={size} color={color} />
          ),
        })}
      >
        <Tab.Screen name="Ana Sayfa" component={HomeScreen} />

        {isAdmin ? (
          <>
            <Tab.Screen name="Çalışanlar" component={EmployeesStackScreen} />
            <Tab.Screen name="Yönetim" component={AdminScreen} />
          </>
        ) : (
          <>
            <Tab.Screen name="İzinlerim" component={LeaveStackScreen} />
            <Tab.Screen name="Bordrom" component={PayrollStackScreen} />
          </>
        )}

        <Tab.Screen name="Profil" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
