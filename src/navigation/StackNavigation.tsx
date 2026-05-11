import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { RootStackParamList } from "./typesNavigation";
import ListaScreen from "../screen/ListaScreen";
import DetalleScreen from "../screen/DetalleScreen";
import AcercaDe from "../screen/AcercaDe";
import { COLORS } from "../styles/appStyles";

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const ListaStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="Lista"
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.card,
        },
        headerTintColor: COLORS.white,
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen
        name="Lista"
        component={ListaScreen}
        options={{ title: "Catálago" }}
      />
      <Stack.Screen
        name="Detalle"
        component={DetalleScreen}
        options={{ title: "Detalle" }}
      />
    </Stack.Navigator>
  );
};

export const TabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName="Lista"
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMedium,
        tabBarStyle: {
          backgroundColor: COLORS.card,
        },
      }}
    >
      <Tab.Screen
        name="Lista"
        component={ListaStack}
        options={{ title: "Lista" }}
      />
      <Tab.Screen
        name="AcercaDe"
        component={AcercaDe}
        options={{ title: "Acerca de" }}
      />
    </Tab.Navigator>
  );
};