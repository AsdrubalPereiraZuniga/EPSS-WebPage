import ContactInfo from "../../../components/landing-page/ContactInfo";

function ContactPage() {
  return (
    <div className="container mx-auto px-8 py-12">
      <h1 className="text-center text-5xl font-bold text-[#076986] mb-12">Contacto</h1>
      <ContactInfo />
      <div className="mt-12 text-center">
        <p className="text-lg text-[#076986]">
          Estamos aquí para ayudarte con cualquier pregunta o consulta que tengas sobre nuestros servicios veterinarios y de estética canina.
          No dudes en ponerte en contacto con nosotros a través de los medios mencionados, ya sea por teléfono, WhatsApp o correo electrónico.
          También te invitamos a visitarnos en nuestra ubicación para conocer más sobre cómo podemos cuidar de tu mascota.
        </p>
      </div>
    </div>
  );
}

export default ContactPage;
