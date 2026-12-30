import 'react-native-gesture-handler';

import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import DrawerNavigator from "./src/navigators/DrawerNavigator";
import AddRoutineScreen from "./src/screens/AddRoutineScreen";
import RoutineDetailScreen from "./src/screens/RoutineDetailScreen";

import { RoutineProvider } from "./src/context/RoutineContext";

const Stack = createStackNavigator();

export default function App() {
    return (
        <RoutineProvider>
            <NavigationContainer>

                <Stack.Navigator
                    screenOptions={{
                        headerShown: false
                    }}
                >

                    <Stack.Screen
                        name="Main"
                        component={DrawerNavigator}
                    />

                    <Stack.Screen
                        name="AddRoutine"
                        component={AddRoutineScreen}
                    />

                    <Stack.Screen
                        name="RoutineDetail"
                        component={RoutineDetailScreen}
                    />

                </Stack.Navigator>

            </NavigationContainer>
        </RoutineProvider>
    );
}
