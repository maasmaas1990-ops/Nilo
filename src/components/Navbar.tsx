import { useState } from 'react';
import { Menu, X, ShieldAlert, LayoutDashboard, Utensils, HelpCircle, Layers, CreditCard, ChevronDown } from 'lucide-react';
import { UserSession } from '../types';

interface NavbarProps {
  lang: 'ar' | 'en';
  activeView: string;
  setActiveView: (view: any) => void;
  session: UserSession;
  setSession: (session: UserSession) => void;
}

export default function Navbar({ lang, activeView, setActiveView, session, setSession }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showRbacDropdown, setShowRbacDropdown] = useState(false);

  // Quick swap roles helper
  const changeRole = (role: 'super_admin' | 'tenant_owner' | 'manager' | 'viewer') => {
    if (role === 'super_admin') {
      setSession({
        name: lang === 'ar' ? 'م. مصطفى حميد' : 'Eng. Mustafa Hameed',
        email: 'developer@nilodash.com',
        role: 'super_admin'
      });
      setActiveView('super-admin');
    } else if (role === 'tenant_owner') {
      setSession({
        name: lang === 'ar' ? 'أبو أحمد - مطعم السلطان' : 'Abu Ahmad - AlSultan Owner',
        email: 'owner@sultan-kitchen.com',
        role: 'tenant_owner',
        tenantId: 't-sultan'
      });
      setActiveView('client-dashboard');
    } else if (role === 'manager') {
      setSession({
        name: lang === 'ar' ? 'سامر الكناني (نيرو كافيه)' : 'Samer Al-Kinani (Nero Manager)',
        email: 'manager@nerocafe.com',
        role: 'manager',
        tenantId: 't-nero'
      });
      setActiveView('client-dashboard');
    } else {
      setSession({
        name: lang === 'ar' ? 'زائر المنصة' : 'Platform Guest',
        email: 'guest@web.com',
        role: 'viewer'
      });
      setActiveView('landing');
    }
    setShowRbacDropdown(false);
  };

  const navItems = [
    { id: 'landing', label: lang === 'ar' ? 'الرئيسية' : 'Home', icon: Layers },
    { id: 'pricing', label: lang === 'ar' ? 'الباقات والأسعار' : 'Pricing Plans', icon: CreditCard },
    { id: 'templates', label: lang === 'ar' ? 'القوالب الجاهزة' : 'Pre-built Templates', icon: Utensils },
    { id: 'contact', label: lang === 'ar' ? 'اتصل بنا' : 'Contact Us', icon: HelpCircle },
  ];

  return (
    <nav 
      className="sticky top-0 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-900 z-30 transition-all duration-300"
      id="main-navigation-bar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Brand Accent */}
          <div className="flex items-center gap-2">
            <span 
              onClick={() => setActiveView('landing')}
              className="text-xl font-bold tracking-widest cursor-pointer bg-gradient-to-r from-indigo-500 via-indigo-400 to-indigo-600 bg-clip-text text-transparent flex items-center gap-1.5 font-mono select-none"
              id="platform-logo"
            >
              <span className="text-xl">🪐</span> NILO DASH
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] uppercase tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              SaaS v2.0
            </span>
          </div>

          {/* Desktop Navigation Items */}
          <div className="hidden lg:flex items-center space-x-1 space-x-reverse">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveView(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/25 shadow-[0_0_15px_rgba(79,70,229,0.1)]' 
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50 border border-transparent'
                  }`}
                  id={`nav-item-${item.id}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* RBAC / Dashboard Access Panel */}
          <div className="hidden sm:flex items-center gap-3">
            
            {/* Identity Switcher Dropdown (RBAC Simulator) */}
            <div className="relative">
              <button
                onClick={() => setShowRbacDropdown(!showRbacDropdown)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-xs font-semibold cursor-pointer text-zinc-300"
                id="rbac-role-selector"
              >
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
                <span>{lang === 'ar' ? 'التحكم بالهوية الرقابية:' : 'RBAC simulation:'}</span>
                <span className="text-indigo-400 font-bold">{session.role === 'super_admin' ? (lang === 'ar' ? 'المطور ' : 'Super Admin') : session.role === 'tenant_owner' ? (lang === 'ar' ? 'مالك المنيو' : 'Tenant Owner') : session.role === 'manager' ? (lang === 'ar' ? 'المدير' : 'Manager') : (lang === 'ar' ? 'زائر' : 'Visitor')}</span>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
              </button>

              {showRbacDropdown && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl bg-zinc-900 border border-zinc-800 p-1.5 shadow-2xl z-50 text-right">
                  <div className="px-2.5 py-1 text-[10px] text-zinc-500 tracking-wider">
                    {lang === 'ar' ? 'أدوار النظام وعزل البيانات' : 'SaaS Roles & Isolation Models'}
                  </div>
                  
                  <button
                    onClick={() => changeRole('super_admin')}
                    className="w-full flex items-center justify-between text-right px-3 py-2 rounded-lg text-xs hover:bg-indigo-950/20 hover:text-indigo-400 text-zinc-300 font-medium transition-colors"
                  >
                    <span>{lang === 'ar' ? 'المطور الملاك (Super Admin)' : 'Eng. Mustafa (Super Admin)'}</span>
                    <ShieldAlert className="w-3.5 h-3.5 text-indigo-500" />
                  </button>

                  <button
                    onClick={() => changeRole('tenant_owner')}
                    className="w-full flex items-center justify-between text-right px-3 py-2 rounded-lg text-xs hover:bg-rose-950/20 hover:text-rose-400 text-zinc-300 font-medium transition-colors"
                  >
                    <span>{lang === 'ar' ? 'مالك مطعم السلطان (Client Owner)' : 'Al-Sultan (Tenant Owner)'}</span>
                    <span className="text-rose-500 text-xs">🍽️</span>
                  </button>

                  <button
                    onClick={() => changeRole('manager')}
                    className="w-full flex items-center justify-between text-right px-3 py-2 rounded-lg text-xs hover:bg-amber-950/20 hover:text-amber-400 text-zinc-300 font-medium transition-colors"
                  >
                    <span>{lang === 'ar' ? 'مدير كافيه نيرو (Manager)' : 'Nero Cafe (Manager)'}</span>
                    <span className="text-amber-500 text-xs">☕</span>
                  </button>

                  <button
                    onClick={() => changeRole('viewer')}
                    className="w-full flex items-center justify-between text-right px-3 py-2 rounded-lg text-xs hover:bg-zinc-800 hover:text-white text-zinc-400 transition-colors"
                  >
                    <span>{lang === 'ar' ? 'زائر عادي (Public Guest)' : 'Platform Visitor'}</span>
                    <span className="text-zinc-500 text-[10px]">🌐</span>
                  </button>
                </div>
              )}
            </div>

            {/* Direct Dashboard Access Buttons based on credentials */}
            {session.role === 'super_admin' && (
              <button
                onClick={() => setActiveView('super-admin')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  activeView === 'super-admin'
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700'
                }`}
                id="nav-developer-button"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                <span>{lang === 'ar' ? 'لوحة المطور' : 'Dev Board'}</span>
              </button>
            )}

            {(session.role === 'tenant_owner' || session.role === 'manager') && (
              <button
                onClick={() => setActiveView('client-dashboard')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  activeView === 'client-dashboard'
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700'
                }`}
                id="nav-client-button"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-indigo-400" />
                <span>{lang === 'ar' ? 'لوحة المتجر' : 'Client Board'}</span>
              </button>
            )}

          </div>

          {/* Mobile responsive toggler */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => changeRole(session.role === 'super_admin' ? 'viewer' : 'super_admin')}
              className="px-2.5 py-1 text-[10px] bg-indigo-950/50 border border-indigo-900 text-indigo-400 rounded-md font-medium"
            >
              {session.role === 'super_admin' ? (lang === 'ar' ? 'تبديل كزائر' : 'Set Guest') : (lang === 'ar' ? 'دخول مطور' : 'Set Dev')}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-900 border border-zinc-800"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Responsive Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-zinc-900 bg-zinc-950 px-4 py-3 space-y-2 text-right">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveView(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold text-right ${
                activeView === item.id 
                  ? 'bg-zinc-900 text-indigo-400 border-r-2 border-indigo-500' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/45'
              }`}
            >
              <span>{item.label}</span>
              <item.icon className="w-4 h-4 text-zinc-500" />
            </button>
          ))}

          {/* Quick Shortcuts */}
          <div className="pt-3 border-t border-zinc-900/80 space-y-1.5">
            <div className="text-[10px] text-zinc-600 px-3 uppercase tracking-wider font-mono">
              {lang === 'ar' ? 'التحكم بالوصول' : 'Credentials Access'}
            </div>
            
            <button
              onClick={() => {
                changeRole('super_admin');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3 py-2 text-xs text-zinc-300 hover:bg-zinc-900 rounded-lg text-right"
            >
              <span>{lang === 'ar' ? 'لوحة المطور الملاك (Super Admin)' : 'Super Admin Access'}</span>
              <ShieldAlert className="w-3.5 h-3.5 text-indigo-400" />
            </button>

            <button
              onClick={() => {
                changeRole('tenant_owner');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3 py-2 text-xs text-zinc-300 hover:bg-zinc-900 rounded-lg text-right"
            >
              <span>{lang === 'ar' ? 'لوحة مالك مطعم السلطان (Tenant Owner)' : 'Tenant Owner Access'}</span>
              <span className="text-xs">🍽️</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
