import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Screen1 from "../Screen/Screen1";
import Screen2 from "../Screen/Screen2";
import Screen3 from "../Screen/Screen3";
import Screen4 from "../Screen/Screen4";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Stylish"
          component={Screen1}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Login"
          component={Screen2}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="View"
          component={Screen3}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Shop"
          component={Screen4}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
