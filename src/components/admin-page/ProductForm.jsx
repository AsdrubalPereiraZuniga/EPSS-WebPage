import { useState } from "react";
import { petCategoryService, productTypeService, productService } from "app/_services";
import Image from "next/image";

const ProductForm = ({ product, onCancel, onSave }) => {
  const [formData, setFormData] = useState(
    product || {
      category: "",
      type: "",
      name: "",
      description: "",
      price: "",
      detail: "",
      status: "",
      image: null,
    }
  );

  const [imagePreview, setImagePreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
  
    if (name === "image") {
      const file = files[0];
      if (!file) return;
  
      if (!["image/png", "image/jpeg"].includes(file.type)) {
        alert("Solo se permiten imágenes PNG o JPG.");
        e.target.value = null;
        setFormData({ ...formData, image: null });
        setImagePreview(null);
        return;
      }
  
      setFormData({ ...formData, image: file });
      setImagePreview(URL.createObjectURL(file));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async () => {
    let idCategory, idProductType;
  
    if (product) {
      try {
        let imageUrl = null;
    
        if (formData.image && typeof formData.image !== "string") {
          if (product.image) {
            await fetch("/api/deleteImg", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ imageUrl: product.image }),
            });
          }
    
          const formImage = new FormData();
          formImage.append("image", formData.image);
    
          const res = await fetch("/api/upload", {
            method: "POST",
            body: formImage,
          });
    
          const uploadResult = await res.json();
    
          if (!res.ok) throw new Error(uploadResult.message);
          imageUrl = uploadResult.url;
        }
        
        if(formData.price > 0){

          const productObject = {
            PRO_ID: product.id,
            PRO_NAME: formData.name,
            PRO_DESCRIPTION: formData.description,
            PRO_PRICE: formData.price,
            PRO_DETAIL: formData.detail,
            PRO_STATE: formData.status,
          };
      
          if (product.category !== formData.category) {
            idCategory = await petCategoryService.getByName({ CAT_NAME: formData.category });
            productObject.PRO_ID_CATEGORY = idCategory.category?.CAT_ID;
          }
      
          if (product.type !== formData.type) {
            idProductType = await productTypeService.getByName({ PTY_NAME: formData.type });
            productObject.PRO_ID_TYPE = idProductType.product?.PTY_ID;
          }
      
          if (imageUrl) {
            productObject.PRO_IMAGE = imageUrl;
          }        
          
          const message = await productService.update(productObject);
          alert(message.message);
      
          onSave({
            ...formData,
            image: imageUrl || formData.image
          });
        }   
        else{
          alert('Edición de producto fallida: Verifica el precio del producto!')
        }         
      } catch (error) {
        alert(error.message);
      }
    } else {
      try {
        idCategory = await petCategoryService.getByName({ CAT_NAME: formData.category });
        idProductType = await productTypeService.getByName({ PTY_NAME: formData.type });
  
        let imageUrl = null;
  
        if (formData.image) {
          const formImage = new FormData();
          formImage.append("image", formData.image);
  
          const res = await fetch("/api/upload", {
            method: "POST",
            body: formImage,
          });
  
          const uploadResult = await res.json();
  
          if (!res.ok) throw new Error(uploadResult.message);
          imageUrl = uploadResult.url;
        }
  
        const productObject = {
          PRO_ID_CATEGORY: idCategory.category?.CAT_ID,
          PRO_ID_TYPE: idProductType.type?.PTY_ID,
          PRO_NAME: formData.name,
          PRO_DESCRIPTION: formData.description,
          PRO_PRICE: formData.price,
          PRO_DETAIL: formData.detail,
          PRO_IMAGE: imageUrl,
          PRO_STATE: formData.status,
        };
  
        const message = await productService.register(productObject);
        alert(message.message);
  
        onSave({
          ...formData,
          image: imageUrl
        });
  
      } catch (error) {
        alert(error.message);
      }
    }
  };
  

  return (
    <div className="bg-white shadow-lg border border-gray-300 rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-[#076986]">
        {product ? "Modificar Producto" : "Agregar Producto"}
      </h2>

      {/* Formulario */}
      <div className="grid grid-cols-2 gap-4">
        <input
          type="text"
          name="name"
          placeholder="Nombre"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded-md"
        />
        <input
          type="text"
          name="description"
          placeholder="Descripción (Arena para Gatos Super Clean)"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 rounded-md"
        />
        <input
          type="text"
          name="detail"
          placeholder="Detalle (Paquete 2kg)"
          value={formData.detail}
          onChange={handleChange}
          className="border p-2 rounded-md"
        />
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="border p-4 rounded-lg text-lg"
        >
          <option value="">Categoría *</option>
          <option value="Canino">Canino</option>
          <option value="Felino">Felino</option>
          <option value="Ave">Ave</option>
          <option value="Pez">Pez</option>
          <option value="Reptil">Reptil</option>
          <option value="Roedor">Roedor</option>
          <option value="Exotico">Exótico</option>
        </select>
        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="border p-4 rounded-lg text-lg"
        >
          <option value="">Tipo *</option>
          <option value="Alimentos">Alimentos</option>
          <option value="Accesorios">Accesorios</option>
          <option value="Salud">Salud</option>
          <option value="Vestimenta">Vestimenta</option>
          <option value="Habitat">Hábitat</option>
          <option value="Entrenamiento">Entrenamiento</option>
        </select>
        <input
          type="text"
          name="price"
          placeholder="Precio"
          value={formData.price}
          onChange={handleChange}
          className="border p-2 rounded-md"
        />
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border p-4 rounded-lg text-lg"
        >
          <option value="">Estado *</option>
          <option value="A">Activo</option>
          <option value="I">Inactivo</option>
        </select>
        <div className="flex flex-col">
          <input
            type="file"
            name="image"
            onChange={handleChange}
            className="border p-2 rounded-md"
          />
        </div>
      </div>

      {imagePreview && (
        <div className="flex justify-center mt-6">
          <div className="relative w-64 h-64 rounded-xl overflow-hidden border-4 border-gray-300 shadow-md">
            <Image
              src={imagePreview}
              alt="Vista previa"
              layout="fill"
              objectFit="cover"
              priority
            />
          </div>
        </div>
      )}

      {/* Botones */}
      <div className="flex justify-between mt-6">
        <button
          onClick={onCancel}
          className="border-2 border-[#dd5353] text-[#dd5353] px-4 py-2 rounded-md font-bold hover:bg-[#dd5353] hover:text-white transition-all duration-300"
        >
          Atrás
        </button>
        <button
          onClick={handleSubmit}
          className="border-2 border-green-500 text-green-500 px-4 py-2 rounded-md font-bold hover:bg-green-500 hover:text-white transition-all duration-300"
        >
          {product ? "Guardar Cambios" : "Agregar Producto"}
        </button>
      </div>
    </div>
  );
};

export default ProductForm;
