import React, { useEffect, useState } from 'react';
import { getUsers } from '../services/api';

// Componente para mostrar la lista de usuarios
const Users = () => {
  // Variable para guardar la lista de usuarios
  const [users, setUsers] = useState([]);
  
  // Variable para saber si estamos cargando los datos
  const [loading, setLoading] = useState(true);

  // Función que se ejecuta cuando el componente aparece en la pantalla
  useEffect(() => {
    const loadUsers = async () => {
      try {
        // Traer los usuarios del servidor
        const data = await getUsers();
        
        // Guardar los usuarios en la variable
        setUsers(data);
      } catch (error) {
        // Si hay error, mostrarlo en la consola
        console.error('Error:', error);
      } finally {
        // Cambiar la variable de carga a false (ya terminamos)
        setLoading(false);
      }
    };
    
    // Ejecutar la función
    loadUsers();
  }, []); // Esto hace que solo se ejecute UNA VEZ al abrir la página

  // Si aún está cargando, mostrar mensaje
  if (loading) return <div className="text-center py-20">Cargando...</div>;

  return (
    // Lista de usuarios (uno debajo del otro)
    <div className="space-y-4">
      {/* Para cada usuario, crear una tarjeta */}
      {users.map(user => (
        // Tarjeta de un usuario
        <div key={user.id} className="bg-white rounded shadow p-4 border-l-4 border-blue-500 hover:shadow-md hover:scale-102 transition-all duration-200 cursor-pointer">
          
          {/* Nombre del usuario */}
          <h3 className="font-bold">{user.name}</h3>
          
          {/* Nombre de usuario (el @ es como en redes sociales) */}
          <p className="text-sm text-gray-600">@{user.username}</p>
          
          {/* Correo electrónico del usuario */}
          <p className="text-sm text-gray-600">{user.email}</p>
        </div>
      ))}
    </div>
  );
};

export default Users;
