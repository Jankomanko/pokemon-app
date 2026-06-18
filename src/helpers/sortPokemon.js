import { getStatValue, getTotalStats } from "./helpers.js";

const STAT_SORT_MAP = {
  hp: "hp",
  atk: "attack",
  def: "defense",
  spd: "speed",
  spatk: "special-attack",
  spdef: "special-defense",
};

export function sortPokemonList(pokemonList, sortBy) {
  if (sortBy === "default") return pokemonList;

  const [key, direction] = sortBy.split("-");
  const multiplier = direction === "asc" ? 1 : -1;

  if (key === "id") {
    return [...pokemonList].sort((a, b) => (a.id - b.id) * multiplier);
  }

  if (key === "name") {
    return [...pokemonList].sort(
      (a, b) => a.name.localeCompare(b.name) * multiplier,
    );
  }

  if (key === "total") {
    return [...pokemonList].sort(
      (a, b) => (getTotalStats(a) - getTotalStats(b)) * multiplier,
    );
  }

  if (STAT_SORT_MAP[key]) {
    const statName = STAT_SORT_MAP[key];

    return [...pokemonList].sort(
      (a, b) =>
        (getStatValue(a, statName) - getStatValue(b, statName)) * multiplier,
    );
  }

  return pokemonList;
}

export function getNextSortValue(currentSort, sortKey) {
  if (currentSort === `${sortKey}-desc`) {
    return `${sortKey}-asc`;
  }

  return `${sortKey}-desc`;
}
