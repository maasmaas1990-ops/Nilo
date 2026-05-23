import { useState, useEffect } from 'react';

interface FloatingWhatsAppProps {
  lang: 'ar' | 'en';
}

export default function FloatingWhatsApp({ lang }: FloatingWhatsAppProps) {
  const [isShaking, setIsShaking] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // Trigger shake and audio bounce animation every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 1500); // Wait for the shake to finish
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const handleClick = () => {
    const msg = lang === 'ar' 
      ? "مرحباً، أرغب بالاستفسار عن منصة NILO DASH" 
      : "Hello, I am inquiring about NILO DASH platform characteristics";
    const url = `https://wa.me/9647839094156?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const tooltipText = lang === 'ar' ? 'تواصل معنا عبر الواتساب' : 'Contact us on WhatsApp';

  return (
    <div 
      className="fixed bottom-6 right-6 z-50 flex items-center"
      id="whatsapp-floating-container"
    >
      {/* Dynamic Tooltip */}
      <div 
        className={`absolute right-16 bg-zinc-900 border border-zinc-800 text-xs px-3 py-1.5 rounded-lg text-white font-medium whitespace-nowrap shadow-xl transition-all duration-300 ${
          showTooltip ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-2 scale-90 pointer-events-none'
        }`}
        style={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}
      >
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          <span>{tooltipText}</span>
        </div>
      </div>

      {/* Pulsing Backplane Glow */}
      <button
        onClick={handleClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className={`w-[60px] h-[60px] bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 hover:shadow-[0_0_25px_#25D366] hover:scale-110 cursor-pointer animate-ws-pulse ${
          isShaking ? 'animate-ws-shake' : ''
        }`}
        aria-label="WhatsApp Contact"
        id="whatsapp-floating-button"
      >
        <svg 
          className="w-8 h-8 fill-current text-white" 
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.453L0 24zm6.59-4.846c1.6.95 3.1 1.45 4.7 1.453 5.536 0 10.038-4.502 10.04-10.041.002-2.68-1.04-5.2-2.93-7.091-1.892-1.892-4.41-2.93-7.098-2.932-5.541 0-10.045 4.503-10.047 10.042-.001 1.8.48 3.56 1.4 5.114l-.99 3.63 3.73-.976zm11.332-6.52c-.287-.144-1.702-.84-1.966-.935-.264-.096-.456-.144-.648.144-.192.288-.744.935-.912 1.127-.168.193-.336.216-.624.072-.288-.144-1.216-.448-2.316-1.43-1.155-1.03-1.637-1.39-1.925-1.534-.288-.144-.336-.072-.384.024-.096.192-.192.48-.288.624-.096.144-.192.072-.48-.072-.288-.144-1.137-.419-2.064-1.245-.72-.642-1.206-1.436-1.347-1.677-.142-.24-.015-.371.106-.491.11-.11.24-.288.36-.432.12-.144.16-.24.24-.4.08-.16.04-.304-.02-.448-.06-.144-.54-1.3-.74-1.782-.195-.472-.395-.407-.54-.415-.14-.007-.303-.008-.466-.008-.162 0-.427.06-.65.304-.224.244-.854.834-.854 2.032s.87 2.355.992 2.516c.122.16 1.71 2.613 4.14 3.66.577.247 1.028.396 1.38.508.58.185 1.107.16 1.52.1.463-.07 1.417-.58 1.62-1.14.2-.56.2-.1.14-.2-.06-.1-.24-.144-.528-.288z" />
        </svg>
      </button>
    </div>
  );
}
