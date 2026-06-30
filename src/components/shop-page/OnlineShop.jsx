'use client';
import { useState, useEffect, useCallback } from 'react';
import ShopHeader from './ShopHeader';
import ProductList from './ProductList';
import ProductDetailModal from './ProductDetailModal';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import { productService } from 'app/_services';

const OnlineShop = () => {
  const [filters, setFilters] = useState({ categories: [], types: [] });
  const [cart, setCart] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let data;

        if (filters.categories.length > 0 && filters.types.length > 0) {
          data = await productService.getByCategoryAndType({
            CAT_NAME: filters.categories[0],
            PTY_NAME: filters.types[0]
          });
        } else if (filters.categories.length > 0) {
          data = await productService.getByCategory({
            CAT_NAME: filters.categories[0]
          });
        } else if (filters.types.length > 0) {
          data = await productService.getByType({
            PTY_NAME: filters.types[0]
          });
        } else {
          data = await productService.getAll();
        }

        const mappedProducts = data.products.map(item => ({
          id: item.PRO_ID,
          name: item.PRO_NAME,
          price: item.PRO_PRICE,
          unit: item.PRO_DETAIL,
          category: item.TBL_PETCATEGORY?.CAT_NAME,
          type: item.TBL_PRODUCTTYPE?.PTY_NAME,
          status: item.PRO_STATE,
          image: item.PRO_IMAGE,
          description: item.PRO_DESCRIPTION
        }));

        setProducts(mappedProducts);
      } catch (error) {
        console.error("Error al cargar los productos:", error);
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [filters]);

  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  }, []);

  const handleAddToCart = (product) => {
    setCart(prevCart => [...prevCart, product]);
  };

  const handleRemoveFromCart = (productId) => {
    const indexToRemove = [...cart].reverse().findIndex(item => item.id === productId);
    if (indexToRemove !== -1) {
      setCart(prevCart => {
        const newCart = [...prevCart];
        newCart.splice(prevCart.length - 1 - indexToRemove, 1);
        return newCart;
      });
    }
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  const totalCartItems = cart.length;
  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 md:px-4 px-0">
        <div className="animate-pulse">
          <div className="h-32 bg-gray-200 rounded-lg mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-64 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-4 px-0">
      <div className="sticky top-0 z-10">
        <ShopHeader
          onFilterChange={handleFilterChange}
          cartItems={totalCartItems}
          totalPrice={totalPrice}
          cart={cart}
          setCart={setCart}
          onRemoveFromCart={handleRemoveFromCart}
        />
      </div>
      <main className="mt-6">
        {products.length > 0 ? (
          <ProductList
            products={products}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onAddToCart={handleAddToCart}
            onShowDetail={handleProductClick}
          />
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-gray-400">
            <SearchOffIcon className="w-16 h-16 mb-4" />
            <p className="text-lg font-medium">No se encontraron productos</p>
            <p className="text-sm mt-2">Intenta ajustar los filtros de búsqueda</p>
          </div>
        )}
      </main>

      {/* Modal de detalles del producto */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default OnlineShop;
