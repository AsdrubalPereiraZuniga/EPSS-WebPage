import CallIcon from '@mui/icons-material/Call';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import PlaceIcon from '@mui/icons-material/Place';

const ContactInfo = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Información de contacto */}
      <div className="bg-white p-8 shadow-lg text-center">
        <div className="flex flex-col items-center justify-center">
          <CallIcon style={{ fontSize: "4em", color: "#076986" }} className="mb-4" />
          <h2 className="text-2xl font-bold text-[#076986] mb-2">Teléfono</h2>
          <p className="text-gray-700">+506 87875861</p>
        </div>
      </div>

      <div className="bg-white p-8 shadow-lg text-center">
        <div className="flex flex-col items-center justify-center">
          <WhatsAppIcon style={{ fontSize: "4em", color: "#076986" }} className="mb-4" />
          <h2 className="text-2xl font-bold text-[#076986] mb-2">WhatsApp</h2>
          <p className="text-gray-700">+506 87875861</p>
        </div>
      </div>

      <div className="bg-white p-8 shadow-lg text-center">
        <div className="flex flex-col items-center justify-center">
          <MailOutlineIcon style={{ fontSize: "4em", color: "#076986" }} className="mb-4" />
          <h2 className="text-2xl font-bold text-[#076986] mb-2">Correo</h2>
          <p className="text-gray-700">everspetshop@gmail.com</p>
        </div>
      </div>

      <div className="bg-white p-8 shadow-lg text-center">
        <div className="flex flex-col items-center justify-center">
          <PlaceIcon style={{ fontSize: "4em", color: "#076986" }} className="mb-4" />
          <h2 className="text-2xl font-bold text-[#076986] mb-2">Ubicación</h2>
          <p className="text-gray-700">Planta baja del restaurante Casa del camarón, 
            50 metros este de la entrada principal de San Joaquín, San Vito, Coto Brus, Puntarenas.</p>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
