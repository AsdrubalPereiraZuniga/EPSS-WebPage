import Image from 'next/image';
import Link from 'next/link';
import EventNoteIcon from '@mui/icons-material/EventNote';
import EditCalendarIcon from '@mui/icons-material/EditCalendar';
import EventBusyIcon from '@mui/icons-material/EventBusy';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import { ShopIn } from '../../../public/images';

const AppointmentActions = () => {
  return (
    <section className="bg-[#0193bd] pt-10">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4 lg:px-10">
        
        {/* Imagen con animación */}
        <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
          <div className="transform transition-all duration-300 hover:scale-105 hover:rotate-2">
            <Image 
              src={ShopIn}
              alt="shop-in" 
              width={500} 
              height={300} 
              className="w-full h-auto md:max-w-none rounded-2xl"
            />
          </div>
        </div>

        {/* Sección de Bienvenida */}
        <div className="md:w-1/2 text-center md:text-left p-4">
          <h2 className="text-5xl font-bold text-white">Bienvenidos</h2>
          <p className="text-lg mt-4 text-white">
            Aquí encontrarás todo lo que tu mascota necesita para mantenerse feliz 
            y saludable. Contamos con una amplia selección de productos de primera calidad, 
            desde alimentos premium y snacks deliciosos hasta juguetes divertidos, accesorios de moda 
            y productos especializados para el cuidado e higiene. Nuestro equipo experto está siempre 
            dispuesto a asesorarte para encontrar exactamente lo que tu mascota necesita, garantizando 
            que cada producto que ofrecemos cumple con los más altos estándares de calidad y seguridad.
          </p>
        </div>
      </div>

      {/* Botones de acciones de cita - Sin bordes */}
      <div className="container mx-auto mt-16 px-4 lg:px-10">
        <div className="flex flex-col md:flex-row justify-center w-full">
          <Link href="/schedule-appointment" className="flex-1 flex flex-col items-center justify-center h-40 bg-[#0193bd] text-white font-bold transition duration-300 hover:bg-[#076986]">
            <EventNoteIcon style={{ fontSize: "2em", color: "white" }} className="h-12 w-12 mb-2" />
            <span>Hacer una Cita</span>
          </Link>

          <Link href="/modify-appointment" className="flex-1 flex flex-col items-center justify-center h-40 bg-[#0193bd] text-white font-bold transition duration-300 hover:bg-[#076986]">
            <EditCalendarIcon style={{ fontSize: "2em", color: "white" }} className="h-12 w-12 mb-2" />
            <span>Modificar Cita</span>
          </Link>

          <Link href="/cancel-appointment" className="flex-1 flex flex-col items-center justify-center h-40 bg-[#0193bd] text-white font-bold transition duration-300 hover:bg-[#076986]">
            <EventBusyIcon style={{ fontSize: "2em", color: "white" }} className="h-12 w-12 mb-2" />
            <span>Cancelar Cita</span>
          </Link>

          <Link href="/consult-appointment" className="flex-1 flex flex-col items-center justify-center h-40 bg-[#0193bd] text-white font-bold transition duration-300 hover:bg-[#076986]">
            <ManageSearchIcon style={{ fontSize: "2em", color: "white" }} className="h-12 w-12 mb-2" />
            <span>Consultar Detalles de Cita</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AppointmentActions;