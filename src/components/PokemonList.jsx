// src/components/PokemonList.jsx
import { fetchPokemons, fetchPokemonDetails } from '../api/pokeapi';

const PokemonList = () => {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    const loadPokemons = async () => {
      const pokemonList = await fetchPokemons();
      setPokemons(pokemonList);
    };
    loadPokemons();
  }, []);

  return (
    <div>
      <h2>Pokémon List</h2>
      <ul>
        {pokemons.map((pokemon) => (
          <li key={pokemon.name}>
            <a href={`/pokemon/${pokemon.name}`}>{pokemon.name}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};
