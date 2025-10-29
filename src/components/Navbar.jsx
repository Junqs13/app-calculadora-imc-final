import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="w-full bg-gray-900 p-4 shadow-lg">
      <div className="w-full max-w-5xl mx-auto flex justify-between items-center">
        {/* Nome da Empresa Fictícia */}
        <Link to="/" className="text-2xl font-bold text-theme-teal tracking-wider">
          Vitality Tech
        </Link>
        
        {/* Links de Navegação */}
        <div className="flex space-x-6">
          <Link to="/" className="text-lg text-theme-light-green hover:text-theme-teal transition-colors">
            Home
          </Link>
          <Link to="/imc" className="text-lg text-theme-light-green hover:text-theme-teal transition-colors">
            IMC
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;