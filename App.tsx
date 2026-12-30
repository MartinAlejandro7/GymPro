import 'react-native-gesture-handler';
import { NavigationContainer } from "@react-navigation/native";
import DrawerNavigator from "./src/navigators/DrawerNavigator";
import { RoutineProvider } from "./src/context/RoutineContext";
export default function App() {
    return (
        <RoutineProvider>
            <NavigationContainer>
                <DrawerNavigator />
            </NavigationContainer>
        </RoutineProvider>
    );
}
