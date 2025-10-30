import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";

interface Pokemon {
  name: string;
  url: string;
  id: number;
  sprite: string;
}

export default function Johto() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        // Johto va del 152 al 251
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=100&offset=151"
        );
        const data = await response.json();

        const formattedData = data.results.map((poke: any, index: number) => ({
          ...poke,
          id: index + 152,
          sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${
            index + 152
          }.png`,
        }));

        setPokemons(formattedData);
      } catch (error) {
        console.error("Error al obtener los Pokémon de Johto:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemons();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.pokedexFrame}>
          <View style={styles.screen}>
            <ActivityIndicator size="large" color="#000" />
            <Text style={styles.loadingText}>Cargando Pokémon de Johto...</Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.pokedexFrame}>
        <Text style={styles.title}>Pokédex de Johto</Text>
        <View style={styles.screen}>
          <FlatList
            data={pokemons}
            keyExtractor={(item) => item.name}
            numColumns={3}
            columnWrapperStyle={styles.columnWrapper}
            renderItem={({ item }) => (
              <Pressable
                style={styles.card}
                onPress={() =>
                  router.push(`/pokedex/pokemon_perfil?name=${item.name}`)
                }
              >
                <Text style={styles.pokemonId}>
                  #{item.id.toString().padStart(3, "0")}
                </Text>
                <Image source={{ uri: item.sprite }} style={styles.sprite} />
                <Text style={styles.pokemonName} numberOfLines={1}>
                  {item.name.toUpperCase()}
                </Text>
              </Pressable>
            )}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000", // Fondo negro para simular el exterior de la Pokédex
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  pokedexFrame: {
    backgroundColor: "#8B0000", // Rojo para el marco exterior
    borderRadius: 20,
    padding: 10,
    width: "100%",
    height: "90%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10, // Efecto 3D
  },
  title: {
    color: "#FFD700", // Dorado para el título
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    fontFamily: "monospace",
  },
  screen: {
    backgroundColor: "#90EE90", // Verde claro para la pantalla
    borderRadius: 10,
    padding: 10,
    flex: 1,
    borderWidth: 2,
    borderColor: "#000",
  },
  loadingText: {
    color: "#000",
    textAlign: "center",
    marginTop: 10,
    fontFamily: "monospace",
  },
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 10,
    flex: 1,
    alignItems: "center",
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: "#000",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  pokemonId: {
    color: "#000",
    fontSize: 12,
    fontWeight: "bold",
    fontFamily: "monospace",
  },
  sprite: {
    width: 60,
    height: 60,
    resizeMode: "contain",
  },
  pokemonName: {
    color: "#000",
    fontSize: 12,
    marginTop: 5,
    textAlign: "center",
    fontFamily: "monospace",
  },
});
