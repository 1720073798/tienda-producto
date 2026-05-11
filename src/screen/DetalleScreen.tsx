// src/screens/DetalleScreen.tsx

import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import { styles } from "../styles/appStyles";


export default function DetalleScreen() {
  const route = useRoute();
  const { producto } = route.params as any;

  return (
    <ScrollView style={styles.containers}>
      <View style={styles.cardImagen}>
        <Image
          source={{ uri: producto.imagen }}
          style={styles.imagen}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.nombre}>
        {producto.nombre}
      </Text>

      <Text style={styles.descripcion}>
        {producto.descripcion}
      </Text>
    </ScrollView>
  );
}