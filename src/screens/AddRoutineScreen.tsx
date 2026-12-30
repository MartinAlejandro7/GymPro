import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useRoutines } from "../context/RoutineContext";

export default function AddRoutineScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { id } = route.params || {};
  const { routines, addRoutine, updateRoutine } = useRoutines();
  const [name, setName] = useState("");
  const [muscleGroup, setMuscleGroup] = useState("");
  const [duration, setDuration] = useState("");

  useEffect(() => {
    if (id) {
      const routine = routines.find((item) => item.id === id);
      if (routine) {
        setName(routine.name);
        setMuscleGroup(routine.muscleGroup);
        setDuration(routine.duration.toString());
      }
    } else {
      setName("");
      setMuscleGroup("");
      setDuration("");
    }
  }, [id, routines]);

  const handleSave = () => {
    if (name.trim() === "" || muscleGroup.trim() === "" || duration.trim() === "") {
      Alert.alert("Error", "Todos los campos son obligatorios");
      return;
    }
    const durationNumber = parseFloat(duration);
    if (!Number.isFinite(durationNumber) || durationNumber <= 0) {
      Alert.alert("Error", "Ingresa una duración válida");
      return;
    }
    if (id) {
      updateRoutine(id, name.trim(), muscleGroup.trim(), durationNumber);
      Alert.alert("Éxito", "Rutina actualizada correctamente");
    } else {
      addRoutine(name.trim(), muscleGroup.trim(), durationNumber);
      Alert.alert("Éxito", "Rutina creada correctamente");
    }
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{id ? "Editar Rutina" : "Nueva Rutina"}</Text>
      <Text style={styles.subtitle}>{id ? "Modifica los datos de tu entrenamiento" : "Registra una nueva rutina de entrenamiento"}</Text>

      <Text style={styles.label}>Nombre de la rutina</Text>
      <TextInput style={styles.input} placeholder="Ej: Pecho y Tríceps" value={name} onChangeText={setName} />

      <Text style={styles.label}>Grupo muscular</Text>
      <TextInput style={styles.input} placeholder="Ej: Pecho" value={muscleGroup} onChangeText={setMuscleGroup} />

      <Text style={styles.label}>Duración (minutos)</Text>
      <TextInput style={styles.input} placeholder="Ej: 45" value={duration} onChangeText={setDuration} keyboardType="decimal-pad" />

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>{id ? "Actualizar Rutina" : "Guardar Rutina"}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
        <Text style={styles.cancelButtonText}>Cancelar</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// ESTILOS
const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F1F5F9",
        padding: 25
    },

    title: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#0F172A",
        marginTop: 20
    },

    subtitle: {
        fontSize: 14,
        color: "#64748B",
        marginTop: 8,
        marginBottom: 30
    },

    label: {
        fontSize: 15,
        fontWeight: "600",
        color: "#334155",
        marginBottom: 8,
        marginTop: 15
    },

    input: {
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 15,
        fontSize: 15,
        borderWidth: 1,
        borderColor: "#CBD5E1",
        color: "#0F172A"
    },

    saveButton: {
        backgroundColor: "#2563EB",
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 35
    },

    saveButtonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "bold"
    },

    cancelButton: {
        padding: 15,
        alignItems: "center",
        marginTop: 10
    },

    cancelButtonText: {
        color: "#64748B",
        fontSize: 15,
        fontWeight: "600"
    }

});
