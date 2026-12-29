import { Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProgressScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <View>
                <Text style={styles.title}>Mi Progreso</Text>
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
        fontWeight: "bold"
    }
});
