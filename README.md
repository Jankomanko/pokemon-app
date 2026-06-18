# Pokémon Explorer

## Features

### Pokémon Browsing

- Browse Pokémon by generation (Gen I – Gen VIII)
- View Pokémon artwork, types, and key statistics
- Open detailed Pokémon information in a modal view

### Search & Filtering

- Search Pokémon by name
- Filter by one or more Pokémon types
- Filter by ability
- Filter by minimum Attack, Defense, and Speed values

### Sorting

Pokémon can be sorted by:

- ID
- Name
- Total Stats
- HP
- Attack
- Defense
- Special Attack
- Special Defense
- Speed

---

## Project Structure

```text
src/
├── Components/
│   ├── Header/
│   ├── Sidebar/
│   ├── PokeGrid/
│   └── CardModal/
│
├── services/
│   └── pokemonApi.js
│
├── helpers/
│   ├── helpers.js
│   └── sortPokemon.js
│
├── constants/
│   ├── generations.js
│   ├── pokemonTypes.js
│   └── stats.js
│
├── App.jsx
└── main.jsx
```

---

## Architecture Overview

### App.jsx

Main application component responsible for:

- Fetching Pokémon data
- Managing filters and sorting
- Managing mobile sidebar state
- Passing data and handlers to child components

### Sidebar

Provides all filtering and sorting controls:

- Search
- Generation selection
- Type filtering
- Ability filtering
- Stat filters
- Sorting controls

### PokemonGrid

Responsible for rendering the Pokémon card list.

### PokeCard

Displays summary information about a Pokémon:

- Artwork
- Name
- Types
- Core statistics

Also handles opening the details modal.

### PokemonModal

Displays detailed Pokémon information:

- Full statistics
- Abilities
- Weight
- Height
- Total stat score

---

## Data Flow

```text
PokeAPI
   ↓
pokemonApi.js
   ↓
App.jsx
   ↓
Filtering
   ↓
Sorting
   ↓
PokemonGrid
   ↓
PokeCard
   ↓
PokemonModal
```

---

## State Management

The application uses React's built-in hooks (`useState` and `useEffect`) for state management.

Managed state includes:

- Search query
- Selected generation
- Selected Pokémon types
- Selected ability
- Stat filter values
- Sorting mode
- Mobile sidebar visibility

State is centralized in `App.jsx` and passed down to child components through props.

---

## API Layer

All communication with the PokeAPI is isolated inside:

```js
services / pokemonApi.js;
```

### Available API Functions

```js
getPokemonByGeneration();
getPokemonTypes();
getPokemonAbilities();
```

This separation keeps UI components independent from networking logic.

---

## Helper Functions

### helpers.js

Contains reusable utility functions for:

- Search matching
- Type matching
- Ability matching
- Stat matching
- Data formatting
- Stat calculations

### sortPokemon.js

Contains sorting-related logic:

- Pokémon sorting
- Sort direction management

Separating these functions from components keeps the UI focused on rendering and improves maintainability.

---

## Technologies Used

- React
- JavaScript (ES6+)
- Styled Components
- Vite
- PokeAPI
