import ServiceDetail from "../../../../components/landing-page/ServiceDetail";

function PetAdoptionService() {
    return (
        <div className="container mx-auto px-8 py-12">
          <h1 className="text-center text-5xl font-bold text-[#076986] mb-12">Adopción de mascotas</h1>
          <ServiceDetail
            serviceName="Adopción de mascotas"
            serviceIcon="/images/service-icons/AdoptIcon.png"
            serviceImage="/images/services/grooming-service.jpg"
            description="En nuestro local, fomentamos la adopción responsable. Ayudamos a mascotas necesitadas a encontrar un buen hogar. Ven a conocer a los adorables animale y roedores que esperan ser parte de tu familia."
            additionalInfo={
              <div className="space-y-4">
                <p>
                  Creemos que cada mascota si duda merece un hogar amoroso.
                </p>
              </div>
            }
          />
        </div>
      );
}
  
export default PetAdoptionService;