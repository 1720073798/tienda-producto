// src/styles/listaStyles.ts

import { StyleSheet } from "react-native";

export const COLORS = {
  primary: "#3B82F6",
  secondary: "#2563EB",

  background: "#0F172A",
  card: "#1E293B",

  white: "#FFFFFF",

  textDark: "#FFFFFF",
  textMedium: "#CBD5E1",
  textLight: "#94A3B8",

  border: "#334155",
  inputBg: "#111827",

  danger: "#EF4444",
  dangerBg: "#7F1D1D",

  success: "#22C55E",
  warning: "#F59E0B",

  shadow: "#000000",

  laptop: "#2563EB",
  phone: "#16A34A",
  tablet: "#9333EA",
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
    padding: 16,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#111",
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ECEAE4",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },

  imagenContainer: {
    width: 55,
    height: 55,
    borderRadius: 12,
    backgroundColor: "#DDE8F3",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  imagen: {
    width: 32,
    height: 32,
  },

  info: {
    flex: 1,
  },

  nombre: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222",
  },

  descripcion: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },

  flecha: {
    fontSize: 28,
    color: "#777",
  },


    containers: {
    flex: 1,
    backgroundColor: "#F7F7F7",
    padding: 16,
  },

  cardImagen: {
    width: "100%",
    height: 250,
    backgroundColor: "#DDE8F3",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },

  imagens: {
    width: 120,
    height: 120,
  },

  nombres: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#111",
    marginBottom: 16,
  },

  descripcions: {
    fontSize: 18,
    lineHeight: 28,
    color: "#444",
  },

    autor: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    color: "#222",
  },

  version: {
    fontSize: 16,
    color: "#666",
  },

  botonVolver: {
    backgroundColor: "#3B82F6",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 16,
    alignSelf: "flex-start",
  },

  textoVolver: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  iconoVolver: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },

  textoIcono: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },
});