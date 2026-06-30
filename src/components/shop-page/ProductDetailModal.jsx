'use client';
import React from 'react';
import CloseIcon from '@mui/icons-material/Close';
import ImageLoader from './ImageLoader'; // Asegurate que la ruta sea correcta

const ProductDetailModal = ({ product, isOpen, onClose }) => {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
      <div className="relative w-full max-w-4xl mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-gray-500 hover:text-red-500 transition-colors"
        >
          <CloseIcon fontSize="large" />
        </button>

        {/* Modal Content */}
        <div className="grid md:grid-cols-2 gap-0">
          {/* Product Image */}
          <div className="relative aspect-square bg-gray-50 flex items-center justify-center p-8">
            <ImageLoader
              src={product.image}
              alt={product.name}
              className="object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Product Details */}
          <div className="p-8 space-y-4">
            <div className="border-b pb-4">
              <h2 className="text-4xl font-bold text-gray-900 mb-2">{product.name}</h2>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-semibold text-green-600">
                  ₡{Number(product.price).toLocaleString('es-CR', { minimumFractionDigits: 2 })}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  product.status === "A" ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {product.status === "A" ? 'Disponible' : 'No disponible'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-gray-700">
              <div>
                <p className="text-sm text-gray-500 mb-1">Unidad</p>
                <p className="font-medium">{product.unit}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Categoría</p>
                <p className="font-medium">{product.category}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Tipo</p>
                <p className="font-medium">{product.type}</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-2">Descripción</p>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
