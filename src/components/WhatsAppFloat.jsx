import React, { useState, useEffect } from 'react';
import { WHATSAPP_URL } from '../lib/site';

const WhatsAppFloat = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [heroInView, setHeroInView] = useState(false);

  useEffect(() => {
    // Show button after a small delay when component mounts
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // El Hero ya tiene sus botones de contacto: el flotante se oculta solo mientras esos botones están en pantalla.
  // (En mobile el hero mide casi dos pantallas: si se ocultara durante todo el hero, al entrar no habría ningún CTA visible.)
  useEffect(() => {
    const ctas = document.getElementById('hero-ctas');
    if (!ctas) return undefined;

    const update = () => {
      const rect = ctas.getBoundingClientRect();
      setHeroInView(rect.top < window.innerHeight && rect.bottom > 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const handleWhatsAppClick = () => {
    window.open(WHATSAPP_URL, '_blank', 'noopener,noreferrer');
  };

  const isShown = isVisible && !heroInView;

  return (
    <div className={`fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.5rem,env(safe-area-inset-right))] z-50 transition-all duration-500 ${
      isShown ? 'translate-y-0 opacity-100 whatsapp-bounce' : 'pointer-events-none invisible translate-y-16 opacity-0'
    }`}>
      {/* Tooltip */}
      <div className={`absolute bottom-full right-0 mb-3 transition-all duration-300 ${
        isHovered ? 'translate-y-0 opacity-100 visible' : 'translate-y-2 opacity-0 invisible'
      }`}>
        <div className="bg-white text-primary px-4 py-2 rounded-lg shadow-lg border border-primary/10 whitespace-nowrap relative">
          <span className="text-sm font-medium">¡Hablemos por WhatsApp!</span>
          {/* Arrow */}
          <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-white"></div>
        </div>
      </div>

      {/* Main Button */}
      <button
        onClick={handleWhatsAppClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative bg-[#25D366] hover:bg-[#1db954] text-white w-14 h-14 md:w-16 md:h-16 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#25D366]/50 whatsapp-float whatsapp-glow"
        aria-label="Contactar por WhatsApp"
      >
        {/* Background Pulse Animation */}
        <div className="absolute inset-0 rounded-full bg-[#25D366] whatsapp-pulse opacity-20"></div>
        
        {/* WhatsApp Icon */}
        <div className="relative z-10 flex items-center justify-center h-full">
          <svg 
            className="w-6 h-6 md:w-8 md:h-8 group-hover:scale-110 transition-transform duration-300" 
            fill="currentColor" 
            viewBox="0 0 24 24"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </div>

        {/* Glow Effect on Hover */}
        <div className="absolute inset-0 rounded-full bg-[#25D366] opacity-0 group-hover:opacity-30 blur-lg transition-opacity duration-300"></div>
      </button>
    </div>
  );
};

export default WhatsAppFloat;