import Image from 'next/image';
import Link from 'next/link';
import AlarmAddIcon from '@mui/icons-material/AlarmAdd';
import RestoreIcon from '@mui/icons-material/Restore';
import { Pets } from '../../../public/images';

const HeroSection = () => {
  return (
    <section className="bg-[#f4f7f6] py-10">
      <div className="container mx-auto flex flex-col md:flex-row items-center px-4 lg:px-10">
        {/* Texto y botón */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-[#076986]">Cuidado y Belleza</h1>
          <p className="text-base md:text-lg mt-4 text-[#076986]">
          ¡Bienvenidos a tu tienda de confianza Ever&apos;s Pet Shop & Salon para el cuidado estético de 
          tu mascota! Nos dedicamos a realzar la belleza y mantener la salud de tu compañero 
          peludo con los más altos estándares de calidad y cariño. No esperes más para darle 
          a tu mascota el cuidado que merece - agenda tu cita ahora y descubre la diferencia 
          de un servicio profesional y dedicado.
          </p>
          <Link href="/schedule-appointment" legacyBehavior>
            <a className="mt-6 inline-flex items-center px-4 md:px-6 py-2 md:py-3 bg-pink-500 text-white font-bold rounded-full shadow-lg hover:bg-pink-600 transition duration-300">
              <AlarmAddIcon style={{ fontSize: "2em", color: "white" }} className="h-6 w-6 mr-2" />
              AGENDAR CITA
            </a>
          </Link>

          {/* Información adicional alineada horizontalmente debajo del botón */}
          <div className="mt-6 flex items-center justify-center md:justify-start space-x-4">
            <div className="flex items-center justify-center border-2 border-[#076986] text-[#076986] p-2 rounded-lg w-56 bg-transparent">
              <p className="font-bold text-sm">Horario: Lunes - Sábado</p>
            </div>

            {/* Icono en medio */}
            <RestoreIcon style={{ fontSize: "2em", color: "#076986" }} />

            <div className="flex items-center justify-center border-2 border-[#076986] text-[#076986] p-2 rounded-lg w-40 bg-transparent">
              <p className="font-bold text-sm">8am - 6pm</p>
            </div>
          </div>
        </div>

        {/* Imagen */}
        <div className="w-full md:w-1/2 flex justify-center mt-8 md:mt-0">
          <Image 
            src={Pets}
            alt="pets" 
            width={500} 
            height={300} 
            className="w-full h-auto md:max-w-none"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
