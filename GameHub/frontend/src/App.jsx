import { useState } from 'react';
import NavBar from './components/NavBar';
import LoginForm from './components/LoginForm';
import VideojuegoCard from './components/VideojuegoCard';
import VideojuegoForm from './components/VideojuegoForm';
import Footer from './components/Footer';

function obtenerMensajeError(datos, respaldo) {
  if (!datos || typeof datos !== 'object') return respaldo;
  if (typeof datos.detail === 'string') return datos.detail;
  for (const clave of Object.keys(datos)) {
    const valor = datos[clave];
    if (Array.isArray(valor) && valor.length > 0) {
      return `${clave}: ${valor[0]}`;
    }
    if (typeof valor === 'string') {
      return `${clave}: ${valor}`;
    }
  }
  return respaldo;
}

function App() {
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [token, setToken] = useState('');
  const [videojuegos, setVideojuegos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  // Estados del buscador y filtros locales
  const [busqueda, setBusqueda] = useState('');
  const [generoSeleccionado, setGeneroSeleccionado] = useState('Todos');
  const [plataformaSeleccionada, setPlataformaSeleccionada] = useState('Todas');

  // Estados del CRUD (Agregar / Editar / Eliminar)
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [juegoEditando, setJuegoEditando] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [errorFormulario, setErrorFormulario] = useState('');
  const [mensajeExito, setMensajeExito] = useState('');

  const cargarVideojuegos = async (access) => {
    try {
      const respuesta = await fetch('/api/videojuegos/', {
        headers: {
          Authorization: `Bearer ${access}`,
        },
      });

      if (respuesta.status === 401) {
        setToken('');
        setVideojuegos([]);
        setError('La sesión expiró. Vuelve a iniciar sesión.');
        return;
      }

      if (!respuesta.ok) {
        setError('No se pudieron cargar los videojuegos.');
        return;
      }

      const datos = await respuesta.json();
      setVideojuegos(datos);
    } catch {
      setError('Error al cargar el catálogo desde Django.');
    }
  };

  const iniciarSesion = async (e) => {
    e.preventDefault();
    setError('');
    setCargando(true);

    try {
      const respuesta = await fetch('/api/token/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: usuario,
          password: contrasena,
        }),
      });

      const datos = await respuesta.json();

      if (respuesta.ok && datos.access) {
        setToken(datos.access);
        await cargarVideojuegos(datos.access);
      } else {
        setError('Usuario o contraseña incorrectos.');
      }
    } catch {
      setError('No se pudo conectar con el servidor Django.');
    } finally {
      setCargando(false);
    }
  };

  const cerrarSesion = () => {
    setToken('');
    setVideojuegos([]);
    setUsuario('');
    setContrasena('');
    setBusqueda('');
    setGeneroSeleccionado('Todos');
    setPlataformaSeleccionada('Todas');
    setError('');
    setMostrarFormulario(false);
    setJuegoEditando(null);
    setErrorFormulario('');
    setMensajeExito('');
  };

  const abrirFormularioNuevo = () => {
    setJuegoEditando(null);
    setErrorFormulario('');
    setMensajeExito('');
    setMostrarFormulario(true);
  };

  const abrirFormularioEditar = (juego) => {
    setJuegoEditando(juego);
    setErrorFormulario('');
    setMensajeExito('');
    setMostrarFormulario(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelarFormulario = () => {
    setMostrarFormulario(false);
    setJuegoEditando(null);
    setErrorFormulario('');
  };

  const guardarVideojuego = async (datosFormulario) => {
    setErrorFormulario('');
    setMensajeExito('');
    setGuardando(true);

    const esEdicion = Boolean(juegoEditando);
    const url = esEdicion
      ? `/api/videojuegos/${juegoEditando.id}/`
      : '/api/videojuegos/';
    const metodo = esEdicion ? 'PATCH' : 'POST';

    try {
      const respuesta = await fetch(url, {
        method: metodo,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(datosFormulario),
      });

      if (respuesta.status === 401) {
        setToken('');
        setVideojuegos([]);
        setMostrarFormulario(false);
        setError('La sesión expiró. Vuelve a iniciar sesión.');
        return;
      }

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        setErrorFormulario(
          obtenerMensajeError(datos, 'No se pudo guardar el videojuego.')
        );
        return;
      }

      await cargarVideojuegos(token);
      setMostrarFormulario(false);
      setJuegoEditando(null);
      setMensajeExito(
        esEdicion
          ? 'Videojuego actualizado correctamente.'
          : 'Videojuego creado correctamente.'
      );
    } catch {
      setErrorFormulario('No se pudo conectar con el servidor Django.');
    } finally {
      setGuardando(false);
    }
  };

  const eliminarVideojuego = async (juego) => {
    const confirmado = window.confirm(
      `¿Seguro que deseas eliminar "${juego.nombre}"?`
    );
    if (!confirmado) return;

    setError('');
    setMensajeExito('');

    try {
      const respuesta = await fetch(`/api/videojuegos/${juego.id}/`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (respuesta.status === 401) {
        setToken('');
        setVideojuegos([]);
        setError('La sesión expiró. Vuelve a iniciar sesión.');
        return;
      }

      if (!respuesta.ok) {
        setError('No se pudo eliminar el videojuego.');
        return;
      }

      if (juegoEditando && juegoEditando.id === juego.id) {
        setMostrarFormulario(false);
        setJuegoEditando(null);
      }

      await cargarVideojuegos(token);
      setMensajeExito(`"${juego.nombre}" eliminado correctamente.`);
    } catch {
      setError('Error al eliminar el videojuego en Django.');
    }
  };

  const limpiarFiltros = () => {
    setBusqueda('');
    setGeneroSeleccionado('Todos');
    setPlataformaSeleccionada('Todas');
  };

  // Listas de opciones únicas obtenidas de los datos reales de Django
  const generos = ['Todos', ...new Set(videojuegos.map((juego) => juego.genero))];
  const plataformas = [
    'Todas',
    ...new Set(
      videojuegos.flatMap((juego) =>
        juego.plataforma
          .split(',')
          .map((p) => p.trim())
          .filter(Boolean)
      )
    ),
  ];

  // Filtro en memoria sobre los videojuegos ya cargados
  const texto = busqueda.trim().toLowerCase();
  const videojuegosFiltrados = videojuegos.filter((juego) => {
    const coincideTexto =
      texto === '' ||
      juego.nombre.toLowerCase().includes(texto) ||
      juego.genero.toLowerCase().includes(texto) ||
      juego.plataforma.toLowerCase().includes(texto);

    const coincideGenero =
      generoSeleccionado === 'Todos' || juego.genero === generoSeleccionado;

    const plataformasJuego = juego.plataforma
      .split(',')
      .map((p) => p.trim());
    const coincidePlataforma =
      plataformaSeleccionada === 'Todas' ||
      plataformasJuego.includes(plataformaSeleccionada);

    return coincideTexto && coincideGenero && coincidePlataforma;
  });

  const hayFiltrosActivos =
    busqueda.trim() !== '' ||
    generoSeleccionado !== 'Todos' ||
    plataformaSeleccionada !== 'Todas';

  // Si no hay token JWT, mostrar pantalla de inicio de sesión
  if (!token) {
    return (
      <LoginForm
        usuario={usuario}
        setUsuario={setUsuario}
        contrasena={contrasena}
        setContrasena={setContrasena}
        cargando={cargando}
        error={error}
        onSubmit={iniciarSesion}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#181a1b] text-gray-100 flex flex-col">
      <NavBar usuario={usuario} onCerrarSesion={cerrarSesion} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
        {/* Encabezado sencillo con botón Agregar */}
        <header className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Catálogo de Videojuegos
            </h1>
            <p className="text-sm text-gray-400">
              Mostrando {videojuegosFiltrados.length} de {videojuegos.length}{' '}
              videojuegos
            </p>
          </div>

          <button
            type="button"
            onClick={abrirFormularioNuevo}
            className="px-4 py-2 rounded text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white transition cursor-pointer self-start sm:self-auto"
          >
            + Agregar videojuego
          </button>
        </header>

        {/* Mensaje de éxito */}
        {mensajeExito && (
          <div className="mb-5 bg-[#051b11] border border-[#0f5132] text-[#75b798] px-4 py-3 rounded text-sm flex items-center justify-between gap-3">
            <span>{mensajeExito}</span>
            <button
              type="button"
              onClick={() => setMensajeExito('')}
              className="text-xs underline cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        )}

        {/* Formulario para Agregar o Editar */}
        {mostrarFormulario && (
          <VideojuegoForm
            key={juegoEditando ? juegoEditando.id : 'nuevo'}
            juegoEditando={juegoEditando}
            guardando={guardando}
            errorFormulario={errorFormulario}
            onGuardar={guardarVideojuego}
            onCancelar={cancelarFormulario}
          />
        )}

        {/* Caja de buscador y filtros estilo Bootstrap */}
        <section className="bg-[#212529] border border-[#343a40] rounded-md p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
            <div className="md:col-span-2">
              <label
                htmlFor="buscador"
                className="block text-sm text-gray-300 mb-1"
              >
                Buscar
              </label>
              <input
                id="buscador"
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar por nombre, género o plataforma..."
                className="w-full px-3 py-2 bg-[#1a1d20] border border-[#495057] rounded text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label
                htmlFor="filtro-genero"
                className="block text-sm text-gray-300 mb-1"
              >
                Género
              </label>
              <select
                id="filtro-genero"
                value={generoSeleccionado}
                onChange={(e) => setGeneroSeleccionado(e.target.value)}
                className="w-full px-3 py-2 bg-[#1a1d20] border border-[#495057] rounded text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                {generos.map((genero) => (
                  <option key={genero} value={genero}>
                    {genero}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filtro-plataforma"
                className="block text-sm text-gray-300 mb-1"
              >
                Plataforma
              </label>
              <select
                id="filtro-plataforma"
                value={plataformaSeleccionada}
                onChange={(e) => setPlataformaSeleccionada(e.target.value)}
                className="w-full px-3 py-2 bg-[#1a1d20] border border-[#495057] rounded text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                {plataformas.map((plataforma) => (
                  <option key={plataforma} value={plataforma}>
                    {plataforma}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {hayFiltrosActivos && (
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={limpiarFiltros}
                className="px-3 py-1.5 rounded text-xs bg-neutral-700 hover:bg-neutral-600 text-white transition cursor-pointer"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </section>

        {/* Mensaje de error si ocurre alguno */}
        {error && (
          <div
            role="alert"
            className="mb-5 bg-[#2c0b0e] border border-[#842029] text-[#ea868f] px-4 py-3 rounded text-sm"
          >
            {error}
          </div>
        )}

        {/* Estado de carga o listado */}
        {cargando && videojuegos.length === 0 ? (
          <p className="py-12 text-center text-sm text-gray-400">
            Cargando videojuegos...
          </p>
        ) : videojuegosFiltrados.length === 0 ? (
          <div className="bg-[#212529] border border-[#343a40] rounded-md py-10 px-4 text-center">
            <p className="text-sm text-gray-300">
              No se encontraron videojuegos con esos criterios.
            </p>
            {hayFiltrosActivos && (
              <button
                type="button"
                onClick={limpiarFiltros}
                className="mt-3 px-4 py-1.5 rounded text-sm bg-indigo-600 hover:bg-indigo-700 text-white transition cursor-pointer"
              >
                Limpiar filtros
              </button>
            )}
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {videojuegosFiltrados.map((juego) => (
              <VideojuegoCard
                key={juego.id}
                juego={juego}
                onEditar={abrirFormularioEditar}
                onEliminar={eliminarVideojuego}
              />
            ))}
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
