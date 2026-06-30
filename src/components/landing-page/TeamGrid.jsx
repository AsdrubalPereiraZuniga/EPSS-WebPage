import Image from 'next/image';
import { Profile } from '../../../public/images';

const teamMembers = [
  {
    name: 'Juan Pérez',
    src: '/images/profile-pictures/profile.webp',
    image: {Profile},
    description: 'Especialista en grooming canino con más de 5 años de experiencia.',
  },
  {
    name: 'María López',
    src: '/images/profile-pictures/profile.webp',
    image: {Profile},
    description: 'Veterinaria con especialización en estética y cuidado de la piel.',
  },
  {
    name: 'Carlos García',
    src: '/images/profile-pictures/profile.webp',
    image: {Profile},
    description: 'Experto en cirugía veterinaria y manejo de emergencias.',
  },
  {
    name: 'Ana Rodríguez',
    src: '/images/profile-pictures/profile.webp',
    image: {Profile},
    description: 'Asistente veterinaria especializada en cuidados postoperatorios.',
  },
];

const TeamGrid = () => {
  return (
    <section className="py-10 bg-[#f4f7f6]">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12"> {/* Cambié a 2 columnas con gap más grande */}
          {teamMembers.map((member, index) => (
            <div key={index} className="p-10 bg-white shadow-lg hover:bg-gray-200 transition duration-300 text-center">
              <div className="flex flex-col items-center justify-center h-full">
                <Image
                  src={member.src}
                  alt={member.image}
                  width={150}
                  height={150}
                  className="rounded-full mb-6"
                />
                <h3 className="text-2xl font-bold text-[#076986] mb-4">{member.name}</h3>
                <p className="text-gray-700 text-lg">{member.description}</p>  {/* Texto más grande */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamGrid;
