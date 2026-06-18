import { useState, useEffect } from "react";
import PokemonGrid from "./Components/PokeGrid";
import Sidebar from "./Components/Sidebar/index.jsx";
import Header from "./Components/Header/index.jsx";
import {
  getPokemonByGeneration,
  getPokemonTypes,
  getPokemonAbilities,
} from "./services/pokemonApi.js";
import {
  matchesSearch,
  matchesTypes,
  matchesStats,
  matchesAbility,
} from "./helpers/helpers.js";
import { sortPokemonList, getNextSortValue } from "./helpers/sortPokemon.js";
import "./app.css";
import { DEFAULT_STAT_FILTERS } from "./constants/stats.js";

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [search, setSearch] = useState("");
  const [pokemonGeneration, setPokemonGeneration] = useState(1);
  const [pokemonTypes, setPokemonTypes] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [statFilters, setStatFilters] = useState(DEFAULT_STAT_FILTERS);
  const [pokemonAbilities, setPokemonAbilities] = useState([]);
  const [abilitySearch, setAbilitySearch] = useState("");
  const [selectedAbility, setSelectedAbility] = useState("");
  const [sortBy, setSortBy] = useState("id-asc");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    async function fetchPokemonTypes() {
      const data = await getPokemonTypes();
      setPokemonTypes(data);
    }

    fetchPokemonTypes();
  }, []);

  useEffect(() => {
    async function fetchPokemon() {
      const data = await getPokemonByGeneration(pokemonGeneration);
      setPokemonList(data);
      console.log(data, "POKEMONI");
    }

    fetchPokemon();
  }, [pokemonGeneration]);

  useEffect(() => {
    async function fetchPokemonAbilities() {
      const data = await getPokemonAbilities();
      setPokemonAbilities(data);
    }

    fetchPokemonAbilities();
  }, []);

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 768);
    }

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const filteredPokemon = pokemonList.filter((pokemon) => {
    return (
      matchesSearch(pokemon, search) &&
      matchesTypes(pokemon, selectedTypes) &&
      matchesStats(pokemon, statFilters) &&
      matchesAbility(pokemon, selectedAbility)
    );
  });

  const sortedPokemon = sortPokemonList(filteredPokemon, sortBy);

  function toggleSortBy(sortKey) {
    setSortBy((prev) => getNextSortValue(prev, sortKey));
  }

  function toggleType(type) {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
  }

  const clearFilters = () => {
    setSelectedTypes([]);
    setSearch("");
    setStatFilters(DEFAULT_STAT_FILTERS);
    setSelectedAbility("");
    setAbilitySearch("");
    setSortBy("id-asc");
  };

  return (
    <>
      <Header onMenuClick={() => setIsSidebarOpen(true)} />
      <main className="page-container">
        {(!isMobile || isSidebarOpen) && (
          <Sidebar
            search={search}
            setSearch={setSearch}
            pokemonGeneration={pokemonGeneration}
            setPokemonGeneration={setPokemonGeneration}
            selectedTypes={selectedTypes}
            toggleType={toggleType}
            pokemonTypes={pokemonTypes}
            onClear={clearFilters}
            statFilters={statFilters}
            setStatFilters={setStatFilters}
            pokemonAbilities={pokemonAbilities}
            abilitySearch={abilitySearch}
            setAbilitySearch={setAbilitySearch}
            selectedAbility={selectedAbility}
            setSelectedAbility={setSelectedAbility}
            sortBy={sortBy}
            toggleSortBy={toggleSortBy}
            isSidebarOpen={isSidebarOpen}
            onCloseSidebar={() => setIsSidebarOpen(false)}
            isMobile={isMobile}
          />
        )}
        <PokemonGrid pokemonList={sortedPokemon} pokemonTypes={pokemonTypes} />
      </main>
    </>
  );
}

export default App;
