import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function PokemonPerfil() {
  const { name } = useLocalSearchParams();
  const [pokemon, setPokemon] = useState<any>(null);
  const [species, setSpecies] = useState<any>(null);
  const [evolutions, setEvolutions] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1️⃣ Obtener datos básicos
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        const data = await res.json();
        setPokemon(data);

        // 2️⃣ Obtener datos de especie
        const speciesRes = await fetch(data.species.url);
        const speciesData = await speciesRes.json();
        setSpecies(speciesData);

        // 3️⃣ Obtener cadena de evolución
        const evoRes = await fetch(speciesData.evolution_chain.url);
        const evoData = await evoRes.json();

        // 🔁 Recorrer la cadena completa (no solo una línea)
        const chain: any[] = [];
        let current = evoData.chain;

        while (current) {
          chain.push(current.species);
          if (current.evolves_to.length > 0) {
            current = current.evolves_to[0];
          } else {
            current = null;
          }
        }

        // 🔍 Obtener el ID de cada evolución desde la API de cada especie
        const evoDetails = await Promise.all(
          chain.map(async (species: any) => {
            const res = await fetch(
              `https://pokeapi.co/api/v2/pokemon/${species.name}`
            );
            const data = await res.json();
            return {
              name: species.name,
              id: data.id,
              sprite:
                data.sprites.other["official-artwork"].front_default ||
                data.sprites.front_default,
            };
          })
        );

        setEvolutions(evoDetails);
      } catch (error) {
        console.error("Error al cargar el Pokémon:", error);
      }
    };

    fetchData();
  }, [name]);

  if (!pokemon) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#ff0000" />
        <Text style={{ color: "white", marginTop: 10 }}>Cargando...</Text>
      </View>
    );
  }

  const getSpanishFlavor = () => {
    const entry = species?.flavor_text_entries?.find(
      (f: any) => f.language.name === "es"
    );
    return entry ? entry.flavor_text.replace(/\f/g, " ") : "Sin descripción.";
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.name}>
          {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}{" "}
          <Text style={styles.id}>N.º {pokemon.id.toString().padStart(4, "0")}</Text>
        </Text>

        <Image
          source={{
            uri:
              pokemon.sprites.other["official-artwork"].front_default ||
              pokemon.sprites.front_default,
          }}
          style={styles.image}
        />

        <Text style={styles.description}>{getSpanishFlavor()}</Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>📏 Altura:</Text>
          <Text style={styles.infoValue}>{pokemon.height / 10} m</Text>
          <Text style={styles.infoTitle}>⚖️ Peso:</Text>
          <Text style={styles.infoValue}>{pokemon.weight / 10} kg</Text>
          <Text style={styles.infoTitle}>🔥 Tipo:</Text>
          <View style={styles.typesContainer}>
            {pokemon.types.map((t: any, i: number) => (
              <Text
                key={i}
                style={[
                  styles.typeBadge,
                  { backgroundColor: typeColor(t.type.name) },
                ]}
              >
                {t.type.name.toUpperCase()}
              </Text>
            ))}
          </View>
        </View>

        {evolutions.length > 1 && (
          <View style={styles.evoBox}>
            <Text style={styles.evoTitle}>🌱 Evoluciones</Text>
            <View style={styles.evoRow}>
              {evolutions.map((ev, i) => (
                <View key={i} style={styles.evoItem}>
                  <Image
                    source={{ uri: ev.sprite }}
                    style={styles.evoImage}
                  />
                  <Text style={styles.evoText}>
                    {ev.name.charAt(0).toUpperCase() + ev.name.slice(1)}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

// 🎨 Colores por tipo
function typeColor(type: string) {
  const colors: any = {
    grass: "#78C850",
    fire: "#F08030",
    water: "#6890F0",
    bug: "#A8B820",
    normal: "#A8A878",
    poison: "#A040A0",
    electric: "#F8D030",
    ground: "#E0C068",
    fairy: "#EE99AC",
    fighting: "#C03028",
    psychic: "#F85888",
    rock: "#B8A038",
    ghost: "#705898",
    ice: "#98D8D8",
    dragon: "#7038F8",
    dark: "#705848",
    steel: "#B8B8D0",
    flying: "#A890F0",
  };
  return colors[type] || "#AAA";
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    padding: 20,
  },
  loading: {
    flex: 1,
    backgroundColor: "#0c1027",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 15,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    color: "#333",
  },
  id: {
    fontSize: 18,
    color: "#777",
  },
  image: {
    width: 220,
    height: 220,
    alignSelf: "center",
  },
  description: {
    color: "#444",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: "#e0f0ff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
  },
  infoTitle: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#333",
  },
  infoValue: {
    fontSize: 16,
    marginBottom: 10,
    color: "#111",
  },
  typesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  typeBadge: {
    color: "white",
    fontWeight: "bold",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginRight: 10,
  },
  evoBox: {
    backgroundColor: "#fafafa",
    borderRadius: 15,
    padding: 15,
    alignItems: "center",
  },
  evoTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#222",
  },
  evoRow: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  evoItem: {
    alignItems: "center",
    marginHorizontal: 10,
  },
  evoImage: {
    width: 80,
    height: 80,
  },
  evoText: {
    color: "#333",
    marginTop: 5,
  },
});
