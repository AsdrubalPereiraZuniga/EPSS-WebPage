'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { usePathname } from 'next/navigation';
import { WhiteLogo } from '../../../public/images';

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    // Evitar el scroll cuando el menú está abierto
    if (!isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  const links = [
    { href: '/', label: 'INICIO' },
    { href: '/services', label: 'SERVICIOS' },
    { href: '/contact', label: 'CONTACTO' },
    { href: '/questions', label: 'PREGUNTAS' },
    { href: '/team', label: 'EQUIPO' },
    { href: '/us', label: 'NOSOTROS' },
    { href: '/shop', label: 'TIENDA' },
  ];

  return (
    <header className="flex items-center justify-between p-4 bg-[#0193bd]">
      <div className="flex-shrink-0 h-16 w-auto"> 
        <Image 
          src={WhiteLogo}
          alt="Mascotas"
          width={150} 
          height={48} 
          objectFit="contain" 
          className="h-full w-auto" 
        />
      </div>

      {/* Menú para pantallas grandes */}
      <nav className="hidden md:flex space-x-8 items-center">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`font-bold transition-colors duration-300 ${isActive ? 'text-[#076986]' : 'text-white'} hover:text-[#076986]`}
            >
              {link.label}
            </Link>
          );
        })}
        <Link href="/sign-in">
          <AccountCircleIcon style={{ fontSize: "2em", color: "white", cursor: "pointer" }} />
        </Link>
      </nav>

      {/* Botón de menú hamburguesa para móviles */}
      <div className="md:hidden flex items-center">
        <button onClick={toggleMenu} className="text-white focus:outline-none">
          <MenuIcon style={{ fontSize: "2em", color: "white" }} className="w-8 h-8" />
        </button>
      </div>

      {/* Menú desplegable para móviles */}
      {isMenuOpen && (
        <div className="fixed top-0 left-0 w-64 h-screen bg-[#0193bd] z-50 p-4 overflow-y-auto">
          <div className="flex justify-between items-center">
            <Image 
              src={WhiteLogo}
              alt="Mascotas"
              width={100} 
              height={32} 
              objectFit="contain" 
              className="h-auto w-auto" 
            />
            <button onClick={toggleMenu} className="text-white focus:outline-none">
              <CloseIcon style={{ fontSize: "2em", color: "white" }} className="w-8 h-8" />
            </button>
          </div>
          <nav className="flex flex-col space-y-4 mt-8">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-white font-bold hover:text-[#076986] ${isActive ? 'text-[#076986]' : ''}`}
                  onClick={toggleMenu}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link href="/sign-in" className="text-white font-bold flex items-center">
              <AccountCircleIcon style={{ fontSize: "2em", color: "white", cursor: "pointer" }} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default NavBar;