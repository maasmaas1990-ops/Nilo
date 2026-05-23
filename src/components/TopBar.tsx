import { Phone, Globe, Sparkles } from 'lucide-react';

interface TopBarProps {
  lang: 'ar' | 'en';
  setLang: (lang: 'ar' | 'en') => void;
}

export default function TopBar({ lang, setLang }: TopBarProps) {
  const toggleLanguage = () => {
    setLang(lang === 'ar' ? 'en' : 'ar');
  };

  return (
    <div 
      className="bg-zinc-950 border-b border-zinc-900 text-xs py-2 px-4 select-none relative z-40 transition-colors duration-300"
      id="top-notification-bar"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        {/* Support Hotline / Sales Info */}
        <div className="flex items-center gap-3 text-zinc-300 font-medium">
          <div className="flex items-center gap-1 text-[#25D366] active:scale-95 transition-transform">
            <Phone className="w-3.5 h-3.5" />
            <a 
              href="https://wa.me/9647839094156?text=السلام%20عليكم%20NILO%20DASH" 
              target="_blank" 
              rel="noreferrer"
              className="hover:underline hover:text-white font-mono tracking-wider"
              id="top-bar-whatsapp-link"
            >
              +964 783 909 4156
            </a>
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-zinc-800"></span>
          <span className="text-zinc-400">
            {lang === 'ar' ? '💬 المبيعات والدعم الفني: متاح على مدار الساعة' : '💬 Sales & Support: Available 24/7'}
          </span>
        </div>

        {/* Offers / Action / Language */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-1.5 text-indigo-400 font-semibold bg-indigo-950/40 px-2 py-0.5 rounded-full border border-indigo-900/40">
            <Sparkles className="w-3 h-3 text-amber-400 animate-spin" style={{ animationDuration: '4s' }} />
            <span>
              {lang === 'ar' ? 'وفّر 17٪ عند الاشتراك بالباقة السنوية' : 'Save 17% with the Annual Subscription'}
            </span>
          </div>

          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 text-zinc-400 hover:text-white cursor-pointer bg-zinc-900 px-2.5 py-1 rounded border border-zinc-800 hover:bg-zinc-850 transition-all font-medium text-[11px]"
            id="language-toggle-button"
          >
            <Globe className="w-3 h-3 text-indigo-400" />
            <span>{lang === 'ar' ? 'English (EN)' : 'العربية (AR)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
