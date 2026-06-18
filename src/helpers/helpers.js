export function getSprite(pokemon) {
  return (
    pokemon?.sprites?.other?.["official-artwork"]?.front_default ??
    pokemon?.sprites?.front_default ??
    null
  );
}

export function getTotalStats(pokemon) {
  return pokemon?.stats?.reduce((sum, stat) => sum + stat.base_stat, 0) ?? 0;
}

export function getStatValue(pokemon, statName) {
  return (
    pokemon?.stats?.find((stat) => stat.stat.name === statName)?.base_stat ?? 0
  );
}

export function matchesSearch(pokemon, search) {
  return pokemon.name.toLowerCase().includes(search.toLowerCase());
}

export function matchesTypes(pokemon, selectedTypes) {
  if (selectedTypes.length === 0) {
    return true;
  }
  return selectedTypes.every((selectedType) =>
    pokemon.types.some((pokemonType) => pokemonType.type.name === selectedType),
  );
}

export function matchesStats(pokemon, statFilters) {
  return (
    getStatValue(pokemon, "attack") >= statFilters.attack &&
    getStatValue(pokemon, "defense") >= statFilters.defense &&
    getStatValue(pokemon, "speed") >= statFilters.speed
  );
}

export function matchesAbility(pokemon, selectedAbility) {
  if (!selectedAbility) return true;

  return pokemon.abilities.some(
    (ability) => ability.ability.name === selectedAbility,
  );
}

export function formatPokemonId(id) {
  return `#${id.toString().padStart(3, "0")}`;
}

export function formatName(name) {
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export function formatType(type) {
  return type.toUpperCase();
}

export function formatAbility(ability) {
  return ability.charAt(0).toUpperCase() + ability.slice(1);
}

export function formatStat(stat) {
  return stat.charAt(0).toUpperCase() + stat.slice(1);
}
