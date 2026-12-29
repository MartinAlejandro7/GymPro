import { Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ChestDetailScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <View>
                <Text style={styles.title}>Rutina de Pecho</Text>
                <Text>Press banca</Text>
                <Text>Press inclinado</Text>
                <Text>Aperturas con mancuernas</Text>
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
        marginBottom: 20,
       
    }
});
