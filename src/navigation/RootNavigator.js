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
import LeaveScreen from '../screens/LeaveScreen';
import AdminScreen from '../screens/AdminScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors } from '../theme/theme';
import { useAuth } from '../context/AuthContext';

const Tab = createBottomTabNavigator();
const EmployeesStack = createNativeStackNavigator();

function EmployeesStackScreen() {
  return (
    <EmployeesStack.Navigator>
      <EmployeesStack.Screen name="EmployeesList" component={EmployeesScreen} options={{ headerShown: false }} />
      <EmployeesStack.Screen name="EmployeeDetail" component={EmployeeDetailScreen} options={{ title: 'Çalışan Detayı' }} />
    </EmployeesStack.Navigator>
  );
}

// Her sekme adının hangi ikonla eşleştiğini burada tanımlıyoruz.
// Admin ve çalışan sekme isimleri kısmen farklı olduğu için ikisini de listeye ekledik.
const TAB_ICONS = {
  'Ana Sayfa': 'home-outline',
  'Çalışanlar': 'people-outline',
  'Yönetim': 'shield-checkmark-outline',
  'İzinlerim': 'calendar-outline',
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
          <Tab.Screen name="İzinlerim" component={LeaveScreen} />
        )}

        <Tab.Screen name="Profil" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
