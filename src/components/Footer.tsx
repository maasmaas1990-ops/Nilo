import { Phone, CheckCircle, ArrowRight, MessageSquareCode } from 'lucide-react';

interface FooterProps {
  lang: 'ar' | 'en';
  setActiveView: (view: 'landing' | 'pricing' | 'templates' | 'contact' | 'super-admin' | 'client-dashboard') => void;
}

export default function Footer({ lang, setActiveView }: FooterProps) {
  
  const handleSupportClick = () => {
    const msg = lang === 'ar' 
      ? "مرحباً منصة NILO DASH، أرغب بالاستفسار عن خدمات الدعم الفني والمبيعات المتوفرة"
      : "Hello NILO DASH, I would like to inquire about current support and sales features.";
    window.open(`https://wa.me/9647839094156?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleSubscribePlan = () => {
    setActiveView('pricing');
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <footer 
      className="bg-black border-t border-zinc-900 pt-16 pb-8 text-zinc-400 relative overflow-hidden" 
      id="platform-footer"
      style={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}
    >
      {/* Background ambient glowing lights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core required WhatsApp support container */}
        <div className="glass-panel border-indigo-500/20 rounded-2xl p-6 sm:p-10 mb-12 flex flex-col lg:flex-row justify-between items-center gap-8 shadow-[0_0_30px_rgba(79,70,229,0.06)]">
          <div className="text-right lg:text-right w-full lg:w-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-ping"></span>
              <span>
                {lang === 'ar' ? '📞 للاستفسار والدعم الفني المباشر' : '📞 For Technical Support & Inquiries'}
              </span>
            </h3>
            <p className="text-sm text-zinc-400 mb-4 font-medium max-w-xl">
              {lang === 'ar' 
                ? 'تواصل مباشرة مع مهندسي المبيعات والدعم الفني لإدارة موقعك، تفعيل نطاقاتك أو حجز السيرفر الخاص بك.' 
                : 'Connect directly with sales and system engineers to deploy your templates and map custom domains.'}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-semibold mb-2">
              <div className="flex items-center gap-2.5 bg-zinc-950/80 px-4 py-2.5 rounded-xl border border-zinc-900">
                <span className="text-[#25D366] text-lg">📱</span>
                <span className="text-zinc-500">{lang === 'ar' ? 'واتساب:' : 'WhatsApp:'}</span>
                <a 
                  href="https://wa.me/9647839094156" 
                  className="text-white hover:text-[#25D366] font-mono tracking-wider font-bold transition-all"
                  target="_blank"
                  rel="noreferrer"
                >
                  +964 783 909 4156
                </a>
              </div>
              
              <div className="flex items-center gap-2.5 bg-zinc-950/80 px-4 py-2.5 rounded-xl border border-zinc-900">
                <span className="text-indigo-400 text-lg">🕐</span>
                <span className="text-white">
                  {lang === 'ar' ? 'متاح: على مدار الساعة (24/7)' : 'Available: Around the clock 24/7'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <button
              onClick={handleSupportClick}
              className="px-6 py-3.5 bg-[#25D366] hover:bg-[#20ba59] hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
              id="footer-whatsapp-cta"
            >
              <MessageSquareCode className="w-5 h-5" />
              <span>{lang === 'ar' ? '💬 تواصل الآن عبر الواتساب' : '💬 Call Now on WhatsApp'}</span>
            </button>

            <button
              onClick={handleSubscribePlan}
              className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer text-sm shadow-xl shadow-indigo-600/25"
              id="footer-subscribe-cta"
            >
              <span>{lang === 'ar' ? '💎 اشترك الآن بالمنصة' : '💎 Subscribe To Plans'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Structural Grid links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          <div className="md:col-span-2">
            <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-1.5 font-mono">
              <span>🪐</span> NILO DASH
            </h4>
            <p className="text-sm text-zinc-500 mb-6 leading-relaxed max-w-sm">
              {lang === 'ar'
                ? 'المنصة العراقية الأولى والوحيدة لإطلاق المواقع المخصصة للكيانات الحيوية والمطاعم والشركات، مع عزل هيكلي مطلق لقواعد البيانات من لوحة مركزية واحدة.'
                : 'The first unified multi-tenant software system in Iraq to spawn high-performance, isolated client spaces for enterprises with full custom routing.'}
            </p>
            <div className="text-xs text-zinc-600">
              {lang === 'ar' 
                ? 'ترخيص رقم: IQ-SaaS-9642026' 
                : 'Licenced registration code: IQ-SaaS-9642026'}
            </div>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase text-white tracking-widest mb-4">
              {lang === 'ar' ? 'خدمات المنصة' : 'SaaS Capabilities'}
            </h5>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-indigo-500" />
                <span>{lang === 'ar' ? 'إطلاق قوالب المطاعم' : 'Restaurant Menus'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-indigo-500" />
                <span>{lang === 'ar' ? 'كافيهات برمز QR' : 'Cafe QR Systems'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-indigo-500" />
                <span>{lang === 'ar' ? 'بوابات دفع محلية وعالمية' : 'Local Payment Gates'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-indigo-500" />
                <span>{lang === 'ar' ? 'أتمتة إشعارات الواتساب' : 'WhatsApp Automation'}</span>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase text-white tracking-widest mb-4">
              {lang === 'ar' ? 'المستندات والمعلومات' : 'SaaS Knowledge'}
            </h5>
            <ul className="space-y-2.5 text-xs text-zinc-500">
              <li>
                <button onClick={() => setActiveView('landing')} className="hover:text-indigo-400 cursor-pointer">
                  {lang === 'ar' ? 'الصفحة الرئيسية' : 'Homepage'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('pricing')} className="hover:text-indigo-400 cursor-pointer">
                  {lang === 'ar' ? 'باقات الاشتراك والأسعار' : 'Pricing Plans'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('templates')} className="hover:text-indigo-400 cursor-pointer">
                  {lang === 'ar' ? 'القوالب التفاعلية' : 'Pre-built Templates'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('contact')} className="hover:text-[#25D366] font-semibold cursor-pointer">
                  {lang === 'ar' ? 'قسم الدعم الفني والاتصال' : 'Support Hub & Contact'}
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Strict legal bar */}
        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-600 font-mono">
          <div>
            &copy; 2026 NILO DASH Co. {lang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All simulation blueprints secured.'}
          </div>
          <div>
            {lang === 'ar' ? 'بُني بالحب والعزيمة الفائقة للأعمال الاحترافية في العراق' : 'Designed with pure architectural determination.'}
          </div>
        </div>

      </div>
    </footer>
  );
}
