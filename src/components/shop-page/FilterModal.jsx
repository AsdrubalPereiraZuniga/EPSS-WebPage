'use client';
import CloseIcon from '@mui/icons-material/Close';

const categories = ['Canino', 'Felino', 'Ave', 'Pez', 'Reptil', 'Roedor', 'Exótico'];
const productTypes = ['Alimentos', 'Accesorios', 'Salud', 'Vestimenta', 'Hábitat', 'Entrenamiento'];

const FilterModal = ({
  isOpen,
  onClose,
  selectedCategory,
  selectedType,
  onCategoryChange,
  onTypeChange,
  onApplyFilters,
  onClearFilters,
  tempSelectedCategory,
  tempSelectedType,
  setTempSelectedCategory,
  setTempSelectedType
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white w-full max-w-md rounded-lg shadow-lg relative p-6">
        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-colors"
        >
          <CloseIcon />
        </button>

        <h3 className="text-lg font-semibold mb-6 text-gray-800">Filtros</h3>

        {/* Categorías */}
        <div className="mb-6">
          <h4 className="font-medium text-sm uppercase text-gray-600 mb-2">Categorías</h4>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((category) => (
              <label key={category} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="category"
                  checked={tempSelectedCategory === category}
                  onChange={() => setTempSelectedCategory(category)}
                />
                <span className="text-sm text-gray-700">{category}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Tipos */}
        <div className="mb-6">
          <h4 className="font-medium text-sm uppercase text-gray-600 mb-2">Tipo de producto</h4>
          <div className="grid grid-cols-2 gap-3">
            {productTypes.map((type) => (
              <label key={type} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="type"
                  checked={tempSelectedType === type}
                  onChange={() => setTempSelectedType(type)}
                />
                <span className="text-sm text-gray-700">{type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Botones */}
        <div className="space-y-3">
          <button
            onClick={() => {
              onCategoryChange(tempSelectedCategory);
              onTypeChange(tempSelectedType);
              onApplyFilters();
              onClose();
            }}
            className="w-full bg-[#ff6680] text-white py-2 rounded-lg hover:bg-[#ff5370] transition"
          >
            Filtrar
          </button>
          <button
            onClick={() => {
              setTempSelectedCategory('');
              setTempSelectedType('');
              onClearFilters();
              onClose();
            }}
            className="w-full border-2 border-[#ff6680] text-[#ff6680] py-2 rounded-lg hover:bg-[#ff6680] hover:text-white transition"
          >
            Limpiar filtros
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
