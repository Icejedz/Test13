import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HistoryScreen from './screens/HistoryScreen';

import LoginScreen from './screens/LoginScreen';
import UserHomeScreen from './screens/UserHomeScreen';
import AdminDashboard from './screens/AdminDashboard';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'เข้าสู่ระบบ' }} />
        <Stack.Screen name="UserHome" component={UserHomeScreen} options={{ title: 'ยืมหนังสือ (User)' }} />
        <Stack.Screen name="AdminDash" component={AdminDashboard} options={{ title: 'ผู้ดูแลระบบ (Admin)' }} />
        <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'ประวัติการยืม' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}