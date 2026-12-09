import { Outlet } from 'react-router-dom';
import { Navbar } from '../Navbar/Navbar';

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-gray-200 py-4 text-center text-xs text-gray-500">
        Aplicação Multi-Página (SPA) com React Router DOM & Tailwind CSS
      </footer>
    </div>
  );
}
