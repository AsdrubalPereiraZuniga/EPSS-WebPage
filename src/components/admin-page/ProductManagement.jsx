'use client';
import { useEffect, useState } from "react";
import TableComponent from './TableComponent';
import PaginationComponent from './PaginationComponent';
import ProductForm from './ProductForm'; 
import TableSkeletonLoader from "./TableSkeletonLoader";

import { productService } from 'app/_services';

const PRODUCTS_PER_PAGE = 5;

const ProductManagement = () => {
  const [products, setProducts] = useState([]);

  const [selectedProducts, setSelectedProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isAdding, setIsAdding] = useState(false); //Para gestionar el estado de agregar
  const [isEditing, setIsEditing] = useState(false); //Para gestionar el estado de modificar
  const [productToEdit, setProductToEdit] = useState(null); //Producto a editar
  const [isLoading, setIsLoading] = useState(true);    

  useEffect(() => {
    const fetchProducts = async () => {

      try {
        
        const dataProducts = await productService.getAll();                
        
        if(dataProducts.products.length === 0){
          alert('Catálogo de productos vacío!!');
        }
        else{

          const mappedProductsData = dataProducts.products.map((item)  => ({
            id: item.PRO_ID,
            category: item.TBL_PETCATEGORY?.CAT_NAME,
            type: item.TBL_PRODUCTTYPE?.PTY_NAME,
            name: item.PRO_NAME,
            description: item.PRO_DESCRIPTION,
            price: item.PRO_PRICE,
            detail: item.PRO_DETAIL,        
            status: item.PRO_STATE,
            image: item.PRO_IMAGE
          }));                   
          
          setProducts(mappedProductsData);
        }              
                             
      } catch (error) {
        alert("Error al cargar los productos: ", error.message);
      }  
      finally{
        setIsLoading(false);
      }  
    };

    fetchProducts();    

  }, []);

  if(isLoading){
    return (
      <div className="flex justify-center items-center w-full h-full">
        <TableSkeletonLoader/>
      </div>
    );
  }

  const toggleProductSelection = (productId) => {
    setSelectedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleDelete = async () => {
    if (selectedProducts.length === 1) {
      const productId = selectedProducts[0];
      const productToDelete = products.find((p) => p.id === productId);
  
      try {
        const message = await productService.delete({ PRO_ID: productId });
  
        if (productToDelete?.image) {
          await fetch('/api/deleteImg', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ imageUrl: productToDelete.image }),
          });
        }
  
        setProducts((prev) => prev.filter((product) => product.id !== productId));
        setSelectedProducts([]);
        alert(message.message);
      } catch (error) {
        alert("Error al eliminar producto: " + error.message);
      }
    } else {
      alert('Selecciona UN SOLO producto a eliminar.');
    }
  };  

  const handleAddProduct = () => {
    setIsAdding(true);
  };

  const handleEditProduct = async () => {
    if (selectedProducts.length === 1) {
      try {

        const product = products.find((p) => p.id === selectedProducts[0]);                      
        setProductToEdit(product);
        setIsEditing(true);
      } catch (error) {
        alert(error.message);
      }
      
    } else {
      alert("Selecciona UN SOLO producto para modificar.");
    }
  };

  const handleSaveProduct = (newProduct) => {
    if (isEditing) {
      setProducts((prev) =>
        prev.map((product) => (product.id === newProduct.id ? newProduct : product))
      );
    } else {
      setProducts((prev) => [...prev, { id: products.length + 1, ...newProduct }]);
    }
    setIsAdding(false);
    setIsEditing(false);
    setProductToEdit(null);
  };

  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
  const currentProducts = products.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const productColumns = ["ID", "Categoría", "Tipo", "Nombre", "Descripción", "Precio", "Detalles", "Estado", "Image"];

  return (
    // Contenedor principal centrado
    <div className="flex justify-center items-center w-full">
      <div className="w-full max-w-5xl px-4 mt-8">
        {isAdding || isEditing ? (
          <ProductForm
            product={productToEdit}
            onCancel={() => {
              setIsAdding(false);
              setIsEditing(false);
              setProductToEdit(null);
            }}
            onSave={handleSaveProduct}
          />
        ) : (
          <>
            {/* Título */}
            <div className="flex flex-col justify-between items-start mb-4">
              <h1 className="text-4xl font-bold text-[#076986]">Gestión de Productos</h1>
              <p className="text-lg text-[#076986] mt-2">
                Puede modificar o eliminar productos seleccionando los que desee
              </p>
            </div>

            {/* Contenedor de la tabla */}
            <div className="bg-white shadow-lg border border-gray-300 rounded-lg p-4">
              {/* Botones de acciones */}
              <div className="flex justify-end mb-4 space-x-4">
                <button
                  onClick={handleAddProduct}
                  className="border-2 border-green-500 text-green-500 px-4 py-2 rounded-md font-bold hover:bg-green-500 hover:text-white transition-all duration-300"
                >
                  Agregar
                </button>
                <button
                  onClick={handleEditProduct}
                  className="border-2 border-[#f7d33b] text-[#f7d33b] px-4 py-2 rounded-md font-bold hover:bg-[#f7d33b] hover:text-white transition-all duration-300"
                >
                  Modificar
                </button>
                <button
                  onClick={handleDelete}
                  className="border-2 border-[#dd5353] text-[#dd5353] px-4 py-2 rounded-md font-bold hover:bg-[#dd5353] hover:text-white transition-all duration-300"
                >
                  Eliminar
                </button>
              </div>

              {/* Tabla de productos */}
              <TableComponent
                columns={productColumns}
                data={currentProducts}
                selectedItems={selectedProducts}
                toggleSelection={toggleProductSelection}
              />

              {/* Sistema de paginación */}
              <PaginationComponent
                totalPages={totalPages}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProductManagement;