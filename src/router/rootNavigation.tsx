import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppRouters from '../utils/router';
import Login from '../screen/login';
import Home from '../screen/home';
import Detail from '../screen/detail';

const Stack = createNativeStackNavigator();

const RootNavigation: FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitle: 'Giriş',
        headerTintColor: 'white',
        headerStyle: {
          backgroundColor: 'rgba(17, 105, 212, 0.74)',
        },
      }}
    >
      <Stack.Screen
        name={AppRouters.LOGIN}
        component={Login}
        options={{
          headerTitle: 'Giriş',
          headerTintColor: 'white',
          headerStyle: {
            backgroundColor: 'rgba(17, 105, 212, 0.74)',
          },
        }}
      />
      <Stack.Screen
        name={AppRouters.HOME}
        component={Home}
        options={{
          headerTitle: 'Anasayfa',
          headerTintColor: 'white',
          headerStyle: {
            backgroundColor: 'rgba(17, 105, 212, 0.74)',
          },
        }}
      />
      <Stack.Screen
        name={AppRouters.DETAIL}
        component={Detail}
        options={{
          headerTitle: 'Anasayfa',
          headerTintColor: 'white',
          headerStyle: {
            backgroundColor: 'rgba(17, 105, 212, 0.74)',
          },
        }}
      />
    </Stack.Navigator>
  );
};

export default RootNavigation;
