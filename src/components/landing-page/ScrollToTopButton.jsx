'use client'
import { useEffect, useState, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import PanToolAltIcon from '@mui/icons-material/PanToolAlt';

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  //Detectar el tamaño de la pantalla para diferenciar entre dispositivos móviles y PC
  const handleScroll = useCallback(() => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const scrollPosition = window.innerHeight + window.pageYOffset;
  
    if (isMobile) {
      if (scrollTop > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    } else {
      if (scrollHeight - scrollPosition < 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    }
  }, [isMobile]);

  //Detectar si estamos en un dispositivo móvil o tablet
  const detectDevice = () => {
    if (window.innerWidth <= 768) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  };

  //Al cambiar de ruta, reseteamos el botón y el scroll
  useEffect(() => {
    setIsVisible(false); // Ocultar el botón cuando se cambia de página
    window.scrollTo({ top: 0, behavior: 'auto' }); // Resetea el scroll al cambiar de página
  }, [pathname]);

  //Ejecutar la detección del dispositivo al cargar y al redimensionar
  useEffect(() => {
    detectDevice();
    window.addEventListener('resize', detectDevice);
    window.addEventListener('scroll', handleScroll);
  
    return () => {
      window.removeEventListener('resize', detectDevice);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);
  

  //Función para realizar el desplazamiento suave hacia arriba
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 w-16 h-16 bg-pink-500 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } hover:bg-pink-600`}
      style={{ zIndex: 1000, transition: 'opacity 0.5s ease, transform 0.5s ease' }}
    >
      <PanToolAltIcon style={{ fontSize: '2.5em' }} />
    </button>
  );
};

export default ScrollToTopButton;
