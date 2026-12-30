import { Text, View, FlatList, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useRoutines } from "../context/RoutineContext";

export default function RoutineListScreen() {
  const { routines, deleteRoutine } = useRoutines();
  const navigation = useNavigation<any>();

  const handleDelete = (id: string) => {
    Alert.alert("Eliminar rutina", "¿Estás seguro de eliminar esta rutina?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Eliminar", style: "destructive", onPress: () => deleteRoutine(id) },
    ]);
  };

 
  const renderRoutine = ({ item }: any) => (
    <View style={styles.card}>
      <View style={styles.cardInfo}>
        <Text style={styles.routineName}>{item.name}</Text>
        <Text style={styles.muscleGroup}>{item.muscleGroup}</Text>
        <View style={styles.durationContainer}>
          <Ionicons name="time-outline" size={16} color="#64748B" />
          <Text style={styles.duration}>{item.duration} mins</Text>
        </View>
      </View>

      <View style={styles.actions}>
       
        <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate("RoutineDetail", { id: item.id })}>
          <Ionicons name="eye-outline" size={22} color="#2563EB" />
        </TouchableOpacity>

        
        <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate("AddRoutine", { id: item.id })}>
          <Ionicons name="create-outline" size={22} color="#D97706" />
        </TouchableOpacity>

        
        <TouchableOpacity style={styles.actionButton} onPress={() => handleDelete(item.id)}>
          <Ionicons name="trash-outline" size={22} color="#DC2626" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Mis Entrenamientos</Text>
          <Text style={styles.subtitle}>Administra tus rutinas de ejercicio</Text>
        </View>
        <View style={styles.counter}>
          <Text style={styles.counterText}>{routines.length}</Text>
        </View>
      </View>

      <FlatList
        data={routines}
        keyExtractor={(item) => item.id}
        renderItem={renderRoutine}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="barbell-outline" size={55} color="#94A3B8" />
            <Text style={styles.emptyTitle}>No tienes rutinas</Text>
            <Text style={styles.emptySubtitle}>Agrega tu primera rutina de entrenamiento.</Text>
          </View>
        }
      />

      <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate("AddRoutine")}>
        <Ionicons name="add" size={30} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// ESTILOS
const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F1F5F9",
        paddingHorizontal: 20
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 20,
        marginBottom: 25
    },

    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#0F172A"
    },

    subtitle: {
        fontSize: 13,
        color: "#64748B",
        marginTop: 5
    },

    counter: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: "#DBEAFE",
        justifyContent: "center",
        alignItems: "center"
    },

    counterText: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#2563EB"
    },

    listContent: {
        paddingBottom: 100
    },

    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 15,
        padding: 17,
        marginBottom: 15,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        elevation: 3
    },

    cardInfo: {
        flex: 1
    },

    routineName: {
        fontSize: 17,
        fontWeight: "bold",
        color: "#1E293B"
    },

    muscleGroup: {
        fontSize: 14,
        color: "#64748B",
        marginTop: 5
    },

    durationContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 10,
        gap: 5
    },

    duration: {
        fontSize: 13,
        color: "#64748B"
    },

    actions: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5
    },

    actionButton: {
        padding: 8
    },

    emptyContainer: {
        alignItems: "center",
        marginTop: 100
    },

    emptyTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#334155",
        marginTop: 15
    },

    emptySubtitle: {
        fontSize: 13,
        color: "#64748B",
        marginTop: 5,
        textAlign: "center"
    },

    addButton: {
        position: "absolute",
        bottom: 25,
        right: 25,
        width: 58,
        height: 58,
        borderRadius: 29,
        backgroundColor: "#2563EB",
        justifyContent: "center",
        alignItems: "center",
        elevation: 5
    }

});
