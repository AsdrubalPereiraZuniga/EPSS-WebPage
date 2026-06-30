'use client';
import Image from 'next/image';
import CloseIcon from '@mui/icons-material/Close';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';

const CartModal = ({
  isOpen,
  cart,
  groupedCart,
  total,
  isReserved,
  setIsReserved,
  onClose,
  onRemoveFromCart,
  userName,
  userEmail,
  onChangeName,
  onChangeEmail,
  onVerifyEmail
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white w-full max-w-md rounded-lg shadow-lg relative p-6 max-h-[90vh] overflow-y-auto">
        <button
          onClick={() => {
            setIsReserved(false);
            onClose();
          }}
          className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-colors"
        >
          <CloseIcon />
        </button>

        <h3 className="text-lg font-semibold mb-4 text-gray-800">Carrito de Compras</h3>

        {/* Contenido */}
        {Object.values(groupedCart).length > 0 ? (
          Object.values(groupedCart).map((item) => (
            <div 
              key={item.id} 
              className="flex items-center gap-4 mb-4 border-b pb-4 last:border-b-0"
            >
              {/* Product Image */}
              <div className="w-20 h-20 flex-shrink-0 relative">
                <Image
                  src={item.image || '/placeholder-product.png'}
                  alt={item.name}
                  fill
                  className="object-cover rounded-md"
                  sizes="(max-width: 768px) 80px, 80px"
                />
              </div>

              {/* Product Details */}
              <div className="flex-1">
                <p className="font-medium mb-1">{item.name}</p>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">
                    ₡{item.price.toLocaleString()} x {item.count}
                  </span>
                  <button
                    onClick={() => {
                      onRemoveFromCart(item.id);
                      setIsReserved(false);
                    }}
                    className="text-red-500 hover:text-red-700"
                  >
                    <DeleteForeverIcon />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-gray-400">
            <ShoppingCartIcon className="w-12 h-12 mb-3" />
            <p className="font-medium">Tu carrito está vacío</p>
            <p className="text-sm mt-1">¡Agrega algunos productos para comenzar!</p>
          </div>
        )}

        {/* Total y acciones */}
        {Object.values(groupedCart).length > 0 && !isReserved && (
          <div className="mt-4 pt-4 border-t">
            <div className="flex justify-between mb-4">
              <span className="font-medium">Total:</span>
              <span className="font-medium">₡{total.toLocaleString()}</span>
            </div>
            <button
              onClick={() => setIsReserved(true)}
              className="w-full bg-[#0193bd] text-white py-2 rounded-lg hover:bg-[#017a9d] transition"
            >
              Reservar
            </button>
          </div>
        )}

        {isReserved && (
          <div className="mt-4 pt-4 border-t space-y-4">
            <p className="text-gray-700 text-sm">
              Es necesario que digites los siguientes datos para finalizar el apartado.
            </p>
            <input
              type="text"
              value={userName}
              onChange={onChangeName}
              placeholder="Nombre y apellidos *"
              className="w-full border p-3 rounded-lg text-center"
            />
            <input
              type="email"
              value={userEmail}
              onChange={onChangeEmail}
              placeholder="Correo electrónico *"
              className="w-full border p-3 rounded-lg text-center"
            />
            <button
              onClick={onVerifyEmail}
              className="w-full bg-[#0193bd] text-white py-2 rounded-lg hover:bg-[#017a9d] transition"
            >
              Enviarme el correo
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;