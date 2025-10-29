// src/App.jsx
// Este é o nosso novo componente de Layout

import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    // Este div agora controla o fundo e a estrutura de todas as páginas
    <div className="min-h-screen bg-theme-dark text-white flex flex-col font-sans">
      
      <Navbar />

      {/* Área principal onde as páginas (Home, IMC, 404) serão renderizadas */}
      <main className="flex-grow flex flex-col items-center justify-center p-4">
        {/* <Outlet /> renderiza o componente da rota atual */}
        <Outlet />
      </main>

      <Footer />
      
    </div>
  );
}

export default App;