import { useParams, Link } from 'react-router-dom';
import { ITENS } from '../../data/itens';

export function Detalhes() {
  const { id } = useParams();
  const item = ITENS.find((registro) => registro.id === id);

  if (!item) {
    return (
      <div className="bg-white border border-red-200 rounded-xl p-6 text-center space-y-4">
        <p className="text-sm font-semibold text-red-600">
          Parâmetro capturado na URL: ID #{id}
        </p>
        <h1 className="text-xl font-bold text-gray-900">Item não encontrado</h1>
        <Link
          to="/listagem"
          className="inline-block px-4 py-2 bg-gray-800 text-white text-sm rounded-lg"
        >
          Voltar para Listagem
        </Link>
      </div>
    );
  }

  return (
    <article className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-4">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
          ID capturado via useParams(): {id}
        </span>
        <span className="text-xs font-medium text-gray-500">
          Categoria: {item.categoria}
        </span>
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{item.titulo}</h1>
      <p className="text-gray-700 leading-relaxed">{item.descricaoCompleta}</p>

      <div className="pt-2">
        <Link
          to="/listagem"
          className="inline-block px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-medium rounded-lg transition-colors"
        >
          ← Voltar para Listagem
        </Link>
      </div>
    </article>
  );
}
