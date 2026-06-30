import ServiceDetail from "../../../../components/landing-page/ServiceDetail";

function HomeService() {
    return (
        <div className="container mx-auto px-8 py-12">
          <h1 className="text-center text-5xl font-bold text-[#076986] mb-12">Servicio a domicilio</h1>
          <ServiceDetail
            serviceName="Servicio a domicilio"
            serviceIcon="/images/service-icons/HomeServiceIcon.png"
            serviceImage="/images/services/grooming-service.jpg"
            description="Para tu comodidad, llevamos nuestros servicios hasta la puerta de tu hogar. Ya sea grooming, entrega de productos o asesoría, nuestro equipo está listo para atender a tu mascota en el lugar que más te convenga."
            additionalInfo={
              <div className="space-y-4">
                <p>
                  Entendemos que el tiempo es valioso, por eso llevamos nuestros servicios directamente a tu hogar.
                </p>
              </div>
            }
          />
        </div>
      );
}
  
export default HomeService;