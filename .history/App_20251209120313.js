import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./screens/HomeScreen";
import ResultScreen from "./screens/ResultScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerShown: true,
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ 
            title: "Jeu du Mastermind",
            // Supprimez toutes les options problématiques
          }}
        />
        <Stack.Screen 
          name="Results" 
          component={ResultScreen}
          options={{ 
            title: "Résultat",
            // Supprimez toutes les options problématiques
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}