import { StyledModal } from "./styledCardModal.js";
import { TYPE_COLORS } from "../../../constants/pokemonTypes.js";
import { STAT_LABELS } from "../../../constants/stats.js";
import StatBar from "./Statbar/index.jsx";
import {
  getTotalStats,
  getSprite,
  formatName,
  formatType,
  formatAbility,
  formatPokemonId,
} from "../../../helpers/helpers.js";
function PokemonModal({ pokemon, onClose }) {
  if (!pokemon) return null;

  const primaryType = pokemon.types?.[0]?.type?.name;

  const typeColor = TYPE_COLORS[primaryType] ?? {
    bg: "#334155",
    dark: "#1e293b",
  };

  return (
    <StyledModal className="modal">
      <div className="modal-background" onClick={onClose}></div>

      <div className="modal-container">
        <div className="modal-top-buttons">
          <div className="blue-button"></div>
          <div className="red-button"></div>
          <div className="yellow-button"></div>
          <div className="green-button"></div>
        </div>
        <div className="modal-content-container">
          <div className="red-button"> </div>
          <div className="black-bar-container">
            <div className="black-bar"></div>
            <div className="black-bar"></div>
            <div className="black-bar"></div>
            <div className="black-bar"></div>
          </div>
          <div className="modal-content">
            <button className="close-button" onClick={onClose}>
              X
            </button>
            <div
              className="pokemon-image-container"
              style={{
                background: `radial-gradient(
                  circle at top,
                     ${typeColor.bg}90 0%,
                     ${typeColor.dark}dd 100%
                  )`,
              }}
            >
              <p>{formatPokemonId(pokemon.id)}</p>
              <div className="pokemon-image-wrapper">
                <img
                  src={getSprite(pokemon)}
                  alt={pokemon.name}
                  loading="lazy"
                />
              </div>
              <p className="pokemon-name">{formatName(pokemon.name)}</p>

              <div className="pokemon-type-container">
                {pokemon.types.map((typeName) => {
                  const type = typeName.type.name;
                  const typeColor = TYPE_COLORS[type];
                  return (
                    <span
                      key={type}
                      className="pokemon-type"
                      style={{
                        "--bg": typeColor?.bg,
                        "--text": typeColor?.text,
                        "--border": typeColor?.dark,
                      }}
                    >
                      {formatType(type)}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="modal-stats-container">
              <div className="modal-basic-info-container">
                <p>Weight: {pokemon.weight / 10} kg</p>
                <p>Height: {pokemon.height / 10} m </p>
                <p>Total: {getTotalStats(pokemon)}</p>
              </div>

              <div className="details-container">
                {pokemon.stats.map((stat) => (
                  <StatBar
                    key={stat.stat.name}
                    label={STAT_LABELS[stat.stat.name] ?? stat.stat.name}
                    value={stat.base_stat}
                  />
                ))}
              </div>
              <div className="abilities-container">
                {pokemon.abilities.map((ability) => (
                  <p key={ability.ability.name}>
                    {formatAbility(ability.ability.name)}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="modal-bottom-cross">
          <div className="modal-bottom-button-cross"></div>
        </div>
        <div className="modal-bottom-buttons">
          <div className="modal-bottom-button-black"></div>
          <div className="modal-bottom-button-red"></div>
          <div className="modal-bottom-button-blue"></div>
        </div>
        <div className="modal-bottom-square"></div>
      </div>
    </StyledModal>
  );
}

export default PokemonModal;
