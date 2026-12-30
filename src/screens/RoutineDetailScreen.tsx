import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useRoutines } from "../context/RoutineContext";

export default function RoutineDetailScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { id } = route.params || {};
  const { routines } = useRoutines();
  const routine = routines.find((item) => item.id === id);

  if (!routine) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Rutina no encontrada</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Volver</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#0F172A" />
        <Text style={styles.backText}>Volver</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <View style={styles.iconContainer}>
          <Ionicons name="barbell-outline" size={40} color="#2563EB" />
        </View>

        <Text style={styles.title}>{routine.name}</Text>
        <Text style={styles.subtitle}>Detalles de tu entrenamiento</Text>
        <View style={styles.separator} />

        <View style={styles.infoRow}>
          <Text style={styles.label}>Grupo muscular</Text>
          <Text style={styles.value}>{routine.muscleGroup}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Duración</Text>
          <Text style={styles.value}>{routine.duration} minutos</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Fecha de creación</Text>
          <Text style={styles.value}>{new Date(routine.createdAt).toLocaleDateString("es-EC")}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F1F5F9",
        padding: 20
    },
    backButton: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 10,
        marginBottom: 20
    },
    backText: {
        fontSize: 15,
        color: "#334155",
        marginLeft: 8
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 25,
        elevation: 3
    },
    iconContainer: {
        width: 75,
        height: 75,
        borderRadius: 38,
        backgroundColor: "#DBEAFE",
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "center",
        marginBottom: 20
    },
    title: {
        fontSize: 23,
        fontWeight: "bold",
        color: "#0F172A",
        textAlign: "center"
    },
    subtitle: {
        fontSize: 14,
        color: "#64748B",
        textAlign: "center",
        marginTop: 8
    },
    separator: {
        height: 1,
        backgroundColor: "#E2E8F0",
        marginVertical: 25
    },
    infoRow: {
        marginBottom: 20
    },
    label: {
        fontSize: 13,
        color: "#64748B",
        marginBottom: 6
    },
    value: {
        fontSize: 17,
        fontWeight: "600",
        color: "#1E293B"
    }
});
