import { Link } from 'react-router-dom';

export function Home() {
  return (
    <section className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm text-center space-y-5">
      <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
        Single Page Application
      </span>

      <h1 className="text-2xl sm:text-4xl font-bold text-gray-900">
        Bem-vindo ao Catálogo de Tecnologias Front-End
      </h1>

      <p className="max-w-2xl mx-auto text-gray-600 text-sm sm:text-base">
        Navegue entre as páginas instantaneamente sem recarregar o navegador utilizando
        React Router DOM, Layout compartilhado com Outlet e rotas dinâmicas.
      </p>

      <div className="pt-2">
        <Link
          to="/listagem"
          className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
        >
          Explorar Listagem de Itens
        </Link>
      </div>
    </section>
  );
}
