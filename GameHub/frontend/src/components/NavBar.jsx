import Logo from './Logo';

// Adaptado de src/components/layout/NavBar.jsx de la plantilla GameHub (MIT)
function NavBar({ usuario, onCerrarSesion }) {
  return (
    <nav className="bg-[#212529] border-b border-[#343a40]">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <Logo />

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-300">
            Usuario: <strong className="text-white">{usuario}</strong>
          </span>

          <button
            type="button"
            onClick={onCerrarSesion}
            className="px-3 py-1.5 rounded text-sm border border-gray-500 text-gray-200 hover:bg-gray-700 transition cursor-pointer"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
