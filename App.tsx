import 'react-native-gesture-handler';

import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import DrawerNavigator from "./src/navigators/DrawerNavigator";
import ChestDetailScreen from "./src/screens/ChestDetailScreen";

const Stack = createStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{headerShown: false}}>
              <Stack.Screen
                  name="Principal"
                  component={DrawerNavigator}
                />

              <Stack.Screen
                  name="ChestDetail"
                  component={ChestDetailScreen}
                  options={{
                      headerShown: true,
                      title: "Rutina de Pecho"
                    }}
                />

            </Stack.Navigator>
        </NavigationContainer>
    );
}
