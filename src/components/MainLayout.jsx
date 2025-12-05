import React, { useState } from 'react';
import ProductList from './ProductList';
import Categories from './Categories';
import Users from './Users';

const MainLayout = () => {
  const [activeTab, setActiveTab] = useState('productos');

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-4 shadow">
        <div className="max-w-full px-6">
          <h1 className="text-3xl font-bold text-center mb-2">MI TIENDA</h1>
          <div className="flex justify-center gap-12 text-sm">
            <span>Jualex Enrique Manzur Navarro - 192450</span>
            <span>Mairin Dayani Bayona Alvarez - 192470</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <nav className="w-56 bg-indigo-900 text-white shadow-lg p-4">
          <h2 className="text-lg font-bold mb-4">Menú</h2>
          <button
            onClick={() => setActiveTab('productos')}
            className={`block w-full px-4 py-2 rounded mb-2 text-left transition ${
              activeTab === 'productos' ? 'bg-white text-indigo-900 font-bold' : 'hover:bg-indigo-800'
            }`}
          >
            Productos
          </button>
          <button
            onClick={() => setActiveTab('categorias')}
            className={`block w-full px-4 py-2 rounded mb-2 text-left transition ${
              activeTab === 'categorias' ? 'bg-white text-indigo-900 font-bold' : 'hover:bg-indigo-800'
            }`}
          >
            Categorías
          </button>
          <button
            onClick={() => setActiveTab('usuarios')}
            className={`block w-full px-4 py-2 rounded text-left transition ${
              activeTab === 'usuarios' ? 'bg-white text-indigo-900 font-bold' : 'hover:bg-indigo-800'
            }`}
          >
            Usuarios
          </button>
        </nav>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          {activeTab === 'productos' && <ProductList />}
          {activeTab === 'categorias' && <Categories />}
          {activeTab === 'usuarios' && <Users />}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
