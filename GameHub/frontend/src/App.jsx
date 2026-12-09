
import { useState } from 'react';
import NavBar from './components/NavBar';
import LoginForm from './components/LoginForm';
import VideojuegoCard from './components/VideojuegoCard';
import Footer from './components/Footer';

function App() {
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [token, setToken] = useState('');
  const [videojuegos, setVideojuegos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  const [busqueda, setBusqueda] = useState('');
  const [genero, setGenero] = useState('Todos');
  const [plataforma, setPlataforma] = useState('Todas');

  // Cargar videojuegos desde Django
  const cargarVideojuegos = async (access) => {
    try {
      const res = await fetch('/api/videojuegos/', {
        headers: { Authorization: `Bearer ${access}` }
      });

      if (res.status === 401) {
        setToken('');
        setVideojuegos([]);
        setError('La sesión expiró.');
        return;
      }

      if (!res.ok) throw new Error();

      setVideojuegos(await res.json());
    } catch {
      setError('Error al cargar los videojuegos.');
    }
  };

  // Iniciar sesión
  const iniciarSesion = async (e) => {
    e.preventDefault();
    setCargando(true);
    setError('');

    try {
      const res = await fetch('/api/token/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: usuario,
          password: contrasena
        })
      });

      const datos = await res.json();

      if (!res.ok || !datos.access) {
        setError('Usuario o contraseña incorrectos.');
      } else {
        setToken(datos.access);
        await cargarVideojuegos(datos.access);
      }
    } catch {
      setError('No se pudo conectar con Django.');
    } finally {
      setCargando(false);
    }
  };

  // Cerrar sesión y limpiar datos
  const cerrarSesion = () => {
    setToken('');
    setVideojuegos([]);
    setUsuario('');
    setContrasena('');
    limpiarFiltros();
    setError('');
  };

  // Limpiar búsqueda y filtros
  const limpiarFiltros = () => {
    setBusqueda('');
    setGenero('Todos');
    setPlataforma('Todas');
  };

  // Obtener opciones disponibles
  const generos = ['Todos', ...new Set(videojuegos.map(j => j.genero))];
  const plataformas = ['Todas', ...new Set(videojuegos.map(j => j.plataforma))];

  // Aplicar búsqueda y filtros
  const resultados = videojuegos.filter(j => {
    const texto = busqueda.toLowerCase().trim();

    return (
      [j.nombre, j.genero, j.plataforma].some(v =>
        v.toLowerCase().includes(texto)
      ) &&
      (genero === 'Todos' || j.genero === genero) &&
      (plataforma === 'Todas' || j.plataforma === plataforma)
    );
  });

  const hayFiltros = busqueda || genero !== 'Todos' || plataforma !== 'Todas';

  // Mostrar login si no existe un token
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
    <div className="min-h-screen bg-[#181a1b] text-white flex flex-col">
      <NavBar usuario={usuario} onCerrarSesion={cerrarSesion} />

      <main className="flex-1 max-w-6xl w-full mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">
          Catálogo de Videojuegos
        </h1>

        <p className="text-sm text-gray-400 mb-4">
          Mostrando {resultados.length} de {videojuegos.length} videojuegos
        </p>

        {/* Buscador y filtros */}
        <div className="bg-[#212529] p-4 rounded mb-6 grid gap-3 md:grid-cols-3">
          <input
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            placeholder="Buscar videojuego..."
            className="bg-[#181a1b] p-2 rounded"
          />

          <select value={genero} onChange={e => setGenero(e.target.value)}
            className="bg-[#181a1b] p-2 rounded">
            {generos.map(g => <option key={g}>{g}</option>)}
          </select>

          <select value={plataforma} onChange={e => setPlataforma(e.target.value)}
            className="bg-[#181a1b] p-2 rounded">
            {plataformas.map(p => <option key={p}>{p}</option>)}
          </select>

          {hayFiltros && (
            <button onClick={limpiarFiltros} className="text-indigo-400">
              Limpiar filtros
            </button>
          )}
        </div>

        {/* Resultados */}
        {error && <p className="text-red-400 mb-4">{error}</p>}

        {cargando && videojuegos.length === 0 ? (
          <p>Cargando videojuegos...</p>
        ) : resultados.length === 0 ? (
          <p>No se encontraron videojuegos.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {resultados.map(j => (
              <VideojuegoCard key={j.id} juego={j} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
