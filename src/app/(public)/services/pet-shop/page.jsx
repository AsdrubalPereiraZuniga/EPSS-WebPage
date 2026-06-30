import ServiceDetail from "../../../../components/landing-page/ServiceDetail";

function PetShopService() {
    return (
        <div className="container mx-auto px-8 py-12">
          <h1 className="text-center text-5xl font-bold text-[#076986] mb-12">Tienda para mascotas</h1>
          <ServiceDetail
            serviceName="Tienda para mascotas"
            serviceIcon="/images/service-icons/ShopIcon.png"
            serviceImage="/images/service-images/ShopImg.jpg"
            description="Explora nuestra amplia selección de productos de alta calidad para tus mascotas. Desde alimentos nutritivos hasta juguetes divertidos y accesorios elegantes, tenemos todo lo que necesitas para mantener a tu compañero feliz y saludable."
            additionalInfo={
              <div className="space-y-4">
                <p>
                  En nuestra tienda, nos esforzamos por ofrecer solo los mejores productos, seleccionados 
                  cuidadosamente para garantizar la salud y felicidad de tu mascota.
                </p>
              </div>
            }
          />
        </div>
      );
}
  
export default PetShopService;