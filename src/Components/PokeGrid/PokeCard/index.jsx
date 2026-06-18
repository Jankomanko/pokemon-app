import { useState } from "react";
import { StyledCard } from "./styledPokeCard.js";
import PokemonModal from "../cardModal/index.jsx";
import {
  formatPokemonId,
  formatType,
  formatName,
  getSprite,
} from "../../../helpers/helpers.js";
import { TYPE_COLORS } from "../../../constants/pokemonTypes.js";
import { STAT_LABELS } from "../../../constants/stats.js";

function PokeCard({ pokemonList }) {
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  return (
    <>
      {pokemonList.map((pokemon) => {
        const primaryType = pokemon.types?.[0]?.type?.name;
        const typeColor = TYPE_COLORS[primaryType];

        return (
          <StyledCard
            key={pokemon.name}
            onClick={() => setSelectedPokemon(pokemon)}
            className="pokemon-card"
            style={{
              "--pokemon-color": typeColor.bg,
            }}
          >
            <div
              className="pokemon-image-container"
              style={{
                background: `linear-gradient(135deg, ${typeColor.bg}20 0%, ${typeColor.dark}40 100%)`,
              }}
            >
              <p className="pokemon-id">{formatPokemonId(pokemon.id)}</p>

              <div className="pokemon-image-wrapper">
                <img
                  src={getSprite(pokemon)}
                  alt={formatName(pokemon.name)}
                  loading="lazy"
                />
              </div>
            </div>

            <div className="pokemon-info">
              <p className="pokemon-name">{formatName(pokemon.name)}</p>

              <div className="pokemon-type-container">
                {pokemon.types.map((typeName) => {
                  const type = typeName.type.name;
                  const badgeColor = TYPE_COLORS[type];

                  return (
                    <span
                      key={type}
                      className="pokemon-type"
                      style={{
                        "--bg": badgeColor?.bg,
                        "--text": badgeColor?.text,
                        "--border": badgeColor?.dark,
                      }}
                    >
                      {formatType(type)}
                    </span>
                  );
                })}
              </div>

              <div className="pokemon-stats">
                {pokemon.stats
                  .filter((stat) =>
                    ["hp", "attack", "defense"].includes(stat.stat.name),
                  )
                  .map((stat) => {
                    const statName = STAT_LABELS[stat.stat.name];

                    return (
                      <div key={stat.stat.name} className="pokemon-stat-single">
                        <p className="pokemon-stat-name">{statName}</p>
                        <p className="pokemon-stat-value">{stat.base_stat}</p>
                      </div>
                    );
                  })}
              </div>
            </div>
          </StyledCard>
        );
      })}

      {selectedPokemon && (
        <PokemonModal
          pokemon={selectedPokemon}
          onClose={() => setSelectedPokemon(null)}
        />
      )}
    </>
  );
}

export default PokeCard;
