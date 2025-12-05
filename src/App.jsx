import React, { useState } from 'react';
import ProductList from './components/ProductList';
import Categories from './components/Categories';
import Users from './components/Users';
import AddProduct from './components/AddProduct';

// COMPONENTE PRINCIPAL - Esta es la página principal de la tienda
function App() {
  // Variable para saber qué botón está seleccionado (productos, categorías o usuarios)
  const [activeTab, setActiveTab] = useState('productos');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ENCABEZADO - Parte de arriba con el nombre de la tienda y estudiantes */}
      <header className="bg-indigo-700 text-white py-4 px-6">
        <h1 className="text-3xl font-bold mb-2">MI TIENDA</h1>
        <div className="text-sm flex gap-8">
          <span>Jualex Enrique Manzur Navarro - 192450</span>
          <span>Mairin Dayani Bayona Alvarez - 192470</span>
        </div>
      </header>

      <div className="flex">
        {/* MENÚ LATERAL IZQUIERDO - Los botones para navegar */}
        <aside className="w-48 bg-indigo-900 text-white p-4 min-h-screen">
          {/* Botón para mostrar la lista de productos */}
          <button
            onClick={() => setActiveTab('productos')}
            className={`w-full text-left px-4 py-2 rounded mb-2 ${activeTab === 'productos' ? 'bg-white text-indigo-900' : 'hover:bg-indigo-800'}`}
          >
            Productos
          </button>
          
          {/* Botón para mostrar las categorías */}
          <button
            onClick={() => setActiveTab('categorias')}
            className={`w-full text-left px-4 py-2 rounded mb-2 ${activeTab === 'categorias' ? 'bg-white text-indigo-900' : 'hover:bg-indigo-800'}`}
          >
            Categorías
          </button>
          
          {/* Botón para mostrar la lista de usuarios */}
          <button
            onClick={() => setActiveTab('usuarios')}
            className={`w-full text-left px-4 py-2 rounded ${activeTab === 'usuarios' ? 'bg-white text-indigo-900' : 'hover:bg-indigo-800'}`}
          >
            Usuarios
          </button>
          
          {/* Botón para mostrar el formulario de registrar producto */}
          <button
            onClick={() => setActiveTab('registrar')}
            className={`w-full text-left px-4 py-2 rounded mt-4 ${activeTab === 'registrar' ? 'bg-white text-indigo-900' : 'hover:bg-indigo-800'}`}
          >
            Registrar producto
          </button>
        </aside>

        {/* CONTENIDO PRINCIPAL - Aquí va el contenido que cambia según el botón seleccionado */}
        <main className="flex-1 p-8">
          {/* Si está seleccionado "productos", muestra la lista de productos */}
          {activeTab === 'productos' && <ProductList />}
          
          {/* Si está seleccionado "categorías", muestra las categorías */}
          {activeTab === 'categorias' && <Categories />}
          
          {/* Si está seleccionado "usuarios", muestra la lista de usuarios */}
          {activeTab === 'usuarios' && <Users />}

          {/* Si está seleccionado "registrar", mostrar formulario para crear producto */}
          {activeTab === 'registrar' && <AddProduct />}
        </main>
      </div>
    </div>
  );
}

export default App;
