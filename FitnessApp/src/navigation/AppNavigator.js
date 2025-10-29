import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import WorkoutLogScreen from '../screens/WorkoutLogScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="WorkoutLog" component={WorkoutLogScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
