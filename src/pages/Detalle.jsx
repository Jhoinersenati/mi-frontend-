import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { VideojuegosAPI } from "../api/videojuegos";

const POKEAPI_BASE_URL = "https://pokeapi.co/api/v2/pokemon/";

function isPokemonId(id) {
  return id.startsWith("pokemon-");
}

export default function Detalle() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        if (isPokemonId(id)) {
          const pokemonName = id.replace("pokemon-", "");
          const res = await fetch(`${POKEAPI_BASE_URL}${pokemonName}`);
          if (!res.ok) throw new Error("No se encontró el Pokémon");
          const pokeData = await res.json();

          setData({
            nombre: pokeData.name,
            img: pokeData.sprites.front_default,
            tipo: pokeData.types.map((t) => t.type.name).join(", "),
            experiencia: pokeData.base_experience,
            altura: pokeData.height,
            peso: pokeData.weight
          });
        } else {
          const juego = await VideojuegosAPI.getById(id);
          setData(juego);
        }
      } catch (err) {
        setError("Error al cargar los detalles");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <p className="text-center mt-10">Cargando detalles...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  if (!data) return <p className="text-center mt-10">No se encontraron datos</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 p-4 bg-white shadow-lg rounded-xl">
      <img
        src={data.img || `/img/${data.url_img}`}
        alt={data.nombre}
        className="w-full h-64 object-cover rounded-lg mb-4"
      />
      <h1 className="text-3xl font-bold mb-2 capitalize">{data.nombre}</h1>

      {id.startsWith("pokemon-") ? (
        <>
          <p className="text-lg text-gray-700 mb-2">Tipo: {data.tipo}</p>
          <p className="text-lg text-gray-700 mb-2">Experiencia: {data.experiencia}</p>
          <p className="text-lg text-gray-700 mb-2">Altura: {data.altura}</p>
          <p className="text-lg text-gray-700 mb-2">Peso: {data.peso}</p>
        </>
      ) : (
        <>
          <p className="text-lg text-gray-700 mb-2">🎮 Género: {data.genero}</p>
          <p className="text-lg text-gray-700 mb-2">🖥 Plataforma: {data.plataforma}</p>
          <p className="text-lg text-gray-700 mb-2">💰 Precio: ${data.precio}</p>
          <p className="text-lg text-gray-700 mb-2">📅 Fecha: {data.fecha_lanzamiento}</p>
          <p className="text-lg text-gray-700 mb-2">🏢 Desarrollador: {data.desarrollador}</p>
          <p className="mt-4 text-gray-600">{data.descripcion}</p>
        </>
      )}

      <div className="mt-6 text-center">
        <Link
          to="/"
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          🔙 Volver
        </Link>
      </div>
    </div>
  );
}
