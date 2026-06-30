import ServicesGrid from "../../../components/landing-page/ServicesGrid";

function ServicesPage() {
  return (
    <div className="container mx-auto px-8 py-12">
      {/* Título centrado */}
      <h1 className="text-center text-5xl font-bold text-[#076986] mb-12">Servicios</h1>

      {/* Grid de servicios */}
      <ServicesGrid />

      {/* Descripción general de los servicios */}
      <div className="mt-12 text-center">
        <p className="text-lg text-[#076986]">
          En nuestra tienda, nos especializamos en ofrecer los mejores servicios de estética canina. 
          Desde grooming completo, aplicación de tinte, hasta el cuidado y tratamiento especializado de la piel y el pelaje de tu mascota. 
          Nuestros profesionales están comprometidos con el bienestar y la belleza de su mascota, asegurando que cada visita sea una experiencia cómoda 
          y placentera tanto para ti como para tu mascota.
        </p>
      </div>
    </div>
  );
}

export default ServicesPage;
