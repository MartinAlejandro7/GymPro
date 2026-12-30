import { createDrawerNavigator } from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";

import SettingsScreen from "../screens/SettingsScreen";
import TabNavigator from "./TabNavigator";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
    return (
        <Drawer.Navigator
            screenOptions={({route}) => ({
                headerStyle: {
                    backgroundColor: "#2563eb",
                },
                headerTintColor: "#ffffff",
                drawerActiveTintColor: "#2563eb",

                drawerIcon: ({ color, size }) => {
                    let iconName: keyof typeof Ionicons.glyphMap;

                    if (route.name === "Configuración") {
                        iconName = "settings-outline";
                    } else {
                        iconName = "barbell-outline";
                    }

                    return (
                        <Ionicons
                            name={iconName}
                            size={size}
                            color={color}
                        />
                    );
                },
            })}
        >

            <Drawer.Screen
                name="Mi Entrenamiento"
                component={TabNavigator}
            />

            <Drawer.Screen
                name="Configuración"
                component={SettingsScreen}
            />

            

        </Drawer.Navigator>
    );
}
