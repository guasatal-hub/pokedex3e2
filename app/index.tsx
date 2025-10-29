import React from "react";
import { View, Text, Image, Pressable, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  const generaciones = [
    {
      id: 1,
      nombre: "Generación I: Kanto",
      imagen: require("@/assets/images/portada_kanto.png"),
      ruta: "/pokedex/Kanto",
    },
    {
      id: 2,
      nombre: "Generación II: Johto",
      imagen: require("@/assets/images/portada_jhoto.png"),
      ruta: "/pokedex/Johto",
    },
  ];

  return (
    <View style={styles.container}>
      {/* Efecto superior tipo Pokédex */}
      <View style={styles.header}>
        <Text style={styles.title}>🧭 Pokédex Nacional</Text>
        <View style={styles.dotsContainer}>
          <View style={[styles.dot, { backgroundColor: "#3b82f6" }]} />
          <View style={[styles.dot, { backgroundColor: "#22c55e" }]} />
          <View style={[styles.dot, { backgroundColor: "#eab308" }]} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 30 }}
      >
        <Text style={styles.subtitle}>🔥 Selecciona una Generación 🔥</Text>

        <View style={styles.grid}>
          {generaciones.map((gen) => (
            <Pressable
              key={gen.id}
              onPress={() => router.push(gen.ruta)}
              style={styles.card}
            >
              <Image
                source={gen.imagen}
                style={styles.cardImage}
              />
              <View style={styles.cardContent}>
                <Text style={styles.cardText}>{gen.nombre}</Text>
              </View>
            </Pressable>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2025 Pokédex App</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#cc0000",
    padding: 20,
  },
  header: {
    backgroundColor: "#aa0000",
    borderRadius: 24,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 5,
    marginBottom: 20,
  },
  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 10,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  dot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "white",
  },
  subtitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#202060",
    width: "48%",
    marginBottom: 20,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 5,
  },
  cardImage: {
    width: "100%",
    height: 140,
    resizeMode: "cover",
  },
  cardContent: {
    padding: 12,
  },
  cardText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  footer: {
    alignItems: "center",
    marginTop: 30,
  },
  footerText: {
    color: "white",
    opacity: 0.6,
  },
});
