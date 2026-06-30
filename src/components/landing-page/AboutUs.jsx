import React from 'react';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import VisibilityIcon from '@mui/icons-material/Visibility';
import OutboundIcon from '@mui/icons-material/Outbound';

const AboutUs = () => {
  return (
    <section className="py-12 bg-[#f4f7f6]">
      <div className="container mx-auto px-8">
        <h2 className="text-4xl font-bold text-[#076986] mb-6">¿Quiénes somos?</h2>
        <p className="text-lg text-gray-700 mb-10">
          Somos un equipo apasionado dedicados al cuidado y embellecimiento de mascotas, 
          capaz de ofrecer servicios de estética que van más allá de lo cosmético. 
          En Ever&apos;s Pet Shop & Salon entendemos que cada mascota es única, por eso combinamos técnicas modernas de 
          grooming con un trato personalizado y amoroso. Nuestros estilistas no solo se preocupan 
          por realzar la belleza de tu compañero peludo, sino también por su salud y bienestar integral. 
          Con años de experiencia en el sector, nos hemos convertido en referentes de la estética canina y 
          felina, destacando por nuestra atención al detalle, el uso de productos premium y un 
          ambiente seguro y acogedor donde las mascotas se sienten como en casa.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Misión Card */}
          <div className="relative p-6 bg-white shadow-lg text-center rounded-lg group">
            <div className="absolute top-4 right-4 text-[#076986] group-hover:text-pink-500 transition-colors duration-300">
              <CheckCircleIcon size={32} />
            </div>
            <h3 className="text-2xl font-bold text-[#076986] mb-4">Misión</h3>
            <p className="text-gray-700">
              Ofrecer la mejor calidad de atención y servicios en busca del bienestar de las mascotas.
            </p>
          </div>
          
          {/* Visión Card */}
          <div className="relative p-6 bg-white shadow-lg text-center rounded-lg group">
            <div className="absolute top-4 right-4 text-[#076986] group-hover:text-pink-500 transition-colors duration-300">
              <VisibilityIcon size={32} />
            </div>
            <h3 className="text-2xl font-bold text-[#076986] mb-4">Visión</h3>
            <p className="text-gray-700">
              Ser los líderes del servicios y productos para satisfacer con excelencia las necesidades de las mascotas.
            </p>
          </div>
          
          {/* Valores Card */}
          <div className="relative p-6 bg-white shadow-lg text-center rounded-lg group">
            <div className="absolute top-4 right-4 text-[#076986] group-hover:text-pink-500 transition-colors duration-300">
              <OutboundIcon size={32} />
            </div>
            <h3 className="text-2xl font-bold text-[#076986] mb-4">Valores</h3>
            <ul className="text-gray-700 list-disc list-inside">
              <li>Compromiso</li>
              <li>Confianza</li>
              <li>Gratitud</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;