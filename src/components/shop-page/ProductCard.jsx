import { useState } from 'react';
import ImageLoader from './ImageLoader';

const ProductCard = ({ product, onAddToCart, onShowDetail }) => {
  const [isUnavailable, setIsUnavailable] = useState(false);

  const handleAddClick = (e) => {
    e.stopPropagation();

    if (product.status === 'I') {
      setIsUnavailable(true);
      setTimeout(() => setIsUnavailable(false), 2000); // 2 segundos
      return;
    }

    onAddToCart(product);
  };

  return (
    <div
      className="border rounded-lg shadow-md p-4 flex flex-col items-center h-full hover:shadow-lg transition cursor-pointer"
      onClick={() => onShowDetail(product)}
    >
      <div className="w-full h-48 md:h-56 lg:h-64 relative flex items-center justify-center mb-4">
        {product.image ? (
          <ImageLoader
            src={product.image}
            alt={product.name}
            className="object-contain p-2"
          />
        ) : (
          <p className="text-gray-400">Sin imagen</p>
        )}
      </div>
      <p className="mt-2 font-bold text-xl md:text-2xl">₡{product.price.toLocaleString()}</p>
      <p className="text-gray-700 text-lg md:text-xl text-center">{product.name}</p>
      <p className="text-gray-500 text-sm md:text-base">{product.unit}</p>

      <button
        className={`mt-4 px-6 py-2 border-2 font-bold rounded-lg text-lg transition-all duration-300
          ${isUnavailable
            ? 'bg-red-500 border-red-500 text-white animate-pulse'
            : 'border-[#0193bd] text-[#0193bd] hover:bg-[#0193bd] hover:text-white'
          }
        `}
        onClick={handleAddClick}
      >
        {isUnavailable ? 'No disponible' : '+ Agregar'}
      </button>
    </div>
  );
};

export default ProductCard;
