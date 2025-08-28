// src/api/videojuegos.js
const BASE_URL = "http://localhost:3000/appi/videojuegos"; // Ajusta la URL si es necesario

export const VideojuegosAPI = {
  // Obtener lista de todos los videojuegos
  list: async () => {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error("Error al obtener videojuegos");
    const data = await res.json();
    return data.datos ?? data; // Soporte si tu backend usa {datos: [...]}
  },

  // Obtener detalle de un videojuego por ID
  getById: async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw new Error("Error al obtener detalle del juego");
    const data = await res.json();
    return data.datos ?? data;
  }
};
