import ServiceDetail from "../../../../components/landing-page/ServiceDetail";

function CompleteGroomingService() {
  return (
    <div className="container mx-auto px-8 py-12">
      <h1 className="text-center text-5xl font-bold text-[#076986] mb-12">Grooming completo</h1>
      <ServiceDetail
        serviceName="Grooming completo"
        serviceIcon="/images/service-icons/GroomingIcon.png"
        serviceImage="/images/services/grooming-service.jpg"
        description="Nuestro servicio de grooming profesional ofrece un cuidado integral para tu mascota. Con técnicas expertas y productos de primera calidad, garantizamos un pelaje brillante, uñas recortadas y una experiencia relajante para tu amigo de cuatro patas."
        additionalInfo={
          <div className="space-y-4">
            <p>
              Nos adaptamos a las necesidades específicas de cada mascota, incluyendo tratamientos para pieles sensibles.
            </p>
          </div>
        }
      />
    </div>
  );
}

export default CompleteGroomingService;