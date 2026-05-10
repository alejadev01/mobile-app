import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from "../src/screens/SplashScreen";
import LoginScreen from "../src/screens/LoginScreen";
import RegisterScreen from "../src/screens/RegisterScreen";
import HomeScreen from "../src/screens/HomeScreen";

const Stack = createNativeStackNavigator();

export default function Index() {

  return (

    <Stack.Navigator
      initialRouteName="SplashScreen"
      screenOptions={{
        headerShown: false,
      }}
    >

      {/* SPLASH */}
      <Stack.Screen
        name="SplashScreen"
        component={SplashScreen}
      />

      {/* LOGIN */}
      <Stack.Screen
        name="LoginScreen"
        component={LoginScreen}
      />

      {/* REGISTER */}
      <Stack.Screen
        name="RegisterScreen"
        component={RegisterScreen}
      />

      {/* HOME */}
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
      />

    </Stack.Navigator>

  );
}

