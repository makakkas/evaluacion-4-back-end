import { useState } from 'react';

function formatearFecha(fechaTexto) {
  if (!fechaTexto) return 'Sin fecha';
  const partes = fechaTexto.split('-');
  if (partes.length !== 3) return fechaTexto;
  return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function obtenerUrlImagen(imagen) {
  if (!imagen) return '';
  if (imagen.includes('https%3A/')) {
    return 'https://' + imagen.split('https%3A/')[1].replace(/^\/+/, '');
  }
  if (imagen.includes('http%3A/')) {
    return 'http://' + imagen.split('http%3A/')[1].replace(/^\/+/, '');
  }
  return imagen;
}

// Adaptado de las tarjetas de src/pages/Main/Products.jsx de la plantilla GameHub (MIT)
function VideojuegoCard({ juego, onEditar, onEliminar }) {
  const [errorImagen, setErrorImagen] = useState(false);
  const urlImagen = obtenerUrlImagen(juego.imagen);
  const mostrarImagen = Boolean(urlImagen) && !errorImagen;

  const plataformas = juego.plataforma
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article className="bg-[#212529] border border-[#343a40] rounded-md overflow-hidden flex flex-col">
      {/* Cabecera de imagen */}
      <div className="h-44 bg-[#1a1d20] border-b border-[#343a40]">
        {mostrarImagen ? (
          <img
            src={urlImagen}
            alt={juego.nombre}
            onError={() => setErrorImagen(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm text-gray-500">
            Sin imagen
          </div>
        )}
      </div>

      {/* Cuerpo de la tarjeta */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-semibold text-white mb-1">
          {juego.nombre}
        </h3>

        <div className="flex flex-wrap gap-2 mt-1">
          <span className="bg-indigo-600 text-white text-xs px-2 py-0.5 rounded">
            {juego.genero}
          </span>
          {plataformas.map((plat) => (
            <span
              key={plat}
              className="bg-gray-600 text-white text-xs px-2 py-0.5 rounded"
            >
              {plat}
            </span>
          ))}
        </div>

        <p className="text-sm text-gray-300 mt-3 mb-4 flex-1">
          {juego.descripcion}
        </p>

        <p className="text-lg font-bold text-white mb-3">
          ${Number(juego.precio).toLocaleString('es-CL')}
        </p>

        {/* Botones de acción CRUD */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onEditar(juego)}
            className="flex-1 px-3 py-1.5 rounded text-xs font-medium border border-indigo-500 text-indigo-300 hover:bg-indigo-600 hover:text-white transition cursor-pointer"
          >
            Editar
          </button>
          <button
            type="button"
            onClick={() => onEliminar(juego)}
            className="flex-1 px-3 py-1.5 rounded text-xs font-medium border border-red-500 text-red-300 hover:bg-red-600 hover:text-white transition cursor-pointer"
          >
            Eliminar
          </button>
        </div>
      </div>

      {/* Pie de tarjeta */}
      <div className="px-4 py-2.5 bg-[#1a1d20] border-t border-[#343a40] text-xs text-gray-400 flex justify-between">
        <span>Lanzamiento: {formatearFecha(juego.fecha_lanzamiento)}</span>
        <span>ID #{juego.id}</span>
      </div>
    </article>
  );
}

export default VideojuegoCard;
