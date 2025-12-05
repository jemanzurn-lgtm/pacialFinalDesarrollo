import React, { useState } from 'react';
import { publish } from '../services/eventBus';
import { LOCAL_CATEGORIES } from '../data/categories';

// Formulario simple para registrar un producto
const AddProduct = () => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [image, setImage] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  // Manejar envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validación básica: campos obligatorios
    if (!title.trim()) {
      setMessage('El título es obligatorio');
      setMessageType('error');
      return;
    }
    if (!price.trim()) {
      setMessage('El precio es obligatorio');
      setMessageType('error');
      return;
    }
    if (!categoryId) {
      setMessage('Selecciona una categoría');
      setMessageType('error');
      return;
    }

    // Construir el producto
    const category = LOCAL_CATEGORIES.find(c => String(c.id) === String(categoryId));
    const newProduct = {
      id: Date.now(),
      title: title.trim(),
      price: Number(price),
      description: description.trim() || 'Sin descripción',
      categoryId: Number(categoryId),
      images: image.trim() ? [image.trim()] : [],
      category: category || null,
    };

    try {
      // Publicar evento en tiempo real
      publish('product.created', newProduct);

      // Guardar en localStorage para persistencia
      const key = 'localProducts';
      const cur = JSON.parse(window.localStorage.getItem(key) || '[]');
      cur.push(newProduct);
      window.localStorage.setItem(key, JSON.stringify(cur));

      // Mostrar éxito
      setMessage('Producto guardado con éxito');
      setMessageType('success');

      // Limpiar formulario
      setTitle('');
      setPrice('');
      setDescription('');
      setCategoryId('');
      setImage('');

      // Auto-cerrar mensaje
      setTimeout(() => {
        setMessage('');
        setMessageType('');
      }, 3000);
    } catch (err) {
      console.error('Error al guardar:', err);
      setMessage('Error al guardar el producto');
      setMessageType('error');
    }
  };

  return (
    <section className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Registrar producto</h2>

      {message && (
        <div className={`mb-4 rounded px-4 py-2 text-sm ${
          messageType === 'success' 
            ? 'bg-green-50 border border-green-300 text-green-800' 
            : 'bg-red-50 border border-red-300 text-red-800'
        }`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Título *</label>
          <input 
            type="text"
            value={title} 
            onChange={e => setTitle(e.target.value)} 
            className="mt-1 w-full border rounded px-3 py-2"
            placeholder="Ej: Camiseta negra"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Precio *</label>
          <input 
            type="text"
            value={price} 
            onChange={e => setPrice(e.target.value)} 
            className="mt-1 w-full border rounded px-3 py-2"
            placeholder="Ej: 19.99"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Descripción</label>
          <textarea 
            value={description} 
            onChange={e => setDescription(e.target.value)} 
            className="mt-1 w-full border rounded px-3 py-2" 
            rows={3}
            placeholder="Describe el producto..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Categoría *</label>
          <select 
            value={categoryId} 
            onChange={e => setCategoryId(e.target.value)} 
            className="mt-1 w-full border rounded px-3 py-2"
          >
            <option value="">-- Selecciona una categoría --</option>
            {LOCAL_CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">URL imagen</label>
          <input 
            type="text"
            value={image} 
            onChange={e => setImage(e.target.value)} 
            className="mt-1 w-full border rounded px-3 py-2"
            placeholder="Ej: https://example.com/image.jpg"
          />
        </div>

        <div>
          <button 
            type="submit" 
            className="px-4 py-2 rounded text-white bg-indigo-600 hover:bg-indigo-700"
          >
            Crear producto
          </button>
        </div>
      </form>
    </section>
  );
};

export default AddProduct;
