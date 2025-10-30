import React, { useEffect, useState } from "react";
import { View, Text, Image, Pressable, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

interface Pokemon {
  name: string;
  sprites: { front_default: string };
}

const Kanto: React.FC = () => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
        const data = await res.json();
        setPokemons(data.results);
      } catch (error) {
        console.error("Error al obtener los Pokémon:", error);
      }
    };
    fetchPokemons();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Pokédex Kanto</Text>
        <Text style={styles.subtitle}>¡Explora los 151 Pokémon originales!</Text>
      </View>
      <View style={styles.grid}>
        {pokemons.map((p, index) => (
          <Pressable
            key={index}
            style={styles.card}
            onPress={() => router.push(`/pokedex/pokemon_perfil?name=${p.name}`)}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.number}>#{String(index + 1).padStart(3, '0')}</Text>
            </View>
            <Image
              source={{
                uri: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`,
              }}
              style={styles.image}
            />
            <Text style={styles.name}>{p.name.toUpperCase()}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
};

export default Kanto;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1a1a1a", // Fondo negro para un look más Pokédex
    flex: 1,
    padding: 20,
  },
  header: {
    backgroundColor: "#d32f2f", // Rojo Pokédex
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5, // Sombra para Android
  },
  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: "monospace", // Fuente retro
  },
  subtitle: {
    color: "#ffeb3b", // Amarillo para contraste
    fontSize: 16,
    textAlign: "center",
    marginTop: 5,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#424242", // Gris oscuro para las tarjetas
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#d32f2f", // Borde rojo
    width: "47%",
    marginBottom: 15,
    alignItems: "center",
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3, // Sombra sutil
  },
  cardHeader: {
    alignSelf: "flex-start",
    marginBottom: 5,
  },
  number: {
    color: "#ffeb3b",
    fontSize: 14,
    fontWeight: "bold",
    fontFamily: "monospace",
  },
  image: {
    width: 80,
    height: 80,
  },
  name: {
    color: "white",
    fontWeight: "600",
    marginTop: 8,
    fontSize: 14,
    textAlign: "center",
    fontFamily: "monospace",
  },
});
