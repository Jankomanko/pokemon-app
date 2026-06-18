import { useState, useEffect } from "react";
import PokemonCard from "./PokeCard/index.jsx";
import { StyledGridContainer } from "./styledPokeGrid.js";
function PokemonGrid({ pokemonList, pokemonTypes }) {
  return (
    <>
      <StyledGridContainer className="pokemon-grid-wrapper">
        <div className="pokemon-grid-container">
          <PokemonCard pokemonList={pokemonList} pokemonTypes={pokemonTypes} />
        </div>
      </StyledGridContainer>
    </>
  );
}

export default PokemonGrid;
