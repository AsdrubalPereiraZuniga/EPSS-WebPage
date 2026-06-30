import ServiceDetail from "../../../../components/landing-page/ServiceDetail";

function AquariumService() {
    return (
        <div className="container mx-auto px-8 py-12">
          <h1 className="text-center text-5xl font-bold text-[#076986] mb-12">Servicio de acuarios</h1>
          <ServiceDetail
            serviceName="Servicio de acuarios"
            serviceIcon="/images/service-icons/AquariumsIcon.png"
            serviceImage="/images/services/grooming-service.jpg"
            description="Ofrecemos servicios especializados para el cuidado de acuarios. Desde la instalación y mantenimiento hasta la asesoría en la selección de peces y plantas, nos aseguramos de que tu ecosistema acuático esté en perfectas condiciones."
            additionalInfo={
              <div className="space-y-4">
                <p>
                  Limpieza regular, control de calidad del agua y 
                  asesoramiento sobre la elección de especies compatibles. Nos encargamos 
                  de todo para que puedas disfrutar de tu acuario sin preocupaciones.
                </p>
              </div>
            }
          />
        </div>
      );
}
  
export default AquariumService;