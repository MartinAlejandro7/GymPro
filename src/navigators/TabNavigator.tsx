import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import ProgressScreen from "../screens/ProgressScreen";
import RoutineListScreen from "../screens/RoutineListScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({route}) => ({
                headerShown: false,

                tabBarIcon: ({ color, size }) => {let iconName: keyof typeof Ionicons.glyphMap;

                    if (route.name === "Progreso") {
                        iconName = "trending-up";
                    } else {
                        iconName = "barbell";
                    }

                    return (
                        <Ionicons
                            name={iconName}
                            size={size}
                            color={color}
                        />
                    );
                },

                tabBarActiveTintColor: "#2563eb",
                tabBarInactiveTintColor: "gray",
            })}
        >

            <Tab.Screen
                name="Progreso"
                component={ProgressScreen}
            />

            <Tab.Screen
                name="Rutinas"
                component={RoutineListScreen}
            />

        </Tab.Navigator>
    );
}
