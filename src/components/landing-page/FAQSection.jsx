import React from 'react';
import FAQCard from './FAQCard';

const FAQSection = () => {
  const faqs = [
    {
      question: "¿Horario de atención?",
      answer: "De lunes a Viernes de 9:00 am a 6:00 pm\nSábado de 9:00 am a 5:00 pm"
    },
    {
      question: "¿Trabajan con cita previa?",
      answer: "Sí, para brindar un mejor servicio trabajamos mediante citas programadas. Puede agendar su cita a través de nuestro WhatsApp o llamada telefónica."
    },
    {
      question: "¿Dónde estamos ubicados?",
      answer: "Nos encontramos en San Vito, Coto Brus. Puede encontrar nuestra ubicación exacta en la sección de contacto."
    },
    {
      question: "¿Socios comerciales o Marcas?",
      answer: "Trabajamos con las mejores marcas del mercado para garantizar la calidad de nuestros servicios y productos."
    },
    {
      question: "¿Que días dan el servicio de grooming?",
      answer: "Los días martes y jueves con cita previa para gatos o perros que necesitan el servicio de corte de pelo o perros grandes. Para baños de perros pequeños o medianos de pelo corto(menos de 20kg) de lunes a sábado."
    },
    {
      question: "¿Qué incluye el servicio de grooming?",
      answer: "Nuestro servicio incluye baño, secado, corte de pelo según la raza, corte de uñas, limpieza de oídos y glándulas anales si es necesario."
    },
    {
      question: "¿Venden productos para mascotas?",
      answer: "Sí, contamos con una amplia variedad de productos de calidad para el cuidado y bienestar de su mascota."
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <FAQCard
            key={index}
            question={faq.question}
            answer={faq.answer}
          />
        ))}
      </div>
    </div>
  );
};

export default FAQSection;