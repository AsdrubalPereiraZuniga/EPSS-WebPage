import Link from 'next/link';
import Image from 'next/image';

const services = [
  { title: 'Tienda para mascotas', icon: '/images/service-icons/ShopIcon.png', href: '/services/pet-shop' },
  { title: 'Grooming completo', icon: '/images/service-icons/GroomingIcon.png', href: '/services/complete-grooming' },
  { title: 'Aplicación de tinte', icon: '/images/service-icons/DyeIcon.png', href: '/services/dye-application' },
  { title: 'Adopción de mascotas', icon: '/images/service-icons/AdoptIcon.png', href: '/services/pet-adoption' },
  { title: 'Servicio de acuarios', icon: '/images/service-icons/AquariumsIcon.png', href: '/services/aquarium-service' },
  { title: 'Servicio a domicilio', icon: '/images/service-icons/HomeServiceIcon.png', href: '/services/home-service' },
];

const ServicesGrid = () => {
  return (
    <section className="py-10 bg-[#f4f7f6]">
      <div className="container mx-auto px-8">
        <h2 className="text-5xl font-bold text-[#076986] mb-8 text-left">Nuestros Servicios</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Link
              key={index}
              href={service.href}
              className="block p-6 bg-white shadow-lg hover:bg-gray-200 transition duration-300 text-center"
            >
              <div className="flex flex-col items-center justify-center h-48">
                <Image
                  src={service.icon}
                  alt={service.title}
                  width={64}
                  height={64}
                  className="mb-4"
                />
                <p className="text-xl font-bold text-[#076986]">{service.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
