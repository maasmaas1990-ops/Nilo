import { useState } from 'react';
import { PLANS } from '../data/initialData';
import { Plan } from '../types';
import { CheckCircle2, Phone, AlertCircle, ShoppingCart, HelpCircle, HardDrive, Infinity, Bot, ArrowLeft } from 'lucide-react';

interface PricingPageProps {
  lang: 'ar' | 'en';
}

export default function PricingPage({ lang }: PricingPageProps) {
  const [selectedDetailPlan, setSelectedDetailPlan] = useState<string | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const handleSubscribe = (plan: Plan) => {
    let msg = '';
    if (plan.id === 'basic') {
      msg = `السلام عليكم، أرغب بالاشتراك في الباقة الأساسية (Basic - 69$/شهر) من منصة NILO DASH`;
    } else if (plan.id === 'pro') {
      msg = `السلام عليكم، أرغب بالاشتراك في الباقة الاحترافية (${lang === 'ar' ? 'الاحترافية الأكثر شعبية' : 'Pro - Most Popular'} - 99$/شهر) من منصة NILO DASH`;
    } else if (plan.id === 'advanced') {
      msg = `السلام عليكم، أرغب بالاشتراك في الباقة المتقدمة (Advanced - 199$/شهر) من منصة NILO DASH`;
    } else {
      msg = `السلام عليكم، أرغب بالاشتراك في الباقة المتقدمة السنوية (Advanced Yearly - 1999$/سنة) من منصة NILO DASH`;
    }

    window.open(`https://wa.me/9647839094156?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  // Extra details for the dynamic detail explorer (Page 13 requirement)
  const expandedDetails: Record<string, {
    quota: string;
    backups: string;
    apis: string;
    serverPower: string;
    recommendation: string;
  }> = {
    basic: {
      quota: '5 GB Solid State Storage - Core network node',
      backups: 'Weekly Backups',
      apis: 'Not available with Basic license',
      serverPower: 'Shared micro-instance vCPU',
      recommendation: 'مثالية للمطاعم الناشئة والكافيهات التي تحتاج منيو رقمي سريع لزبائن المحل.'
    },
    pro: {
      quota: '25 GB Solid State Storage - Priority content CDN',
      backups: 'Daily Localized Backups',
      apis: 'Stripe, Zain Cash and Zain pay APIs ready',
      serverPower: 'Dedicated burstable 1x vCPU instance',
      recommendation: 'الخيار الأفضل للشركات المتوسطة والمطاعم ذات التوصيل النشط، لإزالة اللوجو والحصول على دومين مخصص.'
    },
    advanced: {
      quota: '100 GB NVMe Storage - VIP redundancy server array',
      backups: 'Daily Automated Cross-region backups',
      apis: 'Complete HTTP REST APIs & custom outgoing webhooks',
      serverPower: 'Dedicated 2x vCPU server node & isolated memory',
      recommendation: 'مثالية للشركات البرمجية، المؤسسات والمنظمات الكبرى التي تحتاج لأدوات ذكاء اصطناعي وأولويات عالية.'
    },
    yearly: {
      quota: '100 GB NVMe Storage + Custom Expansion options',
      backups: 'Premium hourly snapshots + cold backups',
      apis: 'Complete API Access + customized webhook connectors',
      serverPower: 'Highest priority compute credits inside NILO Cloud cluster',
      recommendation: 'الاستثمار الأمثل لتوفير 17% سنويًا والحصول على مدير حساب واستشارات مخصصة لتنمية فريق العمل.'
    }
  };

  return (
    <div 
      className="pt-10 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      id="pricing-wrapper"
      style={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}
    >
      {/* Dynamic Detail Explorer overlay or detail screen */}
      {selectedDetailPlan ? (
        <div className="glass-panel border-indigo-500/20 rounded-2xl p-6 sm:p-10 shadow-2xl relative" id="plan-detail-explorer-view">
          
          <button 
            onClick={() => setSelectedDetailPlan(null)}
            className="mb-6 flex items-center gap-2 text-indigo-400 hover:text-white font-semibold text-xs cursor-pointer bg-zinc-900 px-3.5 py-1.5 rounded-lg border border-zinc-800"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'ar' ? 'العودة لجميع خطط الأسعار' : 'Back to pricing options'}</span>
          </button>

          {(() => {
            const plan = PLANS.find(p => p.id === selectedDetailPlan);
            if (!plan) return null;
            const extra = expandedDetails[plan.id];

            return (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="text-right">
                  <span className="text-[10px] uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded font-bold font-mono">
                    {lang === 'ar' ? 'تفاصيل الباقة الفنية بالكامل' : 'Extended Technical Specs'}
                  </span>
                  
                  <h2 className="text-3xl font-extrabold text-white mt-4 mb-2">
                    {lang === 'ar' ? plan.name : plan.nameEn}
                  </h2>
                  <p className="text-[#25D366] font-bold text-lg mb-6">
                    {plan.price} / {lang === 'ar' ? plan.period : plan.periodEn}
                  </p>

                  <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-900 text-sm text-zinc-400 mb-6">
                    <span className="font-bold text-white block mb-1">
                      💡 {lang === 'ar' ? 'توصية الخبراء لدينا:' : 'Expert Recommendation:'}
                    </span>
                    <span>{extra.recommendation}</span>
                  </div>

                  <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                    {lang === 'ar' ? 'المميزات المشمولة بالسيرفر:' : 'Full Server Specs included:'}
                  </h3>
                  <ul className="space-y-3 mb-8">
                    {(lang === 'ar' ? plan.features : plan.featuresEn).map((feat, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-zinc-300 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-[#25D366] mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-zinc-950/80 rounded-2xl border border-zinc-900 p-6 flex flex-col justify-between">
                  <div className="space-y-6">
                    <h3 className="text-sm font-bold text-white border-b border-zinc-900 pb-3 flex items-center gap-1.5 font-mono">
                      <span>⚙️</span> SYSTEM DATA QUOTAS
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <span className="text-xs text-zinc-500 block mb-1">STORAGE NODE LIMIT:</span>
                        <div className="flex items-center gap-2 font-mono text-xs text-white">
                          <HardDrive className="w-4 h-4 text-indigo-400" />
                          <span>{extra.quota}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-xs text-zinc-500 block mb-1">BACKUP FREQUENCY:</span>
                        <div className="font-mono text-xs text-white">🔄 {extra.backups}</div>
                      </div>

                      <div>
                        <span className="text-xs text-zinc-500 block mb-1">API ACCESS STATUS:</span>
                        <div className="font-mono text-xs text-white">🔗 {extra.apis}</div>
                      </div>

                      <div>
                        <span className="text-xs text-zinc-500 block mb-1">COMPUTE NODE POWER:</span>
                        <div className="font-mono text-xs text-white">⚡ {extra.serverPower}</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/10 text-xs text-indigo-300 flex items-start gap-2.5">
                      <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                      <span>
                        {lang === 'ar'
                          ? 'لإعداد الباقة والربط المباشر بنطاقك المخصص، يُرجى التوجه لمحادثة واتساب مبرمجي الاستضافة لتنقية إعدادات DNS.'
                          : 'To customize standard DNS mappings, please consult with NILO cloud ops via the WhatsApp support button.'}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <div className="text-right">
                      <span className="text-xs text-zinc-500 block">SUPPORT CONTACT</span>
                      <a href="https://wa.me/9647839094156" className="text-white hover:underline font-mono text-sm font-bold">+964 783 909 4156</a>
                    </div>
                    <button
                      onClick={() => handleSubscribe(plan)}
                      className="px-6 py-3.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer text-sm w-full sm:w-auto"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>{lang === 'ar' ? 'اشترك فوراً وحرك حسابك' : 'Secure this plan now'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

        </div>
      ) : (
        <div>
          {/* Main Pricing Matrix (Page 12 requirement) */}
          <div className="text-center max-w-3xl mx-auto mb-16 pt-4">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">
              {lang === 'ar' ? 'خطط الباقات والأسعار الاستباقية' : 'Platform Subscriptions & Investment'}
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 font-medium">
              {lang === 'ar' 
                ? 'مستويات اشتراك معدة لتناسب أحجام الكيانات، مع عزل كامل لقواعد العمل وتوجيه الواتساب للعملاء.'
                : 'Select the optimal cloud node tailored for your active operations in Iraq and globally.'}
            </p>

            {/* Cycles Toggle */}
            <div className="mt-6 inline-flex p-1.5 rounded-xl bg-zinc-950 border border-zinc-900 select-none">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  billingCycle === 'monthly' ? 'bg-indigo-600 text-white shadow' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {lang === 'ar' ? 'الدورة الشهرية الفردية' : 'Monthly Cycle'}
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  billingCycle === 'yearly' ? 'bg-indigo-600 text-white shadow' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <span>{lang === 'ar' ? 'الدورة السنوية الشاملة' : 'Annual Cycle'}</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] bg-amber-500 text-black font-extrabold">
                  {lang === 'ar' ? 'وفر 17% 🔥' : 'Save 17% 🔥'}
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch mb-16">
            {PLANS.map((plan) => {
              const isRecommended = plan.id === 'pro';
              const isYearly = plan.id === 'yearly';

              return (
                <div
                  key={plan.id}
                  className={`glass-panel rounded-2xl p-6 flex flex-col justify-between relative border-t-2 transition-all duration-300 ${
                    isRecommended 
                      ? 'border-indigo-500 shadow-[0_0_30px_rgba(79,70,229,0.18)] scale-102 ring-1 ring-indigo-500/50' 
                      : 'border-zinc-850 hover:border-zinc-700'
                  } ${
                    isYearly ? 'border-amber-500/60 shadow-[0_0_20px_rgba(245,158,11,0.06)]' : ''
                  }`}
                  id={`pricing-grid-card-${plan.id}`}
                >
                  {/* Badge visual effects */}
                  {isRecommended && (
                    <div className="absolute -top-3 right-4 bg-gradient-to-r from-indigo-500 to-indigo-600 border border-indigo-400 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                      {lang === 'ar' ? 'الأكثر اختياراً لعام 2026 ⭐' : 'Most Popular Choice ⭐'}
                    </div>
                  )}

                  {isYearly && (
                    <div className="absolute -top-3 right-4 bg-gradient-to-r from-amber-500 to-amber-600 border border-amber-400 text-black text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full">
                      {lang === 'ar' ? 'مستحسن لتوفير التكاليف' : 'Best Yearly Offer'}
                    </div>
                  )}

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
                      {lang === 'ar' ? plan.name : plan.nameEn}
                    </h3>

                    {/* Highly responsive typography for pricing digits */}
                    <div className="flex items-baseline gap-1 text-white mb-6">
                      <span className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-xs text-zinc-500 font-medium font-mono">
                        / {lang === 'ar' ? plan.period : plan.periodEn}
                      </span>
                    </div>

                    <ul className="space-y-3.5 mb-8 text-xs font-medium text-zinc-400">
                      {(lang === 'ar' ? plan.features : plan.featuresEn).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isYearly ? 'text-amber-500' : 'text-indigo-400'}`} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-zinc-900/40">
                    <button
                      onClick={() => handleSubscribe(plan)}
                      className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition-all shadow-lg text-center hover:scale-[1.02] cursor-pointer ${
                        isRecommended 
                          ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-indigo-600/25 hover:shadow-indigo-600/40' 
                          : isYearly
                          ? 'bg-gradient-to-r from-amber-550 to-amber-600 text-black font-extrabold'
                          : 'bg-zinc-900 border border-zinc-850 text-zinc-300 hover:text-white'
                      }`}
                      id={`pricing-direct-btn-${plan.id}`}
                    >
                      {lang === 'ar' ? 'اشترك فوراً عبر الواتساب' : 'Subscribe via WhatsApp'}
                    </button>

                    <button
                      onClick={() => setSelectedDetailPlan(plan.id)}
                      className="w-full py-2 px-3 rounded-lg text-[10px] text-zinc-500 hover:text-zinc-300 font-bold hover:underline cursor-pointer flex items-center justify-center gap-1 bg-zinc-950/40 border border-zinc-900/60"
                      id={`explore-plan-specs-${plan.id}`}
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'استكشف الجدول الفني والمميزات' : 'View full spec details'}</span>
                    </button>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Quick FAQ summary */}
          <div className="glass-panel rounded-2xl p-6 sm:p-10 max-w-4xl mx-auto border-zinc-900">
            <h3 className="text-xl font-bold text-white mb-6 text-center">
              {lang === 'ar' ? 'أسئلة شائعة حول هيكل الاشتراكات وعزل المواقع' : 'Subscription Common Questions'}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-right">
              <div>
                <h4 className="text-sm font-bold text-white mb-2">
                  {lang === 'ar' ? 'هل يمكنني نقل موقعي القائم على دومين مخصص؟' : 'Can I bind an existing custom domain?'}
                </h4>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  {lang === 'ar' 
                    ? 'نعم بالكامل! الباقة الاحترافية والمتقدمة والسنوية تشمل ربط دومينات مخصصة (.com, .net, .iq) وسيتولى مهندسو الدعم تعديل ريكوردات الـ DNS بالنيابة عنك مجاناً.' 
                    : 'Absolutely. Mapping custom registries to your tenant nodes is support-driven and offered free with Pro or higher plans.'}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-2">
                  {lang === 'ar' ? 'ما المقصود بعزل قواعد البيانات (Tenant isolation)؟' : 'What is Tenant Isolation?'}
                </h4>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  {lang === 'ar' 
                    ? 'يعني ذلك أن بيانات عملائك، طلبات الطعام، أو تفاصيل المبيعات يتم حفظها في مساحة معزولة تماماً ولا تتشارك مع أي حسابات أخرى على نفس الخادم لضمان أعلى مستويات الأداء.' 
                    : 'Spreading independent relational buffers per client guarantees peak processing speeds and total transactional privacy.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
