import Link from 'next/link';
import Image from 'next/image';
import CallIcon from '@mui/icons-material/Call';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import PlaceIcon from '@mui/icons-material/Place';
import { FacebookLogo } from '../../../public/images';
import { InstagramLogo } from '../../../public/images';
import { TikTokLogo } from '../../../public/images';
import { WhiteLogo } from '../../../public/images';
import { ShopOut } from '../../../public/images';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Redes sociales centradas en la parte superior */}
      <div className="container mx-auto flex justify-center space-x-4 py-4 px-4 lg:px-10">
        <Link 
          href="https://www.facebook.com/share/1ABcypSGzz/" 
          className="text-white hover:text-pink-500 transition"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image 
            src="/images/footer/facebook.png" 
            alt={FacebookLogo}
            width={40} 
            height={40} 
          />
        </Link>
        <Link 
          href="https://www.instagram.com/everspetandshop?igsh=Zm9jcWQydWtmeW12" 
          className="text-white hover:text-pink-500 transition"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image 
            src={InstagramLogo}
            alt="Instagram"
            width={40} 
            height={40} 
          />
        </Link>
        <Link 
          href="https://www.tiktok.com/@everspetshop?is_from_webapp=1&sender_device=pc" 
          className="text-white hover:text-pink-500 transition"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image 
            src={TikTokLogo}
            alt="Tiktok"
            width={40} 
            height={40} 
          />
        </Link>
      </div>

      {/* Sección principal del footer */}
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0 py-10 px-4 lg:px-10"> {/* Espaciado agregado */}
        
        {/* Sección de la izquierda con el logo */}
        <div className="flex-shrink-0 mb-4 md:mb-0 md:order-1 md:mr-8">
          <Image 
            src={WhiteLogo}
            alt="Logo"
            width={150} 
            height={48} 
            objectFit="contain" 
            className="h-full w-auto" 
          />
        </div>

        {/* Sección de la derecha con contacto */}
        <div className="flex flex-col items-start space-y-4 md:order-2">
          <div className="flex items-start">
            <CallIcon 
              style={{ fontSize: "2em", color: "white" }} 
              className="h-6 w-6 mr-2 flex-shrink-0 mt-1" 
            />
            <div className="flex flex-col">
              <span className="font-medium">TELÉFONO:</span>
              <span>+506 8787-5861</span>
            </div>
          </div>
          <div className="flex items-start">
            <WhatsAppIcon 
              style={{ fontSize: "2em", color: "white" }} 
              className="h-6 w-6 mr-2 flex-shrink-0 mt-1" 
            />
            <div className="flex flex-col">
              <span className="font-medium">WHATSAPP:</span>
              <span>+506 8787-5861</span>
            </div>
          </div>
          <div className="flex items-start">
            <MailOutlineIcon 
              style={{ fontSize: "2em", color: "white" }} 
              className="h-6 w-6 mr-2 flex-shrink-0 mt-1" 
            />
            <div className="flex flex-col">
              <span className="font-medium">CORREO:</span>
              <span>everspetshop@gmail.com</span>
            </div>
          </div>
        </div>
        
        {/* Sección de la derecha con ubicación */}
        <div className="flex flex-col items-start space-y-4 text-left md:order-3 md:mr-8">
          <div className="flex items-start max-w-md">
            <PlaceIcon 
              style={{ fontSize: "2em", color: "white" }} 
              className="h-6 w-6 mr-2 flex-shrink-0 mt-1" 
            />
            <p className="text-wrap">
              Planta baja del restaurante Casa del camarón, 50 metros este de la entrada principal de San Joaquín, San Vito, Coto Brus, Puntarenas.
            </p>
          </div>
        </div>

        {/* Foto a la derecha */}
        <div className="flex justify-center md:order-4 md:ml-8">
          <Image 
            src={ShopOut} 
            alt="shop-out" 
            width={150} 
            height={48} 
            objectFit="contain" 
            className="h-full w-auto rounded-lg" 
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
