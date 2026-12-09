import Logo from './Logo';

// Adaptado de src/pages/Auth/Login.jsx de la plantilla GameHub (MIT)
function LoginForm({
  usuario,
  setUsuario,
  contrasena,
  setContrasena,
  cargando,
  error,
  onSubmit,
}) {
  return (
    <div className="min-h-screen bg-[#181a1b] flex items-center justify-center px-4">
      <div className="max-w-sm w-full bg-[#212529] border border-[#343a40] rounded-md p-6">
        <div className="text-center mb-5">
          <Logo />
          <p className="mt-2 text-sm text-gray-400">
            Inicia sesión para ver el catálogo
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          {error && (
            <div
              role="alert"
              className="bg-[#2c0b0e] border border-[#842029] text-[#ea868f] px-3 py-2 rounded text-sm"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="usuario"
              className="block text-sm text-gray-300 mb-1"
            >
              Usuario
            </label>
            <input
              id="usuario"
              name="usuario"
              type="text"
              autoComplete="username"
              required
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              placeholder="Ingresa tu usuario"
              className="w-full px-3 py-2 bg-[#1a1d20] border border-[#495057] rounded text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label
              htmlFor="contrasena"
              className="block text-sm text-gray-300 mb-1"
            >
              Contraseña
            </label>
            <input
              id="contrasena"
              name="contrasena"
              type="password"
              autoComplete="current-password"
              required
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              placeholder="Ingresa tu contraseña"
              className="w-full px-3 py-2 bg-[#1a1d20] border border-[#495057] rounded text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={cargando}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded text-sm font-medium transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {cargando ? 'Ingresando...' : 'Iniciar sesión'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
