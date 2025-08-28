// src/api/pokeapi.js
export const fetchPokemons = async () => {
  const response = await fetch('https://pokeapi.co/api/v2/pokemon');
  const data = await response.json();
  return data.results;
};

export const fetchPokemonDetails = async (pokemonUrl) => {
  const response = await fetch(pokemonUrl);
  const data = await response.json();
  return data;
};
