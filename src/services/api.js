import axios from 'axios';

// Crear conexión con el servidor de la tienda
// Esta es la dirección donde está guardada toda la información
const api = axios.create({
  baseURL: 'https://api.escuelajs.co/api/v1',
});

// Función para traer productos del servidor
// limit = cuántos productos queremos (máximo)
// offset = desde qué posición empezar (para paginar)
export const getProducts = async (limit = 50, offset = 0) => {
  // Hacer pregunta al servidor: "Dame los productos"
  const response = await api.get(`/products?limit=${limit}&offset=${offset}`);
  
  // Retornar solo los datos (la respuesta sin información extra)
  return response.data;
};

// Función para traer las categorías del servidor
export const getCategories = async () => {
  // Hacer pregunta al servidor: "Dame las categorías"
  const response = await api.get('/categories');
  
  // Retornar solo los datos
  return response.data;
};

// Función para traer usuarios del servidor
// limit = cuántos usuarios queremos (máximo)
// offset = desde qué posición empezar (para paginar)
export const getUsers = async (limit = 30, offset = 0) => {
  // Hacer pregunta al servidor: "Dame los usuarios"
  const response = await api.get('/users');
  
  // Retornar solo los datos
  return response.data;
};

// Función para crear un producto nuevo en la API
// payload debe ser un objeto con { title, price, description, categoryId, images }
export const createProduct = async (payload) => {
  // La API de ejemplo acepta POST /products y devuelve el objeto creado
  const response = await api.post('/products', payload);
  return response.data;
};
