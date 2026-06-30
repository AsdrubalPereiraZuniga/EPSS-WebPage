import ServiceDetail from "../../../../components/landing-page/ServiceDetail";

function DyeApplicationService() {
    return (
        <div className="container mx-auto px-8 py-12">
          <h1 className="text-center text-5xl font-bold text-[#076986] mb-12">Aplicación de tinte</h1>
          <ServiceDetail
            serviceName="Aplicación de tinte"
            serviceIcon="/images/service-icons/DyeIcon.png"
            serviceImage="/images/services/grooming-service.jpg"
            description="¿Quieres darle un toque único a la apariencia de tu mascota? Nuestro servicio de aplicación de tinte seguro y no tóxico permite personalizar el look de tu peludo con colores vibrantes y divertidos, siempre cuidando su bienestar."
            additionalInfo={
              <div className="space-y-4">
                <p>
                  Nuestros tintes están especialmente formulados para ser seguros y no dañinos para la piel y el pelaje de las mascotas.
                </p>
              </div>
            }
          />
        </div>
      );
}
  
export default DyeApplicationService;