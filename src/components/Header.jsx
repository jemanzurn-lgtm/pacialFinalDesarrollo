import React from 'react';

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600">Mi Tienda</h1>
        <nav className="space-x-6 text-gray-700">
          <a href="#" className="hover:text-indigo-600">Inicio</a>
          <a href="#" className="hover:text-indigo-600">Productos</a>
          <a href="#" className="hover:text-indigo-600">Contacto</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
