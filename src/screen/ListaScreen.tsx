// src/screens/ListaScreen.tsx

import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";

import { productos } from "../data/producto";
import { styles } from "../styles/appStyles";

export default function ListaScreen({ navigation }: any) {
  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("Detalle", { producto: item })}
    >
      <View style={styles.imagenContainer}>
        <Image
          source={{ uri: item.imagen }}
          style={styles.imagen}
          resizeMode="contain"
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.nombre}>{item.nombre}</Text>
        <Text style={styles.descripcion}>{item.descripcion}</Text>
      </View>

      <Text style={styles.flecha}>›</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Catálogo</Text>

      <FlatList
        data={productos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}