import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../../LoginScreen";
import { Text, View } from "react-native";

const Stack = createNativeStackNavigator();

const Signup = () => (
  <View><Text>Signup Screen</Text></View>
);

const ForgotPassword = () => (
  <View><Text>Forgot Password Screen</Text></View>
);

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={Signup} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
    </Stack.Navigator>
  );
}
