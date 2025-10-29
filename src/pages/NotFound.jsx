import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="w-full max-w-md bg-gray-900 rounded-xl shadow-2xl p-8 text-center">
      <h1 className="text-6xl font-bold text-theme-orange mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-theme-light-green mb-6">
        Página Não Encontrada
      </h2>
      <p className="text-gray-300 mb-8">
        Desculpe, a página que você está procurando não existe.
      </p>
      <Link 
        to="/" 
        className="px-6 py-3 bg-theme-teal hover:bg-theme-teal/80 text-white font-bold rounded-lg transition-colors"
      >
        Voltar para a Home
      </Link>
    </div>
  );
}

export default NotFound;