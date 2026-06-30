import ProductCard from './ProductCard';
import PaginationComponent from 'components/admin-page/PaginationComponent';

const ProductList = ({ products, currentPage, onPageChange, onAddToCart, onShowDetail }) => {
  const itemsPerPage = 12;
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const displayedProducts = products.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {displayedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onShowDetail={onShowDetail}
          />
        ))}
      </div>
      <div className="mt-8">
        <PaginationComponent
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={onPageChange}
        />
      </div>
    </div>
  );
};

export default ProductList;
