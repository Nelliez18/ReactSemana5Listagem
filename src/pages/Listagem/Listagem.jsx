import { Link } from 'react-router-dom';
import { ITENS } from '../../data/itens';

export function Listagem() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Listagem de Conteúdos</h1>
        <p className="text-sm text-gray-600">
          Clique em um item para abrir a rota dinâmica <code className="text-blue-600">/item/:id</code>.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {ITENS.map((item) => (
          <article
            key={item.id}
            className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col justify-between gap-4 hover:border-blue-300 transition-colors"
          >
            <div className="space-y-2">
              <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                {item.categoria}
              </span>
              <h2 className="text-lg font-bold text-gray-800">{item.titulo}</h2>
              <p className="text-sm text-gray-600">{item.resumo}</p>
            </div>

            <Link
              to={`/item/${item.id}`}
              className="w-full text-center py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Ver Detalhes (ID: {item.id})
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
