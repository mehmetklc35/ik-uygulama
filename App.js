import 'react-native-gesture-handler';

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { LeaveProvider } from './src/context/LeaveContext';
import RootNavigator from './src/navigation/RootNavigator';
import LoginScreen from './src/screens/LoginScreen';

function Gate() {
  const { currentUser } = useAuth();
  return currentUser ? <RootNavigator /> : <LoginScreen />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        {/* LeaveProvider, AuthProvider'ın İÇİNDE olabilir çünkü izin verisi
            kullanıcı bilgisine bağımlı değil, ayrı bir veri kaynağı. */}
        <LeaveProvider>
          <Gate />
        </LeaveProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
