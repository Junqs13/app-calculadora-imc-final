// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import App from './App.jsx'; // Nosso Layout principal
import Home from './pages/Home.jsx';
import IMC from './pages/IMC.jsx';
import NotFound from './pages/NotFound.jsx';

import './index.css'; 

// Cria o roteador
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // O layout 'App' é o elemento principal
    
    // MUDANÇA AQUI: Removemos o 'errorElement' e o 'path: *' separado
    
    children: [
      // Rotas "filhas" que serão renderizadas dentro do <Outlet /> do App
      {
        path: '/',
        element: <Home />, // Página principal
      },
      {
        path: '/imc',
        element: <IMC />, // Página da calculadora
      },
      {
        // MUDANÇA AQUI: A rota 404 agora é "filha" do layout
        // Isso garante que ela tenha o Navbar, Footer e fundo corretos.
        path: '*',
        element: <NotFound />,
      }
    ],
  },
  // O 'path: *' que estava aqui foi movido para dentro dos 'children'
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);