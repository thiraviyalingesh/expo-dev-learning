import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import QuizTopicsScreen from './src/screens/QuizTopicsScreen';
import PricingScreen from './src/screens/PricingScreen';
import ContactScreen from './src/screens/ContactScreen';
import ServicesScreen from './src/screens/ServicesScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false, // Hide default header, using custom Header component
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />
        <Stack.Screen
          name="QuizTopics"
          component={QuizTopicsScreen}
        />
        <Stack.Screen
          name="Pricing"
          component={PricingScreen}
        />
        <Stack.Screen
          name="Contact"
          component={ContactScreen}
        />
        <Stack.Screen
          name="Services"
          component={ServicesScreen}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />
        <Stack.Screen
          name="Signup"
          component={SignupScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
