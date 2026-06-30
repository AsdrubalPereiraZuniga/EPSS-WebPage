'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { WhiteLogo } from '../../../public/images';
import { usePathname } from 'next/navigation';

import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import ProductionQuantityLimitsIcon from '@mui/icons-material/ProductionQuantityLimits';
import FileCopyIcon from '@mui/icons-material/FileCopy';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import LogoutIcon from '@mui/icons-material/Logout'; 

const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();

  const links = [
    { href: '/dashboard/users', label: 'Usuarios', icon: <PeopleAltIcon style={{ fontSize: '2.5rem' }} /> },
    { href: '/dashboard/products', label: 'Productos', icon: <ProductionQuantityLimitsIcon style={{ fontSize: '2.5rem' }} /> },
    { href: '/dashboard/history', label: 'Historial', icon: <FileCopyIcon style={{ fontSize: '2.5rem' }} /> },
    { href: '/dashboard/appointments', label: 'Citas', icon: <CalendarMonthIcon style={{ fontSize: '2.5rem' }} /> },
  ];

  const handleLogout = () => {
    router.push('/');
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="bg-[#0193bd] w-72 min-h-screen flex flex-col justify-between">
        {/* Parte superior con logo */}
        <div>
          <div className="p-4 flex justify-center">
            <Image 
              src={WhiteLogo}
              alt="Logo"
              width={180} 
              height={48} 
              objectFit="contain" 
              className="h-full w-auto"
            />
          </div>

          {/* Menú de navegación */}
          <nav className="mt-4">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className={`flex items-center px-6 py-4 text-white text-xl transition-colors duration-300 ${isActive ? 'bg-[#076986]' : ''} hover:bg-[#076986]`}
                >
                  <span className="mr-4">{link.icon}</span> 
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Botón de salir (logout) */}
        <div className="p-4">
          <button
            onClick={handleLogout}
            className="flex items-center px-6 py-4 text-white text-xl w-full transition-colors duration-300 hover:bg-[#076986]"
          >
            <span className="mr-4">
              <LogoutIcon style={{ fontSize: '2.5rem' }} />
            </span>
            Salir
          </button>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
