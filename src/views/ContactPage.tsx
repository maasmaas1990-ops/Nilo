import React, { useState, FormEvent } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle, MessageSquare } from 'lucide-react';

interface ContactPageProps {
  lang: 'ar' | 'en';
}

export default function ContactPage({ lang }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    plan: 'pro',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    // Simulate sending message
    setIsSent(true);
    setTimeout(() => {
      // Clear form after delay
      setFormData({ name: '', phone: '', email: '', plan: 'pro', message: '' });
    }, 4000);
  };

  const handleWhatsAppAction = () => {
    const msg = lang === 'ar'
      ? `مرحباً منصة NILO DASH، أنا (${formData.name || 'عميل محتمل'}) وأرغب في الاستفسار عن باقات الاستضافة والدعم الفني.`
      : `Hello NILO DASH, my name is ${formData.name || 'Guest'} and I want to query about hosting plans.`;
    window.open(`https://wa.me/9647839094156?text=${encodeURIComponent(msg)}`, '_blank', 'noreferrer,noopener');
  };

  return (
    <div 
      className="pt-10 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      id="contact-page-root"
      style={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}
    >
      
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-[10px] uppercase font-bold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20 font-mono select-none">
          {lang === 'ar' ? 'الدعم الفني والاتصال المباشر 📞' : 'Direct Assistance & Call Center 📞'}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 mb-3">
          {lang === 'ar' ? 'نحن متاحون لخدمتك دائماً' : 'Get in Touch with Our Engineers'}
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 font-medium">
          {lang === 'ar'
            ? 'سواء كنت ترغب بالترقية، الاستفسار عن عزل البيانات، أو حجز سيرفر مخصص، اتصل بنا في أي وقت.'
            : 'Explore tenant blueprints, customize routing quotas, or consult with Iraqi cloud engineers.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Contact detail cards */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Main WhatsApp Card (Required parameters beautifully aligned) */}
          <div className="glass-panel border-[#25D366]/20 bg-emerald-950/5 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#25D366]/5 rounded-full blur-2xl"></div>
            
            <h3 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-ping"></span>
              <span>
                {lang === 'ar' ? 'الواتساب الرسمي للمبيعات والدعم' : 'Official WhatsApp Hotline'}
              </span>
            </h3>
            <p className="text-xs text-zinc-400 mb-6 font-medium">
              {lang === 'ar' ? 'المهندسون متاحون لاستلام المشتريات وتفاصيل الدومينات طوال اليوم على مدار الساعة.' : 'Our team responds to system requests 24 hours a day.'}
            </p>

            <div className="flex flex-col gap-3">
              <a 
                href="https://wa.me/9647839094156"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 transition-all text-right group"
              >
                <div>
                  <span className="text-[10px] text-zinc-500 block uppercase font-bold select-none">{lang === 'ar' ? 'رقم الهاتف المباشر' : 'CALL HOTLINE'}</span>
                  <span className="text-white group-hover:text-[#25D366] font-mono font-extrabold text-lg tracking-wider">+964 783 909 4156</span>
                </div>
                <div className="w-10 h-10 rounded-lg bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
                  <Phone className="w-5 h-5" />
                </div>
              </a>

              <button
                onClick={handleWhatsAppAction}
                className="w-full py-3.5 bg-[#25D366] hover:bg-[#1eba4e] text-white font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-950/40"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{lang === 'ar' ? 'تواصل معنا فوراُ عبر الواتساب' : 'Launch WhatsApp Chat'}</span>
              </button>
            </div>
          </div>

          {/* Location / Emails info */}
          <div className="glass-panel rounded-2xl p-6 space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              {lang === 'ar' ? 'مكاتب التمثيل الفني في العراق' : 'Technical Offices in Iraq'}
            </h4>

            <div className="flex gap-3 text-right">
              <MapPin className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-white font-bold block">{lang === 'ar' ? 'بغداد والوسط' : 'Baghdad Branch'}</span>
                <span className="text-xs text-zinc-500">{lang === 'ar' ? 'العراق، بغداد، كرادة، ساحة الحرية، مبنى طلاس تيك' : 'Karrada, Freedom Square, Atlas Tech Building.'}</span>
              </div>
            </div>

            <div className="flex gap-3 text-right">
              <MapPin className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-white font-bold block">{lang === 'ar' ? 'إقليم كوردستان' : 'Erbil Branch'}</span>
                <span className="text-xs text-zinc-500">{lang === 'ar' ? 'العراق، أربيل، شارع 100، مجمع السليماني التجاري' : '100 Road, As-Sulaymaniyah Plaza, Office 43.'}</span>
              </div>
            </div>

            <div className="flex gap-3 text-right border-t border-zinc-900/40 pt-4">
              <Mail className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-white font-bold block">{lang === 'ar' ? 'البريد الإلكتروني للأعمال' : 'Corporate Enquiries'}</span>
                <a href="mailto:info@nilodash.com" className="text-xs text-indigo-400 hover:underline">info@nilodash.com</a>
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic Support Contact Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel rounded-2xl p-6 sm:p-8" id="contact-form-card">
            
            {isSent ? (
              <div className="text-center py-12 space-y-4 animate-fade-in" id="contact-success-notification">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <CheckCircle className="w-8 h-8" />
                </div>
                
                <h3 className="text-xl font-bold text-white">
                  {lang === 'ar' ? 'تم تقديم رسالتك بنجاح!' : 'Inquiry Submitted Successfully!'}
                </h3>
                
                <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
                  {lang === 'ar'
                    ? 'نشكرك على تواصلك مع منصة NILO DASH. لقد قمنا كخطوة ذكية بإرسال تذكرة للمطور في السيرفر، وسيتصل بك أحد ممثلي الدعم عائليّاً عبر الواتساب أو الهاتف خلال دقائق.'
                    : 'Your inquiry has been stored globally. Our engineering desk will connect with you on WhatsApp shortly.'}
                </p>

                <div className="pt-6 font-mono text-xs text-zinc-500">
                  {lang === 'ar' ? 'تذكرة استلام رقم:' : 'Ticket Ref ID:'} <span className="text-indigo-400 font-bold">NILO-TKT-{Math.floor(Math.random() * 89999 + 10000)}</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-right">
                
                <h3 className="text-base font-bold text-white mb-2">
                  {lang === 'ar' ? 'إرسال تذكرة دعم مباشر' : 'File a New Cloud Inquiry'}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'الاسم بالكامل / اسم المؤسسة *' : 'Your Full Name / Entity *'}</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="أبو أحمد"
                      className="w-full bg-zinc-950 border border-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'رقم الهاتف المحمول (الواتساب) *' : 'Active WhatsApp Phone *'}</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+964 780 000 0000"
                      className="w-full bg-zinc-950 border border-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white text-left font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'البريد الإلكتروني للاستلام' : 'Mailing Address'}</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="owner@mycompany.com"
                      className="w-full bg-zinc-950 border border-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white text-left font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'الباقة المستهدفة بالنقاش' : 'Interested Hosting Tier'}</label>
                    <select
                      value={formData.plan}
                      onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-900 focus:border-indigo-500 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white"
                    >
                      <option value="basic">{lang === 'ar' ? 'الباقة الأساسية (Basic - 69$/شهر)' : 'Basic Plan ($69/mo)'}</option>
                      <option value="pro">{lang === 'ar' ? 'الباقة الاحترافية (Professional - 99$/شهر) ⭐' : 'Professional Plan ($99/mo) ⭐'}</option>
                      <option value="advanced">{lang === 'ar' ? 'الباقة المتقدمة (Advanced - 199$/شهر)' : 'Advanced Plan ($199/mo)'}</option>
                      <option value="yearly">{lang === 'ar' ? 'الباقة المتقدمة السنوية (1999$/سنة) 🔥' : 'Advanced Yearly ($1999/yr) 🔥'}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'ما هي استفساراتك أو تفاصيل موقعك المطلوبة؟' : 'Briefly describe your business website goals'}</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={lang === 'ar' ? 'منيو طعام تفاعلي وموقع مع عزل كامل لقاعدة بيانات طلبياتنا...' : 'Describe website components or menu categories...'}
                    className="w-full bg-zinc-950 border border-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer w-full"
                    id="submit-ticket-button"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'إرسال تذكرة الفوترة والدعم' : 'Submit Support Ticket'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppAction}
                    className="px-6 py-3 bg-transparent hover:bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer w-full"
                    id="contact-whatsapp-chat"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{lang === 'ar' ? 'تحدث معي الآن عبر الواتساب' : 'Open live chat link'}</span>
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
