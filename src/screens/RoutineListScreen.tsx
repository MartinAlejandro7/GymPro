
import { Text, View, StyleSheet, Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { green } from "react-native-reanimated/lib/typescript/Colors";

export default function RoutineListScreen() {

    const navigation = useNavigation<any>();

    return (
        <SafeAreaView style={styles.container}>
            <View>
                <Text style={styles.title}>Lista de Rutinas</Text>

                <Button
                    title="Ver Rutina de Pecho" color={"green"}
                    onPress={() => navigation.navigate("ChestDetail")}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ffffff"
    },
    title: {
        fontSize: 25,
        fontWeight: "bold",
        marginBottom: 20
    }
});
