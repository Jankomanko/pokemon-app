import { StyledSidebar } from "./styledSidebar.js";
import { GENERATIONS } from "../../constants/generations.js";
import { TYPE_COLORS } from "../../constants/pokemonTypes.js";
import { SORT_BUTTONS } from "../../constants/stats.js";
function Sidebar({
  search,
  setSearch,
  pokemonGeneration,
  setPokemonGeneration,
  selectedTypes,
  toggleType,
  pokemonTypes,
  onClear,
  statFilters,
  setStatFilters,
  pokemonAbilities,
  abilitySearch,
  setAbilitySearch,
  selectedAbility,
  setSelectedAbility,
  sortBy,
  toggleSortBy,
  isSidebarOpen,
  onCloseSidebar,
  isMobile,
}) {
  const filteredAbilities =
    abilitySearch.trim() === ""
      ? []
      : pokemonAbilities
          .filter((ability) =>
            ability.name.toLowerCase().includes(abilitySearch.toLowerCase()),
          )
          .slice(0, 5);

  return (
    <>
      {isMobile && isSidebarOpen && (
        <div className="sidebar-backdrop" onClick={onCloseSidebar} />
      )}

      <StyledSidebar
        className={`sidebar ${isMobile && isSidebarOpen ? "mobile-open" : ""}`}
      >
        {isMobile && (
          <button className="sidebar-close-button" onClick={onCloseSidebar}>
            X
          </button>
        )}
        <div className="clear-button-wrapper">
          <button className="clear-button" onClick={onClear}>
            Clear all
          </button>
        </div>
        <div className="search-wrapper">
          <span className="search-icon">⌕</span>
          <input
            className="searchbar-input"
            type="text"
            placeholder="Search Pokémon…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="sort-buttons-wrapper">
          <h3>Sort by</h3>
          <div className="sort-buttons-container">
            {SORT_BUTTONS.map(({ key, label }) => (
              <button
                key={key}
                className={sortBy.startsWith(key) ? "active" : ""}
                onClick={() => toggleSortBy(key)}
              >
                {label}{" "}
                {sortBy === `${key}-desc`
                  ? "↓"
                  : sortBy === `${key}-asc`
                    ? "↑"
                    : ""}
              </button>
            ))}
          </div>
        </div>
        <div className="ability-filter-wrapper">
          <h3>Ability</h3>
          <div className="ability-input-wrapper">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              placeholder="Search ability..."
              value={abilitySearch}
              onChange={(e) => setAbilitySearch(e.target.value)}
            />
          </div>
          {abilitySearch.trim() !== "" && (
            <div className="ability-list">
              {filteredAbilities.map((ability) => (
                <button
                  key={ability.name}
                  className={
                    selectedAbility === ability.name ? "active" : "inactive"
                  }
                  onClick={() =>
                    setSelectedAbility((prev) =>
                      prev === ability.name ? "" : ability.name,
                    )
                  }
                >
                  {ability.name.replaceAll("-", " ")}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="generation-wrapper">
          <h3>Generation</h3>
          <div className="generation-filters">
            {GENERATIONS.map((generation) => (
              <button
                className={`generation-button ${pokemonGeneration === generation.value ? "active" : ""}`}
                key={generation.value}
                onClick={() => setPokemonGeneration(generation.value)}
              >
                {generation.label}
              </button>
            ))}
          </div>
        </div>
        <div className="type-filters-wrapper">
          <div className="type-filters-top">
            <h3>Type</h3>
          </div>
          <div className="type-buttons">
            {pokemonTypes.map((type) => {
              const isActive = selectedTypes.includes(type.name);
              return (
                <button
                  key={type.name}
                  onClick={() => toggleType(type.name)}
                  className={`type-button ${isActive ? "active" : "inactive"}`}
                  style={
                    isActive
                      ? {
                          "--bg": TYPE_COLORS[type.name]?.bg,
                          "--text": TYPE_COLORS[type.name]?.text,
                          "--border": TYPE_COLORS[type.name]?.dark,
                        }
                      : {}
                  }
                >
                  {type.name}
                </button>
              );
            })}
          </div>
        </div>
        <div className="stat-filter-wrapper">
          <h3>Stats</h3>

          <label>
            Attack: {statFilters.attack}
            <input
              type="range"
              min="0"
              max="200"
              step={10}
              value={statFilters.attack}
              onChange={(e) =>
                setStatFilters((prev) => ({
                  ...prev,
                  attack: Number(e.target.value),
                }))
              }
            />
          </label>

          <label>
            Defense: {statFilters.defense}
            <input
              type="range"
              min="0"
              max="200"
              step={10}
              value={statFilters.defense}
              onChange={(e) =>
                setStatFilters((prev) => ({
                  ...prev,
                  defense: Number(e.target.value),
                }))
              }
            />
          </label>

          <label>
            Speed: {statFilters.speed}
            <input
              type="range"
              min="0"
              max="200"
              step={10}
              value={statFilters.speed}
              onChange={(e) =>
                setStatFilters((prev) => ({
                  ...prev,
                  speed: Number(e.target.value),
                }))
              }
            />
          </label>
        </div>
      </StyledSidebar>
    </>
  );
}

export default Sidebar;
