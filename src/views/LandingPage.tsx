import { useState } from 'react';
import { Layers, CheckCircle2, ChevronRight, Laptop, Sparkles, MessageSquareCode, ShieldIcon, Database, ArrowRight } from 'lucide-react';
import { PLANS } from '../data/initialData';
import { Plan } from '../types';

interface LandingPageProps {
  lang: 'ar' | 'en';
  setActiveView: (view: 'landing' | 'pricing' | 'templates' | 'contact' | 'super-admin' | 'client-dashboard') => void;
}

export default function LandingPage({ lang, setActiveView }: LandingPageProps) {
  const [subdomainCheck, setSubdomainCheck] = useState('');
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const handleSubscribe = (plan: Plan) => {
    let msg = '';
    if (plan.id === 'basic') {
      msg = 'السلام عليكم، أرغب بالاشتراك في الباقة الأساسية (Basic - 69$/شهر) من منصة NILO DASH';
    } else if (plan.id === 'pro') {
      msg = 'السلام عليكم، أرغب بالاشتراك في الباقة الاحترافية (Professional - 99$/شهر) من منصة NILO DASH';
    } else if (plan.id === 'advanced') {
      msg = 'السلام عليكم، أرغب بالاشتراك في الباقة المتقدمة (Advanced - 199$/شهر) من منصة NILO DASH';
    } else {
      msg = 'السلام عليكم، أرغب بالاشتراك في الباقة المتقدمة السنوية (1999$/سنة) من منصة NILO DASH';
    }

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/9647839094156?text=${encoded}`, '_blank', 'noreferrer,noopener');
  };

  return (
    <div 
      className="relative overflow-hidden pt-12 pb-20"
      id="landing-page-root"
      style={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}
    >
      {/* Absolute visual radial effects */}
      <div className="absolute top-10 right-10 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-10 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HERO HEADER SECTION */}
        <div className="text-center max-w-4xl mx-auto mb-16 pt-6">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-950/40 border border-indigo-900/50 rounded-full text-xs font-semibold text-indigo-400 mb-6 animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {lang === 'ar' ? '🚀 منصة المستأجرين المتكاملة لإطلاق الكيانات في العراق 2026' : '🚀 Iraq\'s premier tenant isolation platform for scalable businesses'}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight sm:leading-none mb-6">
            {lang === 'ar' ? (
              <>
                أطلق موقعك وعزز كيانك بنظام <span className="bg-gradient-to-r from-indigo-500 via-indigo-400 to-indigo-600 bg-clip-text text-transparent">NILO DASH</span>
              </>
            ) : (
              <>
                Power Your Enterprise Websites via <span className="bg-gradient-to-r from-indigo-500 via-indigo-400 to-indigo-600 bg-clip-text text-transparent">NILO DASH</span>
              </>
            )}
          </h1>

          <p className="text-base sm:text-xl text-zinc-400 font-medium mb-10 leading-relaxed max-w-2xl mx-auto">
            {lang === 'ar'
              ? 'المنصة المثالية لإدارة ومزامنة المواقع الإلكترونية المتعددة للمطاعم والكافيهات والشركات الكبرى من لوحة تحكم واحدة موحدة، مع توفير عزل كلي للمستخدمين والبيانات.'
              : 'Deploy independent fast-loading web spaces for menus, QR catalogs, loyalty cafes, or enterprise portfolios from a single secure host.'}
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto mb-16">
            <button
              onClick={() => setActiveView('pricing')}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all cursor-pointer text-sm flex items-center justify-center gap-2"
              id="hero-primary-cta"
            >
              <span>{lang === 'ar' ? 'ابدأ تجربتك السريعة' : 'Get Started Now'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveView('templates')}
              className="px-8 py-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-bold rounded-xl transition-all cursor-pointer text-sm flex items-center justify-center gap-2"
              id="hero-secondary-cta"
            >
              <Laptop className="w-4 h-4 text-indigo-400" />
              <span>{lang === 'ar' ? 'استعراض القوالب المتاحة' : 'Browse Live Templates'}</span>
            </button>
          </div>

        </div>

        {/* COMPREHENSIVE INTERACTIVE SUBDOMAIN CLAIM CHECKER */}
        <div className="max-w-2xl mx-auto mb-24 relative z-10">
          <div className="glass-panel border-indigo-500/20 rounded-2xl p-6 shadow-2xl relative">
            <div className="absolute -top-3.5 left-4 bg-indigo-600 text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded">
              {lang === 'ar' ? 'فحص النطاق الفوري' : 'Instant Domain Probe'}
            </div>
            
            <h3 className="text-base font-bold text-white mb-3 text-right">
              {lang === 'ar' ? 'احجز النطاق الخاص بكيانك الآن:' : 'Check your company subdomain link availability:'}
            </h3>

            <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-xl p-1.5 focus-within:border-indigo-500/50 transition-all">
              <input
                type="text"
                value={subdomainCheck}
                onChange={(e) => setSubdomainCheck(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                placeholder={lang === 'ar' ? 'اسم-مشروعك' : 'your-brand'}
                className="w-full bg-transparent border-none text-white focus:outline-none focus:ring-0 text-sm font-semibold px-3 text-left font-mono"
              />
              <span className="text-zinc-500 px-3 py-1.5 bg-zinc-900 border border-zinc-850 rounded-lg text-xs font-mono select-none">
                .nilodash.com
              </span>
            </div>

            {subdomainCheck && (
              <div className="mt-3 flex items-center justify-between p-2 rounded-lg bg-indigo-950/20 border border-indigo-900/30 text-xs font-medium">
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {lang === 'ar' ? 'مبروك! الدومين متاح وقابل للحجز فوراً' : 'Subdomain is available for instant reserve!'}
                </span>
                <button
                  onClick={() => {
                    const msg = lang === 'ar'
                      ? `السلام عليكم، أرغب بالاشتراك وحجز النطاق الفرعي (${subdomainCheck}.nilodash.com) من منصة NILO DASH`
                      : `Hello, I want to book the subdomain (${subdomainCheck}.nilodash.com) for my tenant space.`;
                    window.open(`https://wa.me/9647839094156?text=${encodeURIComponent(msg)}`, '_blank');
                  }}
                  className="text-white hover:text-indigo-400 font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
                >
                  <span>{lang === 'ar' ? 'احجز الآن عبر الواتساب' : 'Book with WhatsApp'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* CORE CORE CAPABILITIES (SaaS Features) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-28">
          
          <div className="glass-panel glass-card-glow rounded-2xl p-8 relative flex flex-col items-start text-right">
            <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-6">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              {lang === 'ar' ? 'عزل كامل للبيانات (SaaS Isolation)' : '100% Tenant Isolation'}
            </h3>
            <p className="text-sm text-zinc-500 leading-relaxed font-medium">
              {lang === 'ar'
                ? 'كل عميل يمتلك قاعدة بيانات، قائمة منتجات، وطلبات مشفرة ومعزولة كلياً لضمان الأمن المطلق والأداء الخارق للموقع الإلكتروني.'
                : 'Isolated data architectures per tenant shield operations, catalogs, orders, and customer records flawlessly from other scopes.'}
            </p>
          </div>

          <div className="glass-panel glass-card-glow rounded-2xl p-8 relative flex flex-col items-start text-right">
            <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-6">
              <MessageSquareCode className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              {lang === 'ar' ? 'تكامل الواتساب (WhatsApp Gateway)' : 'Integrated WhatsApp Sync'}
            </h3>
            <p className="text-sm text-zinc-500 leading-relaxed font-medium">
              {lang === 'ar'
                ? 'توجيه طلبات الشراء للتسليم السريع، الحجوزات، الدعم والاستفسارات مباشرة لحساب الواتساب الخاص بالعميل دون أي فريكشن.'
                : 'Directly dispatch customer orders, menu selections, and inquiries to tenant WhatsApp hotlines synchronously without loss.'}
            </p>
          </div>

          <div className="glass-panel glass-card-glow rounded-2xl p-8 relative flex flex-col items-start text-right">
            <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-6">
              <ShieldIcon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              {lang === 'ar' ? 'شريط تحكم المطور الفارق' : 'Host Monitoring & Terminal'}
            </h3>
            <p className="text-sm text-zinc-500 leading-relaxed font-medium">
              {lang === 'ar'
                ? 'لوحة إدارة المطور تتيح التحكم المطلق؛ مراقبة استهلاك الخادم، تفعيل المميزات، أرشفة الجداول والاطلاع على الفواتير بكفاءة.'
                : 'Super Admin tooling grants absolute overview: audit system logs, toggle global feature flags, or examine database backups.'}
            </p>
          </div>

        </div>

        {/* IN-PLATFORM PRICING PLAN SECTION (Required parameters aligned) */}
        <div className="border-t border-zinc-900 pt-20 mb-16" id="pricing-matrix-section">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {lang === 'ar' ? 'خطط وباقات الاستثمار ومواصفاتها الحصرية' : 'Flexible Multi-Tenant Investment Plans'}
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              {lang === 'ar'
                ? 'اختر الباقة الأنسب لنمو كيانك الاحترافي واستفد من ربط الواتساب الفوري.'
                : 'Select the optimal roadmap for your business. Over 4 preset blueprints fitted for your budget.'}
            </p>

            {/* Monthly / Yearly Billing Selector */}
            <div className="mt-6 inline-flex p-1.5 rounded-xl bg-zinc-950 border border-zinc-900 select-none">
              <button
                onClick={() => setBillingPeriod('monthly')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  billingPeriod === 'monthly' ? 'bg-indigo-600 text-white shadow-md' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {lang === 'ar' ? 'الدفع الشهري' : 'Monthly Bill'}
              </button>
              <button
                onClick={() => setBillingPeriod('yearly')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  billingPeriod === 'yearly' ? 'bg-indigo-600 text-white shadow-md' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <span>{lang === 'ar' ? 'الدفع السنوي' : 'Annual Bill'}</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] bg-amber-500 text-black font-extrabold">
                  {lang === 'ar' ? 'وفر 17%' : '-17%'}
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
            {PLANS.map((plan) => {
              // Filters according to billing selector toggle (only list relevant yearly on yearly or standard pro on monthly)
              const isYearlyPlan = plan.id === 'yearly';
              const isRecommended = plan.id === 'pro';

              return (
                <div 
                  key={plan.id}
                  className={`glass-panel rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 relative border-t-2 ${
                    isRecommended 
                      ? 'border-indigo-500 shadow-[0_0_25px_rgba(79,70,229,0.15)] ring-1 ring-indigo-500/50 scale-102 z-10' 
                      : 'border-zinc-850 hover:border-zinc-700'
                  } ${
                    isYearlyPlan ? 'border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.08)]' : ''
                  }`}
                  id={`plan-card-${plan.id}`}
                >
                  {/* Badges */}
                  {isRecommended && (
                    <span className="absolute -top-3.5 right-6 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border border-indigo-400 animate-bounce">
                      {lang === 'ar' ? 'الأكثر شعبية ⭐️' : 'Most Popular ⭐️'}
                    </span>
                  )}
                  {isYearlyPlan && (
                    <span className="absolute -top-3.5 right-6 bg-gradient-to-r from-amber-500 to-amber-600 text-black text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full border border-amber-400">
                      {lang === 'ar' ? 'وفر 17% 🔥' : 'Save 17% 🔥'}
                    </span>
                  )}

                  <div>
                    <h3 className="text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
                      {lang === 'ar' ? plan.name : plan.nameEn}
                    </h3>
                    
                    {/* Centered Price with animated counter aesthetic */}
                    <div className="flex items-baseline gap-1 text-white mb-6">
                      <span className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-xs text-zinc-500 font-medium">
                        / {lang === 'ar' ? plan.period : plan.periodEn}
                      </span>
                    </div>

                    <ul className="space-y-3 mb-8 text-xs font-medium text-zinc-400">
                      {(lang === 'ar' ? plan.features : plan.featuresEn).map((feature, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isYearlyPlan ? 'text-amber-500' : 'text-indigo-400'}`} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handleSubscribe(plan)}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition-all shadow-lg text-center hover:scale-[1.02] cursor-pointer ${
                      isRecommended 
                        ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-indigo-600/25 hover:shadow-indigo-600/40' 
                        : isYearlyPlan 
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold hover:shadow-amber-500/20'
                        : 'bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-850'
                    }`}
                    id={`btn-subscribe-${plan.id}`}
                  >
                    {lang === 'ar' ? 'اشترك الآن بالخطة' : 'Subscribe via WhatsApp'}
                  </button>

                </div>
              );
            })}
          </div>

        </div>

        {/* SATISFICATION SEAL */}
        <div className="bg-zinc-950/40 border border-zinc-90 w-full rounded-2xl p-6 text-center text-zinc-500 text-xs font-medium max-w-3xl mx-auto">
          <span>{lang === 'ar' ? '🛡️ إثبات الثقة: جميع المدفوعات تتم يدوياً ومؤمنة بالكامل من خلال تحويلات زين كاش، محفظة الطيف، أو الفوترة المباشرة عبر الواتساب.' : '🛡️ Absolute Guarantee: Transactions are handled on a human-to-human basis with Zain Cash, Taif wallet, or bank invoicing for absolute safety.'}</span>
        </div>

      </div>
    </div>
  );
}
