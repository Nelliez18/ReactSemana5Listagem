import { NavLink } from 'react-router-dom';

export function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-blue-600 text-white shadow-sm'
        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-slate-900 text-white shadow-md">
      <nav className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="text-lg font-bold tracking-tight">
          Portal SPA • React Router
        </span>

        <div className="flex items-center gap-2">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/listagem" className={linkClass}>
            Listagem
          </NavLink>
          <NavLink to="/item/1" className={linkClass}>
            Detalhes (Ex. #1)
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
