'use client';
import { useState, useEffect } from 'react';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';

import FilterModal from './FilterModal';
import CartModal from './CartModal';
import { productService } from 'app/_services';

const categories = ['Canino', 'Felino', 'Ave', 'Pez', 'Reptil', 'Roedor', 'Exótico'];
const productTypes = ['Alimentos', 'Accesorios', 'Salud', 'Vestimenta', 'Hábitat', 'Entrenamiento'];

const CustomRadio = ({ label, checked, onChange }) => (
  <label className="flex items-center space-x-2 cursor-pointer group">
    <div className="relative">
      <input type="radio" checked={checked} onChange={onChange} className="sr-only peer" />
      <div className="w-4 h-4 border-2 border-white rounded-full transition-all duration-200 group-hover:border-opacity-70">
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
            w-2 h-2 bg-white rounded-full transition-all duration-200 
            ${checked ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} />
      </div>
    </div>
    <span className="text-sm text-white group-hover:text-opacity-70 transition-colors duration-200">
      {label}
    </span>
  </label>
);

const ShopHeader = ({ onFilterChange, cartItems, totalPrice, cart, setCart, onRemoveFromCart }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [tempSelectedCategory, setTempSelectedCategory] = useState('');
  const [tempSelectedType, setTempSelectedType] = useState('');

  const [isReserved, setIsReserved] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  useEffect(() => {
    const isDesktop = window.innerWidth >= 768;
    if (isDesktop) {
      onFilterChange({
        categories: selectedCategory ? [selectedCategory] : [],
        types: selectedType ? [selectedType] : [],
      });
    }
  }, [selectedCategory, selectedType, onFilterChange]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category === selectedCategory ? '' : category);
  };

  const handleTypeChange = (type) => {
    setSelectedType(type === selectedType ? '' : type);
  };

  const handleClearFilters = () => {
    setSelectedCategory('');
    setSelectedType('');
    setTempSelectedCategory('');
    setTempSelectedType('');
    onFilterChange({ categories: [], types: [] });
  };

  useEffect(() => {
    if (isFilterOpen) {
      setTempSelectedCategory(selectedCategory);
      setTempSelectedType(selectedType);
    }
  }, [isFilterOpen, selectedCategory, selectedType]);

  const groupedCart = cart.reduce((acc, item) => {
    if (!acc[item.id]) {
      acc[item.id] = { ...item, count: 0 };
    }
    acc[item.id].count += 1;
    return acc;
  }, {});

  const calculatedTotalPrice = Object.values(groupedCart).reduce(
    (total, item) => total + item.price * item.count,
    0
  );

  const calculatedCartItems = Object.values(groupedCart).reduce(
    (total, item) => total + item.count,
    0
  );

  const handleNameChange = (e) => setUserName(e.target.value);
  const handleEmailChange = (e) => setUserEmail(e.target.value);

  const verifyEmail = async () => {
    if (!userName) {
      alert('Debes ingresar tu nombre y apellidos');
      return;
    }

    if (!userEmail) {
      alert('Debes ingresar un correo electrónico');
      return;
    }

    if (!emailPattern.test(userEmail)) {
      alert('Por favor, ingrese un correo electrónico válido.');
      return;
    }

    try {
      const products = Object.values(groupedCart).map((item) => ({
        count: item.count,
        name: item.name,
        price: `₡ ${item.price.toLocaleString()}`,
      }));

      const shoppingBrevo = {
        clientName: userName,
        clientEmail: userEmail,
        products,
        total: `₡ ${calculatedTotalPrice.toLocaleString()}`,
      };

      await productService.shoppingCart(shoppingBrevo);

      alert(`Se ha enviado un correo electrónico a ${userEmail} con los datos del apartado.`);
      setIsCartOpen(false);
      setIsReserved(false);
      setUserName('');
      setUserEmail('');
      setCart([]);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="w-full bg-[#ff6680] md:rounded-lg sticky top-0 z-[5]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col p-4 space-y-4">
          {/* Mobile buttons */}
          <div className="flex justify-between items-center md:hidden">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center space-x-2 bg-white bg-opacity-10 rounded-lg px-4 py-2 text-white hover:bg-opacity-20 transition-all"
            >
              <FilterAltIcon className="w-5 h-5" />
              <span>Filtrar</span>
            </button>

            <div
              className="flex items-center space-x-2 bg-white bg-opacity-10 rounded-lg px-4 py-2 cursor-pointer hover:bg-opacity-20 transition-all"
              onClick={() => setIsCartOpen(true)}
            >
              <span className="text-white text-sm">{calculatedCartItems} Items</span>
              <AddShoppingCartIcon className="w-5 h-5 text-white" />
            </div>
          </div>

          {/* Desktop Filters */}
          <div className="hidden md:flex flex-col md:flex-row gap-6 text-white">
            <div className="flex-1">
              <h3 className="font-medium mb-3 text-sm uppercase tracking-wide">Categorías</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {categories.map((category) => (
                  <CustomRadio
                    key={category}
                    label={category}
                    checked={selectedCategory === category}
                    onChange={() => handleCategoryChange(category)}
                  />
                ))}
              </div>
            </div>

            <div className="flex-1">
              <h3 className="font-medium mb-3 text-sm uppercase tracking-wide">Tipo de Producto</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {productTypes.map((type) => (
                  <CustomRadio
                    key={type}
                    label={type}
                    checked={selectedType === type}
                    onChange={() => handleTypeChange(type)}
                  />
                ))}
              </div>
            </div>

            <div className="hidden md:flex flex-col items-start space-y-2">
              <div
                className="flex items-center space-x-2 bg-white bg-opacity-10 rounded-lg px-4 py-2 w-full transition hover:bg-opacity-20 cursor-pointer"
                onClick={() => setIsCartOpen(true)}
              >
                <span className="text-sm">
                  {calculatedCartItems} Artículo(s) - ₡{calculatedTotalPrice.toLocaleString()}
                </span>
                <AddShoppingCartIcon className="w-5 h-5" />
              </div>
              <button
                onClick={handleClearFilters}
                className="flex items-center justify-center space-x-2 bg-white bg-opacity-10 rounded-lg px-4 py-2 w-full text-white hover:bg-opacity-20 transition"
              >
                <FilterAltOffIcon className="w-5 h-5" />
                <span>Limpiar Filtros</span>
              </button>
            </div>
          </div>

          {/* Modales */}
          <FilterModal
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
            selectedCategory={selectedCategory}
            selectedType={selectedType}
            onCategoryChange={handleCategoryChange}
            onTypeChange={handleTypeChange}
            onApplyFilters={() =>
              onFilterChange({
                categories: tempSelectedCategory ? [tempSelectedCategory] : [],
                types: tempSelectedType ? [tempSelectedType] : [],
              })
            }
            onClearFilters={handleClearFilters}
            tempSelectedCategory={tempSelectedCategory}
            tempSelectedType={tempSelectedType}
            setTempSelectedCategory={setTempSelectedCategory}
            setTempSelectedType={setTempSelectedType}
          />

          <CartModal
            isOpen={isCartOpen}
            cart={cart}
            groupedCart={groupedCart}
            total={calculatedTotalPrice}
            isReserved={isReserved}
            setIsReserved={setIsReserved}
            onClose={() => setIsCartOpen(false)}
            onRemoveFromCart={onRemoveFromCart}
            userName={userName}
            userEmail={userEmail}
            onChangeName={handleNameChange}
            onChangeEmail={handleEmailChange}
            onVerifyEmail={verifyEmail}
          />
        </div>
      </div>
    </div>
  );
};

export default ShopHeader;
