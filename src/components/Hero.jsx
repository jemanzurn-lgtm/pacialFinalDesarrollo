import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-[60vh] flex items-center justify-center text-center text-white bg-gradient-to-r from-blue-500 to-indigo-600">
      <div className="z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
          Bienvenido a Mi Tienda
        </h2>
        <p className="text-lg mb-6 drop-shadow-lg">Encuentra los mejores productos aquí</p>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full font-semibold shadow-lg">
          Ver Productos
        </button>
      </div>
    </section>
  );
};

export default Hero;
