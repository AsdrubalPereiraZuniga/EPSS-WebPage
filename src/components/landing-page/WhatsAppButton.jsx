'use client';

import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const WhatsAppButton = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/50687875861', '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 left-6 w-16 h-16 bg-green-500 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-500 hover:bg-green-600"
      style={{ zIndex: 1000 }}
    >
      <WhatsAppIcon style={{ fontSize: '2.5em' }} />
    </button>
  );
};

export default WhatsAppButton;
