import React from "react";
// src/screens/AcercaDeScreen.tsx
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { styles } from "../styles/appStyles";

export default function AcercaDeScreen() {
  const navigation = useNavigation();

  return (
    <View style={[styles.container, { justifyContent: "flex-start", paddingTop: 10 }]}>
      <TouchableOpacity
        style={styles.iconoVolver}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoIcono}>←</Text>
      </TouchableOpacity>

      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", width: "100%" }}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
          }}
          style={[styles.imagen, { marginBottom: 20 }]}
        />

        <Text style={[styles.titulo, { textAlign: "center" }]}>Catálogo App</Text>

        <Text
          style={[styles.descripcion, { textAlign: "center", marginBottom: 20 }]}
        >
          Aplicación desarrollada en React Native para visualizar productos usando
          navegación entre pantallas y envío de parámetros.
        </Text>

        <Text style={[styles.autor, { textAlign: "center", marginBottom: 10 }]}>
          Desarrollado por: Desarrollado por: Condor Edgar Xavier
        </Text>
        <Text style={[styles.autor, { textAlign: "center" }]}>Carrera: Ing. Informatica</Text>

        <Text style={[styles.autor, { textAlign: "center" }]}>Materia: Apps Móviles</Text>

        <Text style={[styles.version, { textAlign: "center" }]}>Versión 1.0</Text>
      </View>
    </View>
  );
}
