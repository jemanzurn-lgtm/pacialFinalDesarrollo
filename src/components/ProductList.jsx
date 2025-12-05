import React, { useEffect, useState } from 'react';
import { getProducts } from '../services/api';
import { subscribe } from '../services/eventBus';

// Componente para mostrar todos los productos de la tienda
const ProductList = () => {
  // Lista de productos que se mostrará en la pantalla
  const [products, setProducts] = useState([]);
  
  // Variable para saber si estamos cargando los datos
  const [loading, setLoading] = useState(true);

  // Función que se ejecuta cuando el componente aparece en la pantalla
  // Se usa para cargar los productos desde el servidor
  useEffect(() => {
    const loadProducts = async () => {
      try {
        // Traer 120 productos del servidor
        const data = await getProducts(120, 0);
        
        // Si los datos son válidos, procesarlos
        if (Array.isArray(data)) {
          // Saltar los primeros 2 productos (tienen imágenes rotas)
          // y guardar solo los primeros 50
          const filtered = data
            .filter((p, idx) => idx >= 2)
            .slice(0, 50);
          
          // Guardar los productos en la variable
          // Además, cargar productos creados localmente (persistidos en localStorage)
          let merged = filtered;
          try {
            const key = 'localProducts';
            const localJson = window.localStorage.getItem(key);
            if (localJson) {
              const local = JSON.parse(localJson);
              if (Array.isArray(local) && local.length) {
                // evitar duplicados: solo añadir los que no están en 'filtered'
                const toAdd = local.filter(lp => !filtered.find(f => f.id === lp.id));
                merged = [...filtered, ...toAdd];
              }
            }
          } catch (e) {
            console.error('localStorage read error', e);
          }
          setProducts(merged);
        }
      } catch (error) {
        // Si hay error, mostrarlo en la consola
        console.error('Error:', error);
      } finally {
        // Cambiar la variable de carga a false (ya terminamos de cargar)
        setLoading(false);
      }
    };
    
    // Ejecutar la función
    loadProducts();
  }, []); // Esto hace que solo se ejecute UNA VEZ al abrir la página

  // Suscribirse a productos nuevos para añadirlos al final
  useEffect(() => {
    const unsubscribe = subscribe('product.created', (newProduct) => {
      console.debug('[ProductList] received product.created', newProduct);
      // Añadir el producto al final de la lista
      setProducts(prev => {
        // Evitar duplicados si ya existe
        if (prev.find(p => p.id === newProduct.id)) return prev;
        console.debug('[ProductList] appending new product id=', newProduct.id);
        return [...prev, newProduct];
      });
    });
    return () => unsubscribe();
  }, []);

  // Si aún está cargando, mostrar mensaje
  if (loading) return <div className="text-center py-20">Cargando...</div>;

  return (
    // Grid - tabla de productos que se adapta al tamaño de pantalla
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {/* Para cada producto, crear una tarjeta */}
      {products.map(product => (
        // Tarjeta individual de un producto
        <div key={product.id} className="bg-white rounded shadow p-4 hover:shadow-md hover:scale-102 transition-all duration-200 cursor-pointer flex flex-col">
          
          {/* Caja para la imagen del producto */}
          <div className="h-40 w-full bg-gray-200 rounded mb-3 overflow-hidden">
            {(() => {
              const imgSrc = (product.images && product.images.length) ? product.images[0] : (product.category?.image || 'https://via.placeholder.com/200');
              return (
                <img
                  src={imgSrc}
                  alt={product.title}
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-200"
                  // Si la imagen no carga, usar imagen de categoría
                  onError={(e) => {
                    e.target.src = product.category?.image || 'https://via.placeholder.com/200';
                  }}
                />
              );
            })()}
          </div>
          
          {/* Nombre del producto */}
          <h3 className="font-bold text-sm mb-2 line-clamp-2">{product.title}</h3>
          
          {/* Descripción del producto (corta) */}
          <p className="text-gray-600 text-xs mb-3 flex-grow line-clamp-3">{product.description}</p>
          
          {/* Precio del producto (al final) */}
          <p className="text-indigo-600 font-bold text-lg">${product.price}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
