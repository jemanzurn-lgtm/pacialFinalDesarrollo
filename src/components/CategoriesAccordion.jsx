import React, { useState, useEffect } from 'react';
import { getCategories, getProducts, getUsers } from '../services/api';

const CategoriesAccordion = () => {
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [expandedUsers, setExpandedUsers] = useState(false);
  const [categoryProducts, setCategoryProducts] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState({});

  // Cargar categorías y usuarios al montar
  useEffect(() => {
    const loadData = async () => {
      try {
        const [categoriesData, usersData] = await Promise.all([
          getCategories(),
          getUsers()
        ]);
        setCategories(categoriesData);
        setUsers(usersData);
      } catch (error) {
        console.error('Error al cargar datos:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Cargar productos de una categoría
  const loadCategoryProducts = async (categoryId) => {
    if (categoryProducts[categoryId]) {
      return; // Ya están cargados
    }

    setLoadingProducts(prev => ({ ...prev, [categoryId]: true }));
    try {
      const products = await getProducts(50, 0);
      const filtered = products.filter(p => p.category?.id === categoryId);
      setCategoryProducts(prev => ({ ...prev, [categoryId]: filtered }));
    } catch (error) {
      console.error('Error al cargar productos:', error);
      setCategoryProducts(prev => ({ ...prev, [categoryId]: [] }));
    } finally {
      setLoadingProducts(prev => ({ ...prev, [categoryId]: false }));
    }
  };

  const toggleCategory = (categoryId) => {
    if (expandedCategory === categoryId) {
      setExpandedCategory(null);
    } else {
      setExpandedCategory(categoryId);
      loadCategoryProducts(categoryId);
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-gray-500">Cargando datos...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Sección de Categorías */}
      <div className="mb-8">
        <div
          onClick={() => setExpandedCategory(expandedCategory ? null : 'categories')}
          className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-4 rounded-lg cursor-pointer flex items-center justify-between hover:shadow-lg transition-shadow"
        >
          <h2 className="text-2xl font-bold">📂 Categorías</h2>
          <span className={`text-2xl transition-transform ${expandedCategory ? 'rotate-180' : ''}`}>
            ▼
          </span>
        </div>

        {expandedCategory && (
          <div className="space-y-3 mt-4">
            {categories.map(category => (
              <div key={category.id}>
                {/* Header de Categoría */}
                <div
                  onClick={() => toggleCategory(category.id)}
                  className="bg-indigo-100 p-4 rounded-lg cursor-pointer hover:bg-indigo-200 transition flex items-center justify-between border-l-4 border-indigo-600"
                >
                  <span className="font-semibold text-indigo-900">{category.name}</span>
                  <span className={`transition-transform ${expandedCategory === category.id ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </div>

                {/* Productos de la Categoría */}
                {expandedCategory === category.id && (
                  <div className="bg-gray-50 p-4 rounded-lg mt-2">
                    {loadingProducts[category.id] ? (
                      <p className="text-gray-500 text-center py-4">Cargando productos...</p>
                    ) : categoryProducts[category.id]?.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {categoryProducts[category.id].map(product => (
                          <div
                            key={product.id}
                            className="bg-white p-4 rounded-lg shadow hover:shadow-md transition"
                          >
                            <img
                              src={product.images[0]}
                              alt={product.title}
                              className="h-40 w-full object-cover rounded-md mb-3"
                            />
                            <h4 className="font-semibold text-sm text-gray-800 mb-2">
                              {product.title.slice(0, 40)}...
                            </h4>
                            <p className="text-xs text-gray-600 mb-3">
                              {product.description.slice(0, 60)}...
                            </p>
                            <div className="flex items-center justify-between">
                              <span className="text-indigo-600 font-bold">${product.price}</span>
                              <button className="bg-indigo-600 text-white px-3 py-1 rounded text-xs hover:bg-indigo-700">
                                Comprar
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-center py-4">No hay productos en esta categoría</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sección de Usuarios */}
      <div className="mb-8">
        <div
          onClick={() => setExpandedUsers(!expandedUsers)}
          className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-4 rounded-lg cursor-pointer flex items-center justify-between hover:shadow-lg transition-shadow"
        >
          <h2 className="text-2xl font-bold">👥 Usuarios</h2>
          <span className={`text-2xl transition-transform ${expandedUsers ? 'rotate-180' : ''}`}>
            ▼
          </span>
        </div>

        {expandedUsers && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {users.map(user => (
              <div
                key={user.id}
                className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 border-l-4 border-green-600"
              >
                <div className="flex items-center mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-gray-800">{user.name}</h3>
                    <p className="text-xs text-gray-500">@{user.username}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-gray-700">
                  <p>📧 {user.email}</p>
                  <p>📱 {user.phone}</p>
                  <p>🏙️ {user.address?.city || 'Ciudad no especificada'}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoriesAccordion;
