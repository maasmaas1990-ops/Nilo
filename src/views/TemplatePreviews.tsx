import React, { useState, Dispatch, SetStateAction } from 'react';
import { Tenant, Product, Order } from '../types';
import { 
  Phone, Calendar, Star, HelpCircle, Sparkles, MessageSquare, 
  MapPin, Clock, BookOpen, Gift, Award, CheckCircle 
} from 'lucide-react';

interface TemplatePreviewsProps {
  lang: 'ar' | 'en';
  tenants: Tenant[];
  products: Product[];
  orders: Order[];
  setOrders: Dispatch<SetStateAction<Order[]>>;
}

export default function TemplatePreviews({
  lang,
  tenants,
  products,
  orders,
  setOrders
}: TemplatePreviewsProps) {
  
  // Choose which tenant is acting in sandbox
  const [selectedTenantId, setSelectedTenantId] = useState<string>('t-sultan');
  const currentTenant = tenants.find(t => t.id === selectedTenantId) || tenants[0];

  // Isolated products & reviews for selected tenant
  const tenantProducts = products.filter(p => p.tenantId === currentTenant.id);

  // Loyalty program state for Cafe
  const [loyaltyStamps, setLoyaltyStamps] = useState(4);
  
  // Booking submit inside the template preview!
  const [bookName, setBookName] = useState('');
  const [bookPhone, setBookPhone] = useState('');
  const [bookGuests, setBookGuests] = useState('2');
  const [bookSuccess, setBookSuccess] = useState(false);

  // Order submission
  const handleTemplateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookName || !bookPhone) return;

    const freshBooking: Order = {
      id: 'ord-' + Date.now(),
      tenantId: currentTenant.id,
      type: 'booking',
      customerName: bookName,
      customerPhone: bookPhone,
      details: `حجز زائر من القالب التفاعلي لعدد ${bookGuests} أشخاص.`,
      detailsEn: `Pre-built template visitor booked: ${bookGuests} seats.`,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'pending'
    };

    setOrders(prev => [freshBooking, ...prev]);
    setBookSuccess(true);
    setBookName('');
    setBookPhone('');
    
    setTimeout(() => {
      setBookSuccess(false);
    }, 4500);
  };

  // Trigger outbound WA button set to the active TENANT'S number
  const handleWaContact = (actionText: string) => {
    const msg = `مرحباً ${currentTenant.name}، ${actionText}`;
    window.open(`https://wa.me/9647839094156?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div 
      className="pt-4 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-right"
      id="template-sandbox"
      style={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}
    >
      
      {/* Sandbox Controller Top Bar */}
      <div className="glass-panel border-indigo-500/20 rounded-2xl p-5 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest block font-mono">
            {lang === 'ar' ? '🔍 محاكي القوالب التفاعلي عالي الدقة (Isolated Sandbox)' : '🔍 HYPERLIVE TEMPLATE ENGINE'}
          </span>
          <h1 className="text-lg font-black text-white mt-1">
            {lang === 'ar' ? 'استعراض القالب والربط التلقائي لكل مستأجر' : 'Dynamic Tenant Layout Previewer'}
          </h1>
          <p className="text-xs text-zinc-500 max-w-xl">
            {lang === 'ar'
              ? 'اختر أي كيان تجاري من القائمة لتشهد كيف تتبدل الألوان، البيانات، والمنتجات تلقائياً وبسرعة فائقة.'
              : 'Select any active partition below to explore standard branding color maps and catalog configurations.'}
          </p>
        </div>

        {/* Tenant Switching Toggle */}
        <div className="flex items-center gap-2.5">
          <span className="text-xs text-zinc-400 font-bold font-sans">{lang === 'ar' ? 'الكيان المصور:' : 'Select Tenant:'}</span>
          <select 
            value={selectedTenantId}
            onChange={(e) => setSelectedTenantId(e.target.value)}
            className="bg-zinc-950 border border-zinc-900 rounded-xl px-4 py-2 text-xs text-white uppercase font-bold focus:ring-0 focus:outline-none"
          >
            {tenants.map(t => (
              <option key={t.id} value={t.id}>
                {t.logo} {t.name} ({t.type.toUpperCase()})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* DYNAMIC SANDBOX LAYOUT CONTAINER */}
      <div 
        className="rounded-3xl border border-zinc-900 overflow-hidden relative min-h-[500px]"
        id="sandbox-isolated-instance"
        style={{ 
          backgroundColor: '#0a0a0a',
          borderColor: currentTenant.primaryColor + '30',
          boxShadow: `0 0 40px ${currentTenant.primaryColor}10`
        }}
      >
        
        {/* Isolated instance custom mini banner bar */}
        <div 
          className="px-6 py-2.5 text-xs text-white font-semibold flex justify-between items-center select-none"
          style={{ backgroundColor: `${currentTenant.primaryColor}15` }}
        >
          <div className="flex items-center gap-1.5 font-mono">
            <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: currentTenant.primaryColor }}></span>
            <span style={{ color: currentTenant.primaryColor }} className="font-bold uppercase tracking-wider">
              LIVE PREVIEW: {currentTenant.subdomain}.nilodash.com
            </span>
          </div>

          <span className="text-[10px] text-zinc-500 uppercase">
            {lang === 'ar' ? `قالب: ${currentTenant.type.toUpperCase()}` : `VARIANT: ${currentTenant.type.toUpperCase()}`}
          </span>
        </div>

        {/* Template variant rendering */}
        <div className="p-6 sm:p-12">
          
          {/* RENDER RESTAURANT TEMPLATE */}
          {currentTenant.type === 'restaurant' && (
            <div className="space-y-12 text-right">
              
              {/* Restaurant Header */}
              <div className="text-center space-y-3">
                <span className="text-sm text-amber-500 font-bold tracking-widest uppercase block">
                  ★ ★ ★ ★ ★ {lang === 'ar' ? 'مأكولات راقية فريدة' : 'Luxury Dining Experience'} ★ ★ ★ ★ ★
                </span>
                
                <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
                  {currentTenant.name}
                </h2>
                
                <p className="text-xs text-zinc-550 max-w-xl mx-auto leading-relaxed">
                  {currentTenant.seoDescription}
                </p>

                <div className="flex justify-center gap-3 text-xs text-zinc-500 font-mono">
                  <span>🗺️ {currentTenant.address}</span>
                  <span>|</span>
                  <span>🕐 {currentTenant.businessHours}</span>
                </div>
              </div>

              {/* Products Section */}
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white border-b border-zinc-900 pb-2.5 flex items-center gap-2">
                  <span className="w-2 h-5 rounded-md" style={{ backgroundColor: currentTenant.primaryColor }}></span>
                  <span>{lang === 'ar' ? 'قائمة الطعام الحالية (Interactive Catalog Menu)' : 'Our Menu Catalog'}</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {tenantProducts.map(prod => (
                    <div 
                      key={prod.id}
                      className="p-5 rounded-2xl bg-zinc-950/80 border border-zinc-900/60 hover:scale-[1.02] transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-start">
                          <span className="text-2xl">{prod.image}</span>
                          <span className="text-xs font-mono font-bold text-amber-500">${prod.price}</span>
                        </div>
                        <h4 className="text-sm font-bold text-white mt-3 mb-1.5">{lang === 'ar' ? prod.name : prod.nameEn}</h4>
                        <p className="text-[11px] text-zinc-500 leading-relaxed leading-normal">{prod.description}</p>
                      </div>

                      <div className="pt-4 mt-4 border-t border-zinc-900/40 flex justify-between items-center">
                        <span className="text-[10px] text-zinc-650">
                          {prod.isAvailable ? (lang === 'ar' ? '🟢 متوفر حالياً' : 'In stock') : '🔴 غير متاح'}
                        </span>
                        
                        <button
                          onClick={() => handleWaContact(`أود طلب طبق (${prod.name} - سعر: $${prod.price}) توصيل للعنوان.`)}
                          className="px-3 py-1.5 bg-transparent border text-white font-extrabold font-mono text-[10px] rounded-lg cursor-pointer transition-all hover:bg-white hover:text-black"
                          style={{ borderColor: currentTenant.primaryColor }}
                        >
                          {lang === 'ar' ? 'اطلب الآن 📱' : 'Order Now'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking Tab */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center pt-8 border-t border-zinc-900/40">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{lang === 'ar' ? 'حجز طاولة آمن وفوري' : 'Reserve a Table'}</h3>
                  <p className="text-xs text-zinc-500 leading-relaxed mb-6">
                    {lang === 'ar'
                      ? 'اختر عدد الحضور وضع رقم هاتفك، سيتم توجيه الحجز في لوحة تحكم مالك الكيان فوراً للتأكيد الآلي.'
                      : 'Send a reservation request. Real-time entries update the isolatd tenant databases.'}
                  </p>

                  <div className="flex gap-4 text-xs font-semibold text-zinc-400">
                    <div className="flex items-center gap-1.5 bg-zinc-950/80 border border-zinc-900 p-2.5 rounded-xl">
                      <Phone className="w-4 h-4 text-emerald-400" />
                      <span>{currentTenant.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl border-zinc-900/80">
                  {bookSuccess ? (
                    <div className="text-center py-6 space-y-2 animate-fade-in">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto mb-2 animate-bounce">
                        <CheckCircle className="w-5 h-5" />
                      </div>
                      
                      <h4 className="text-sm font-bold text-white">{lang === 'ar' ? 'تم تسجيل الحجز بنجاح!' : 'Booking Complete!'}</h4>
                      <p className="text-[11px] text-zinc-500">{lang === 'ar' ? 'لقد قمنا بدفع الحجز إلى لوحة تحكم المتجر. تفقد "لوحة المتجر" بالأعلى لرؤيته مباشرة!' : 'Check the Client Board above to witness isolation sync.'}</p>
                    </div>
                  ) : (
                    <form onSubmit={handleTemplateBooking} className="space-y-4">
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] text-zinc-500 block mb-1">{lang === 'ar' ? 'الاسم *' : 'Name *'}</label>
                          <input
                            type="text"
                            required
                            value={bookName}
                            onChange={(e) => setBookName(e.target.value)}
                            placeholder="أبو جاسم"
                            className="w-full bg-zinc-950 border border-zinc-900 rounded-xl px-3 py-2 text-xs text-white text-right"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-zinc-500 block mb-1">{lang === 'ar' ? 'رقم الهاتف *' : 'Phone *'}</label>
                          <input
                            type="tel"
                            required
                            value={bookPhone}
                            onChange={(e) => setBookPhone(e.target.value)}
                            placeholder="+964 770..."
                            className="w-full bg-zinc-950 border border-zinc-900 rounded-xl px-3 py-2 text-xs text-white text-left font-mono"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] text-zinc-500 block mb-1">{lang === 'ar' ? 'المدعوين' : 'Guests'}</label>
                          <select
                            value={bookGuests}
                            onChange={(e) => setBookGuests(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-900 rounded-xl px-3 py-2 text-xs text-white"
                          >
                            <option value="2">2 {lang === 'ar' ? 'أشخاص' : 'persons'}</option>
                            <option value="4">4 {lang === 'ar' ? 'أشخاص' : 'persons'}</option>
                            <option value="6">6 {lang === 'ar' ? 'أشخاص' : 'persons'}</option>
                            <option value="10">10+ VIP</option>
                          </select>
                        </div>
                        
                        <div className="flex items-end">
                          <button
                            type="submit"
                            className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl cursor-pointer"
                          >
                            {lang === 'ar' ? 'إرسال الطلب' : 'Book Table'}
                          </button>
                        </div>
                      </div>

                    </form>
                  )}
                </div>
              </div>

            </div>
          )}

          {/* RENDER SPECIALTY CAFE TEMPLATE */}
          {currentTenant.type === 'cafe' && (
            <div className="space-y-12 text-right">
              
              <div className="text-center space-y-3">
                <span className="text-sm text-indigo-400 font-bold block">☕ DIGITAL QR CODE CAFE</span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white">{currentTenant.name}</h2>
                <div className="text-xs text-zinc-500">🗺️ {currentTenant.address} | 🕐 {currentTenant.businessHours}</div>
              </div>

              {/* Loyalty Stamp Demonstration */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-zinc-950/80 border border-zinc-900 rounded-3xl p-6 sm:p-8">
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-1.5">
                    <Award className="w-5 h-5 text-indigo-400" />
                    <span>{lang === 'ar' ? 'بطاقة الولاء الرقمية للقهوة' : 'Loyalty Stamps Membership'}</span>
                  </h3>
                  <p className="text-xs text-zinc-500 leading-relaxed mb-4">
                    {lang === 'ar' 
                      ? 'اجمع 6 أختام من خلال شرب كواسينيا واحصل على الكوب السابع مجاناً! اضغط على الزر لمحاكاة كسب ختم جديد.' 
                      : 'Buy 5 specialty coffees, get the 6th cup free! Simulated stamping stamps below.'}
                  </p>

                  <button
                    onClick={() => {
                      if (loyaltyStamps >= 6) {
                        setLoyaltyStamps(1);
                        alert(lang === 'ar' ? '🎉 مبروك! لقد حصلت على كوبك المجاني!' : '🎉 Congratulations! Cup earned!');
                      } else {
                        setLoyaltyStamps(prev => prev + 1);
                      }
                    }}
                    className="px-4 py-2 bg-indigo-650 hover:bg-indigo-500 hover:shadow-indigo-600/20 text-white font-bold rounded-xl text-xs cursor-pointer"
                  >
                    {loyaltyStamps >= 6 ? (lang === 'ar' ? '🎁 استلم هديتك' : 'Claim Free Cup') : (lang === 'ar' ? '☕ اضغط لإضافة ختم جديد' : 'Earn coffee stamp')}
                  </button>
                </div>

                <div className="grid grid-cols-6 gap-3">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div 
                      key={i} 
                      className={`aspect-square rounded-xl border flex items-center justify-center text-lg transition-all ${
                        i <= loyaltyStamps 
                          ? 'bg-indigo-500/10 border-indigo-400 text-indigo-400 scale-102 ring-1 ring-indigo-500/30' 
                          : 'bg-zinc-950 border-zinc-90 w-full text-zinc-700'
                      }`}
                    >
                      {i <= loyaltyStamps ? '☕' : i}
                    </div>
                  ))}
                </div>
              </div>

              {/* Specialty menus */}
              <div className="space-y-6">
                <h3 className="text-base font-bold text-white border-b border-zinc-900 pb-2">{lang === 'ar' ? 'قائمة المشروبات الباردة والساخنة المتاحة' : 'Specialty Beverage Menu'}</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {tenantProducts.map(prod => (
                    <div key={prod.id} className="p-4 bg-zinc-950 border border-zinc-900 rounded-xl flex justify-between items-center text-right">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl">{prod.image}</span>
                        <div>
                          <span className="text-white font-semibold block text-xs">{lang === 'ar' ? prod.name : prod.nameEn}</span>
                          <span className="text-[10px] text-zinc-550 leading-relaxed">{prod.description}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-indigo-400">${prod.price}</span>
                        <button
                          onClick={() => handleWaContact(`أود طلب كوب (${prod.name} - سعر: $${prod.price}) سفري.`)}
                          className="p-1 px-2.5 bg-zinc-900 hover:bg-zinc-850 text-white text-[10px] font-bold rounded border border-zinc-800 cursor-pointer"
                        >
                          {lang === 'ar' ? 'طلب' : 'Order'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* RENDER CORPORATE TEMPLATE */}
          {currentTenant.type === 'company' && (
            <div className="space-y-12 text-right">
              
              <div className="border-r-4 border-indigo-500 pr-4 space-y-2">
                <span className="text-[10px] text-indigo-400 font-bold tracking-widest block uppercase font-mono">CORPORATE PROFILE REDUNDANCY MATRIX</span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white">{currentTenant.name}</h2>
                <p className="text-xs text-zinc-400 max-w-xl">{currentTenant.seoDescription}</p>
              </div>

              {/* Custom Services portfolio cards */}
              <div className="space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">{lang === 'ar' ? 'خدمات الشركة المتبعة للتحول الرقمي' : 'Services & Enterprise Capabilities'}</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {tenantProducts.map(prod => (
                    <div key={prod.id} className="glass-panel p-6 rounded-2xl border-zinc-900 text-right flex flex-col justify-between">
                      <div>
                        <span className="text-3xl">{prod.image}</span>
                        <h4 className="text-base font-bold text-white mt-4 mb-2">{lang === 'ar' ? prod.name : prod.nameEn}</h4>
                        <p className="text-xs text-zinc-500 leading-relaxed mb-6">{prod.description}</p>
                      </div>

                      <div className="flex justify-between items-center pt-4 border-t border-zinc-900/60 font-mono">
                        <div>
                          <span className="text-[9px] text-zinc-550 block">ESTIMATED INVESTMENT</span>
                          <span className="text-emerald-400 font-bold font-mono text-xs">Starting from ${prod.price}</span>
                        </div>

                        <button
                          onClick={() => handleWaContact(`أرغب في حجز خدمة واستشارة تقنية بخصوص (${prod.name}.)`)}
                          className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold rounded-lg cursor-pointer"
                        >
                          {lang === 'ar' ? 'احجز استشارة' : 'Book consult'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* RENDER INSTITUTION TEMPLATE */}
          {currentTenant.type === 'institution' && (
            <div className="space-y-12 text-right animate-fade-in">
              
              <div className="text-center space-y-2">
                <span className="text-xs text-emerald-400 font-bold block">🏛️ OFFICIAL INSTITUTION HUB</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">{currentTenant.name}</h2>
                <p className="text-xs text-zinc-500">{currentTenant.seoDescription}</p>
              </div>

              {/* Bulletin box */}
              <div className="space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">{lang === 'ar' ? 'النشرات الإخبارية والفعاليات الثقافية' : 'Bulletins & Event Tickets'}</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-zinc-950 rounded-2xl border border-zinc-900 p-5">
                    <span className="text-[10px] text-indigo-400 font-bold block uppercase font-mono">📢 ANNOUNCEMENT</span>
                    <h4 className="text-sm font-bold text-white mt-2 mb-1.5">{lang === 'ar' ? 'إطلاق مهرجان بابل للتراث الفلكوري' : 'Launch of Sumerian Folkore Fest'}</h4>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      {lang === 'ar' 
                        ? 'تعلن المؤسسة عن بدء تسجيل المندوبين والمؤسسات الثقافية للمشاركة الفعالة في القاعات الأثرية الكبرى التابعة لأور الحضارة.' 
                        : 'Registration of cultural delegates is now open. Apply for early certification tags.'}
                    </p>
                  </div>

                  {tenantProducts.map(prod => (
                    <div key={prod.id} className="bg-zinc-950 rounded-2xl border border-zinc-900 p-5 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] text-amber-500 font-mono font-bold">🎫 EVENT TICKET AVAILABLE</span>
                        <h4 className="text-sm font-bold text-white mt-2 mb-1.5">{lang === 'ar' ? prod.name : prod.nameEn}</h4>
                        <p className="text-xs text-zinc-500 leading-relaxed leading-normal">{prod.description}</p>
                      </div>

                      <div className="pt-4 flex justify-between items-center border-t border-zinc-900 mt-4">
                        <span className="text-xs text-zinc-300 font-bold font-mono">${prod.price} / ticket</span>
                        <button
                          onClick={() => handleWaContact(`أود شراء تذاكر حضور مخصصة للفعالية رقم: ${prod.name}`)}
                          className="px-3.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 rounded-lg text-[10px] font-bold cursor-pointer"
                        >
                          {lang === 'ar' ? 'احجز تذكرتك' : 'Claim ticket'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Global floating support helper for sandbox */}
        <div className="p-4 bg-zinc-950 border-t border-zinc-900/60 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-2 text-zinc-500 text-xs text-right">
            <span>ℹ️</span>
            <span>
              {lang === 'ar' 
                ? 'جميع قوالب المستأجرين مهيأة بزوايا دائرية، خط القاهرة الاحترافي وزر واتساب مرتبط برقم العميل المسجل تلقائياً.' 
                : 'All tenant templates spawn calibrated Cairo typography and direct WhatsApp triggers automatically.'}
            </span>
          </div>

          <button
            onClick={() => handleWaContact('الاستفسار بخصوص تصميم وهيكلة المواقع الإلكترونية')}
            className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500 text-white text-[10px] font-bold rounded-lg hover:bg-emerald-600 transition-all cursor-pointer"
          >
            <span>💬 WhatsApp Live Portal</span>
          </button>
        </div>

      </div>

    </div>
  );
}
