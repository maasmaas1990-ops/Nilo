import { useState, useEffect } from 'react';
import { Tenant, Product, Order, SystemLog, SupportMessage, FeatureFlags, UserSession } from './types';
import { 
  INITIAL_TENANTS, INITIAL_PRODUCTS, INITIAL_ORDERS, 
  INITIAL_SYSTEM_LOGS, INITIAL_SUPPORT_MESSAGES, DEFAULT_FEATURE_FLAGS 
} from './data/initialData';

// Core layout components
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

// Page views
import LandingPage from './views/LandingPage';
import PricingPage from './views/PricingPage';
import ContactPage from './views/ContactPage';
import SuperAdminDashboard from './views/SuperAdminDashboard';
import ClientDashboard from './views/ClientDashboard';
import TemplatePreviews from './views/TemplatePreviews';

export default function App() {
  // Global States with localState fallbacks for fully persistent simulation
  const [lang, setLang] = useState<'ar' | 'en'>(() => {
    const saved = localStorage.getItem('nilo_lang');
    return (saved === 'ar' || saved === 'en') ? saved : 'ar';
  });

  const [activeView, setActiveView] = useState<'landing' | 'pricing' | 'templates' | 'contact' | 'super-admin' | 'client-dashboard'>(() => {
    const saved = localStorage.getItem('nilo_active_view');
    return (saved as any) || 'landing';
  });

  // Persistent Simulated relational database
  const [tenants, setTenants] = useState<Tenant[]>(() => {
    const saved = localStorage.getItem('nilo_tenants');
    return saved ? JSON.parse(saved) : INITIAL_TENANTS;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('nilo_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('nilo_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [systemLogs, setSystemLogs] = useState<SystemLog[]>(() => {
    const saved = localStorage.getItem('nilo_system_logs');
    return saved ? JSON.parse(saved) : INITIAL_SYSTEM_LOGS;
  });

  const [supportMessages, setSupportMessages] = useState<SupportMessage[]>(() => {
    const saved = localStorage.getItem('nilo_support_msgs');
    return saved ? JSON.parse(saved) : INITIAL_SUPPORT_MESSAGES;
  });

  const [featureFlags, setFeatureFlags] = useState<FeatureFlags>(() => {
    const saved = localStorage.getItem('nilo_feature_flags');
    return saved ? JSON.parse(saved) : DEFAULT_FEATURE_FLAGS;
  });

  // Default simulated active user session (aligned with RBAC specifications)
  const [session, setSession] = useState<UserSession>(() => {
    const saved = localStorage.getItem('nilo_session');
    if (saved) return JSON.parse(saved);
    return {
      name: 'م. مصطفى حميد',
      email: 'developer@nilodash.com',
      role: 'super_admin'
    };
  });

  // Save states modifications to client-local storage automatically
  useEffect(() => {
    localStorage.setItem('nilo_lang', lang);
    localStorage.setItem('nilo_active_view', activeView);
    localStorage.setItem('nilo_tenants', JSON.stringify(tenants));
    localStorage.setItem('nilo_products', JSON.stringify(products));
    localStorage.setItem('nilo_orders', JSON.stringify(orders));
    localStorage.setItem('nilo_system_logs', JSON.stringify(systemLogs));
    localStorage.setItem('nilo_support_msgs', JSON.stringify(supportMessages));
    localStorage.setItem('nilo_feature_flags', JSON.stringify(featureFlags));
    localStorage.setItem('nilo_session', JSON.stringify(session));
  }, [lang, activeView, tenants, products, orders, systemLogs, supportMessages, featureFlags, session]);

  // Handle active tenant selection for the client view based on the RBAC session
  // If the user selects tenant owner role, we bind it to 't-sultan'. If they are manager, we bind to 't-nero'
  const activeTenantId = session.tenantId || tenants[0]?.id || 't-sultan';

  return (
    <div className="flex flex-col min-h-screen bg-brand-black text-white selection:bg-indigo-600 selection:text-white antialiased">
      
      {/* Top Banner Information bar (hotline, schedules and translator mode) */}
      <TopBar lang={lang} setLang={setLang} />

      {/* Main Glassmorphic Navigation Bar */}
      <Navbar 
        lang={lang} 
        activeView={activeView} 
        setActiveView={setActiveView} 
        session={session} 
        setSession={setSession} 
      />

      {/* Page view Router state switcher */}
      <main className="flex-grow">
        {activeView === 'landing' && (
          <LandingPage lang={lang} setActiveView={setActiveView} />
        )}

        {activeView === 'pricing' && (
          <PricingPage lang={lang} />
        )}

        {activeView === 'templates' && (
          <TemplatePreviews 
            lang={lang} 
            tenants={tenants} 
            products={products} 
            orders={orders} 
            setOrders={setOrders} 
          />
        )}

        {activeView === 'contact' && (
          <ContactPage lang={lang} />
        )}

        {activeView === 'super-admin' && (
          <SuperAdminDashboard 
            lang={lang}
            tenants={tenants}
            setTenants={setTenants}
            systemLogs={systemLogs}
            setSystemLogs={setSystemLogs}
            supportMessages={supportMessages}
            setSupportMessages={setSupportMessages}
            featureFlags={featureFlags}
            setFeatureFlags={setFeatureFlags}
          />
        )}

        {activeView === 'client-dashboard' && (
          <ClientDashboard 
            lang={lang}
            activeTenantId={activeTenantId}
            tenants={tenants}
            setTenants={setTenants}
            products={products}
            setProducts={setProducts}
            orders={orders}
            setOrders={setOrders}
          />
        )}
      </main>

      {/* Persistent global Iraqi Support footer */}
      <Footer lang={lang} setActiveView={setActiveView} />

      {/* Shaking, pulsing WhatsApp Trigger bubble (Fidelity required in all views) */}
      <FloatingWhatsApp lang={lang} />

    </div>
  );
}
