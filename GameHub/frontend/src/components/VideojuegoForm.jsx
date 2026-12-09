import { useState } from 'react';

const GENEROS = [
  'Accion',
  'Aventura',
  'Terror',
  'Carreras',
  'Metroidvania',
  'RPG',
  'Deportes',
  'Estrategia',
  'Shooter',
  'Simulacion',
];

const PLATAFORMAS = [
  'PC',
  'PlayStation 5',
  'PlayStation 4',
  'Xbox',
  'Nintendo Switch',
  'Multiplataforma',
];

function VideojuegoForm({
  juegoEditando,
  guardando,
  errorFormulario,
  onGuardar,
  onCancelar,
}) {
  const [nombre, setNombre] = useState(juegoEditando ? juegoEditando.nombre : '');
  const [descripcion, setDescripcion] = useState(
    juegoEditando ? juegoEditando.descripcion : ''
  );
  const [genero, setGenero] = useState(juegoEditando ? juegoEditando.genero : '');
  const [plataformasSeleccionadas, setPlataformasSeleccionadas] = useState(
    juegoEditando
      ? juegoEditando.plataforma
          .split(',')
          .map((p) => p.trim())
          .filter(Boolean)
      : []
  );
  const [fechaLanzamiento, setFechaLanzamiento] = useState(
    juegoEditando ? juegoEditando.fecha_lanzamiento : ''
  );
  const [precio, setPrecio] = useState(
    juegoEditando ? String(juegoEditando.precio) : ''
  );
  const [errorLocal, setErrorLocal] = useState('');

  const opcionesGenero =
    juegoEditando?.genero && !GENEROS.includes(juegoEditando.genero)
      ? [...GENEROS, juegoEditando.genero]
      : GENEROS;

  const opcionesPlataforma = [
    ...PLATAFORMAS,
    ...plataformasSeleccionadas.filter((p) => !PLATAFORMAS.includes(p)),
  ];

  const alternarPlataforma = (item) => {
    setErrorLocal('');
    setPlataformasSeleccionadas((prev) =>
      prev.includes(item) ? prev.filter((p) => p !== item) : [...prev, item]
    );
  };

  const valorPlataforma = plataformasSeleccionadas.join(', ');

  const manejarSubmit = (e) => {
    e.preventDefault();
    setErrorLocal('');

    if (plataformasSeleccionadas.length === 0) {
      setErrorLocal('Selecciona al menos una plataforma.');
      return;
    }

    if (valorPlataforma.length > 50) {
      setErrorLocal('Las plataformas elegidas superan el máximo de 50 caracteres.');
      return;
    }

    onGuardar({
      nombre,
      descripcion,
      genero,
      plataforma: valorPlataforma,
      fecha_lanzamiento: fechaLanzamiento,
      precio: Number(precio),
    });
  };

  const mensajeAlerta = errorLocal || errorFormulario;

  return (
    <section className="bg-[#212529] border border-[#343a40] rounded-md p-5 mb-6">
      <h2 className="text-lg font-semibold text-white mb-4">
        {juegoEditando ? 'Editar videojuego' : 'Agregar videojuego'}
      </h2>

      {mensajeAlerta && (
        <div
          role="alert"
          className="mb-4 bg-[#2c0b0e] border border-[#842029] text-[#ea868f] px-3 py-2 rounded text-sm"
        >
          {mensajeAlerta}
        </div>
      )}

      <form onSubmit={manejarSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label htmlFor="form-nombre" className="block text-sm text-gray-300 mb-1">
            Nombre
          </label>
          <input
            id="form-nombre"
            type="text"
            required
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej: Hollow Knight"
            className="w-full px-3 py-2 bg-[#1a1d20] border border-[#495057] rounded text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label htmlFor="form-genero" className="block text-sm text-gray-300 mb-1">
            Género
          </label>
          <select
            id="form-genero"
            required
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
            className="w-full px-3 py-2 bg-[#1a1d20] border border-[#495057] rounded text-sm text-white focus:outline-none focus:border-indigo-500"
          >
            <option value="">Selecciona un género...</option>
            {opcionesGenero.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="form-fecha" className="block text-sm text-gray-300 mb-1">
            Fecha de lanzamiento
          </label>
          <input
            id="form-fecha"
            type="date"
            required
            value={fechaLanzamiento}
            onChange={(e) => setFechaLanzamiento(e.target.value)}
            className="w-full px-3 py-2 bg-[#1a1d20] border border-[#495057] rounded text-sm text-white focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label htmlFor="form-precio" className="block text-sm text-gray-300 mb-1">
            Precio
          </label>
          <input
            id="form-precio"
            type="number"
            required
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            placeholder="Ej: 25000"
            className="w-full px-3 py-2 bg-[#1a1d20] border border-[#495057] rounded text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="md:col-span-2">
          <div className="flex items-center justify-between mb-1.5">
            <span className="block text-sm text-gray-300">
              Plataformas (puedes elegir varias)
            </span>
            <span
              className={`text-xs ${
                valorPlataforma.length > 50 ? 'text-red-400' : 'text-gray-400'
              }`}
            >
              {valorPlataforma.length}/50 caracteres
            </span>
          </div>

          <div className="flex flex-wrap gap-2 p-3 bg-[#1a1d20] border border-[#495057] rounded">
            {opcionesPlataforma.map((item) => {
              const activa = plataformasSeleccionadas.includes(item);
              return (
                <label
                  key={item}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-medium border transition cursor-pointer select-none ${
                    activa
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-[#212529] border-[#495057] text-gray-300 hover:bg-[#2b3035]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={activa}
                    onChange={() => alternarPlataforma(item)}
                    className="sr-only"
                  />
                  <span>{item}</span>
                </label>
              );
            })}
          </div>

          {valorPlataforma && (
            <p className="mt-1.5 text-xs text-gray-400">
              Seleccionadas: <span className="text-gray-200">{valorPlataforma}</span>
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          <label htmlFor="form-descripcion" className="block text-sm text-gray-300 mb-1">
            Descripción
          </label>
          <textarea
            id="form-descripcion"
            rows="3"
            required
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Describe brevemente el videojuego..."
            className="w-full px-3 py-2 bg-[#1a1d20] border border-[#495057] rounded text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="md:col-span-2 flex flex-wrap gap-2 pt-1">
          <button
            type="submit"
            disabled={guardando}
            className="px-4 py-2 rounded text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white transition disabled:opacity-50 cursor-pointer"
          >
            {guardando
              ? 'Guardando...'
              : juegoEditando
                ? 'Guardar cambios'
                : 'Guardar videojuego'}
          </button>

          <button
            type="button"
            onClick={onCancelar}
            disabled={guardando}
            className="px-4 py-2 rounded text-sm bg-neutral-700 hover:bg-neutral-600 text-white transition cursor-pointer"
          >
            Cancelar
          </button>
        </div>
      </form>
    </section>
  );
}

export default VideojuegoForm;
