import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchPokemons } from "../api/pokeapi.js";

export default function Pokemons() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPokemonsData = async () => {
      try {
        const data = await fetchPokemons(); // Traemos 20 pokémon
        //  Mapeamos para quedarnos con nombre e imagen
        console.log(data);
        
        const pokesMapeados = data.map((poke) => {
          const id = poke.url.split("/").filter(Boolean).pop(); // Sacamos el ID
          return {
            nombre: poke.name,
            img: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
          };
        });
        setPokemons(pokesMapeados);
      } catch (err) {
        
        console.error("Error al traer pokemons:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemonsData();
  }, []);

  if (loading) return <p className="text-center mt-10">Cargando pokemons...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-6 text-center">Pokémon List</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {pokemons.map((poke) => (
          <div
            key={poke.nombre}
            className="bg-white shadow-md rounded-lg p-4 text-center"
          >
            <img
              src={poke.img}
              alt={poke.nombre}
              className="w-24 h-24 mx-auto mb-2"
            />
            <h2 className="font-bold text-lg capitalize mb-2">{poke.nombre}</h2>
            <Link
              to={`/juego/pokemon-${poke.nombre}`}
              className="px-2 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              Mostrar detalles
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
