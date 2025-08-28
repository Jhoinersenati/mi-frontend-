import { useEffect, useState } from "react";
import { VideojuegosAPI } from "../api/videojuegos";
import { Link } from "react-router-dom";

export default function Home() {
  const [juegos, setJuegos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await VideojuegosAPI.list();
        setJuegos(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-4">
      {/* Encabezado con tu estilo */}
      <div className="text-center mt-10 mb-8">
        <h1 className="text-4xl font-bold mb-6">Bienvenido</h1>
        <Link
          to="/pokemons"
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
        >
          Ir a Pokémon
        </Link>
      </div>

      {/* Lista de videojuegos */}
      <h2 className="text-2xl font-bold text-center mb-6">🎮 Lista de Videojuegos</h2>

      {loading ? (
        <p className="text-center">Cargando videojuegos...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : juegos.length === 0 ? (
        <p className="text-center text-gray-500">No hay videojuegos registrados.</p>
      ) : (
        <ul className="space-y-4">
          {juegos.map((j) => (
            <li key={j.id}>
              <div className="mx-auto rounded-xl bg-white shadow-lg hover:shadow-2xl transition duration-300 max-w-2xl hover:scale-105">
                <div className="md:flex">
                  <div className="md:shrink-0">
                    <img
                      className="h-48 w-full object-cover md:h-full md:w-48"
                      src={`/img/${j.url_img}`}
                      alt={j.nombre}
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between">
                    <div>
                      <h2 className="text-sm font-semibold tracking-wide text-indigo-600 uppercase">
                        {j.nombre}
                      </h2>
                      <p className="mt-1 text-lg font-medium text-gray-900">{j.genero}</p>
                      <p className="mt-2 text-gray-600">{j.plataforma}</p>
                    </div>
                    <div className="mt-4">
                      <Link
                        to={`/juego/${j.id}`}
                        className="px-3 py-1 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition"
                      >
                        Ver Detalles del juego
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
