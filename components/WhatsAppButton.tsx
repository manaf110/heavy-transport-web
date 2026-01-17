
import React from 'react';

interface WhatsAppButtonProps {
  phoneNumber: string;
  message: string;
  label?: string;
  variant?: 'inline' | 'floating';
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ phoneNumber, message, label, variant = 'inline' }) => {
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  if (variant === 'floating') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-lg transform transition hover:scale-110 flex items-center justify-center md:hidden"
        aria-label="Contact on WhatsApp"
      >
        <i className="fab fa-whatsapp text-2xl"></i>
      </a>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center px-4 md:px-8 py-3 md:py-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold rounded-xl transition-all shadow-md hover:shadow-xl w-full text-sm md:text-base"
    >
      <i className="fab fa-whatsapp mr-3 rtl:mr-0 rtl:ml-3 text-lg md:text-xl"></i>
      {label}
    </a>
  );
};

export default WhatsAppButton;
