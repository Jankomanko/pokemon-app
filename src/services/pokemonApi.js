import { GENERATIONS } from "../constants/generations.js";

const BASE_URL = "https://pokeapi.co/api/v2";

export async function getPokemonByGeneration(generationId) {
  const { limit, offset } = GENERATIONS.find(
    (gen) => gen.value === generationId,
  );

  const response = await fetch(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch Pokémon generation");
  }

  const list = await response.json();

  const details = await Promise.all(
    list.results.map((pokemon) => fetch(pokemon.url).then((res) => res.json())),
  );

  return details;
}

export async function getPokemonTypes() {
  const response = await fetch(`${BASE_URL}/type`);

  if (!response.ok) {
    throw new Error("Failed to fetch Pokémon types");
  }

  const data = await response.json();

  return data.results.filter(
    (type) => type.name !== "unknown" && type.name !== "stellar",
  );
}

export async function getPokemonAbilities(limit = 1000) {
  const response = await fetch(`${BASE_URL}/ability?limit=${limit}`);

  if (!response.ok) {
    throw new Error("Failed to fetch Pokémon abilities");
  }

  const data = await response.json();
  return data.results;
}
