import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Dashboard from '../screens/Dashboard';
import StudentList from '../screens/StudentList';
import StudentDetail from '../screens/StudentDetail';
import AddEditStudent from '../screens/AddEditStudent';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Dashboard"
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#0F172A' }, // Slate-900 for dark theme
      }}
    >
      <Stack.Screen name="Dashboard" component={Dashboard} />
      <Stack.Screen name="StudentList" component={StudentList} />
      <Stack.Screen name="StudentDetail" component={StudentDetail} />
      <Stack.Screen name="AddEditStudent" component={AddEditStudent} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
