import React, { useEffect, useState } from 'react';
import { LOCAL_CATEGORIES } from '../data/categories';

// Componente para mostrar las categorías de productos
const Categories = () => {
  // Variable para guardar la lista de categorías
  const [categories, setCategories] = useState([]);

  // Cargar las categorías desde el archivo compartido cuando el componente monte
  useEffect(() => {
    setCategories(LOCAL_CATEGORIES);
  }, []);

  return (
    // Grid - tabla de categorías
    <section>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {/* Para cada categoría, crear una tarjeta */}
        {categories.map(category => (
          // Tarjeta de una categoría
          <div key={category.id} className="bg-white rounded-lg p-4 text-center hover:scale-103 hover:shadow-md transition-all duration-200 cursor-pointer">
            
            {/* Imagen de la categoría */}
            <div className="h-40 overflow-hidden mb-3 rounded">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover rounded hover:scale-110 transition-transform duration-200"
                // Si la imagen no carga, ocultarla
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>

            {/* Nombre de la categoría */}
            <div>
              <h3 className="font-medium text-md text-gray-800 mb-1">{category.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
