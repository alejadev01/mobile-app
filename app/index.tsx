import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from "../scr/screens/LoginScreens";

import RegisterScreen from "../scr/screens/RegisterScreen";

const Stack = createNativeStackNavigator();

export default function Index() {

  return (

    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >

      <Stack.Screen
        name="LoginScreen"
        component={LoginScreen}
      />

      <Stack.Screen
        name="RegisterScreen"
        component={RegisterScreen}
      />

    </Stack.Navigator>
  );
}