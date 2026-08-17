import 'react-native-gesture-handler';

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { LeaveProvider } from './src/context/LeaveContext';
import { EmployeeProvider } from './src/context/EmployeeContext';
import { PayrollProvider } from './src/context/PayrollContext';
import RootNavigator from './src/navigation/RootNavigator';
import LoginScreen from './src/screens/LoginScreen';

function Gate() {
  const { currentUser } = useAuth();
  return currentUser ? <RootNavigator /> : <LoginScreen />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <EmployeeProvider>
        <AuthProvider>
          <LeaveProvider>
            <PayrollProvider>
              <Gate />
            </PayrollProvider>
          </LeaveProvider>
        </AuthProvider>
      </EmployeeProvider>
    </SafeAreaProvider>
  );
}
