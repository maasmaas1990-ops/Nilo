import React, { useState, useEffect, Dispatch, SetStateAction } from 'react';
import { Tenant, Product, Order } from '../types';
import { 
  BarChart, Sparkles, Plus, Image, Trash2, CheckCircle, Clock, Save, 
  ChevronRight, PhoneCall, HelpCircle, AlertCircle, ShoppingCart, LayoutGrid 
} from 'lucide-react';

interface ClientDashboardProps {
  lang: 'ar' | 'en';
  activeTenantId: string;
  tenants: Tenant[];
  setTenants: Dispatch<SetStateAction<Tenant[]>>;
  products: Product[];
  setProducts: Dispatch<SetStateAction<Product[]>>;
  orders: Order[];
  setOrders: Dispatch<SetStateAction<Order[]>>;
}

export default function ClientDashboard({
  lang,
  activeTenantId,
  tenants,
  setTenants,
  products,
  setProducts,
  orders,
  setOrders
}: ClientDashboardProps) {
  
  // Find tenant based on isolation
  const currentTenant = tenants.find(t => t.id === activeTenantId) || tenants[0];

  // Isolated client products
  const isolatedProducts = products.filter(p => p.tenantId === currentTenant.id);
  const isolatedOrders = orders.filter(o => o.tenantId === currentTenant.id);

  // Local brand config state
  const [tenantName, setTenantName] = useState(currentTenant.name);
  const [businessHours, setBusinessHours] = useState(currentTenant.businessHours);
  const [address, setAddress] = useState(currentTenant.address);
  const [phone, setPhone] = useState(currentTenant.phone);
  const [seoDescription, setSeoDescription] = useState(currentTenant.seoDescription);
  const [primaryColor, setPrimaryColor] = useState(currentTenant.primaryColor);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form states for adding items
  const [newProdName, setNewProdName] = useState('');
  const [newProdNameEn, setNewProdNameEn] = useState('');
  const [newProdPrice, setNewProdPrice] = useState<number | ''>('');
  const [newProdCategory, setNewProdCategory] = useState('');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdEmoji, setNewProdEmoji] = useState('🎁');
  const [showAddProductModal, setShowAddProductModal] = useState(false);

  // Sync state if activeTenantId shifts
  useEffect(() => {
    if (currentTenant) {
      setTenantName(currentTenant.name);
      setBusinessHours(currentTenant.businessHours);
      setAddress(currentTenant.address);
      setPhone(currentTenant.phone);
      setSeoDescription(currentTenant.seoDescription);
      setPrimaryColor(currentTenant.primaryColor);
    }
  }, [activeTenantId, currentTenant]);

  // Handle tenant settings save
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setTenants(prev => prev.map(t => t.id === currentTenant.id ? {
      ...t,
      name: tenantName,
      businessHours,
      address,
      phone,
      seoDescription,
      primaryColor
    } : t));

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  // Product addition
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdPrice) return;

    const fresh: Product = {
      id: 'p-' + Date.now(),
      tenantId: currentTenant.id,
      name: newProdName,
      nameEn: newProdNameEn || newProdName,
      price: Number(newProdPrice),
      category: newProdCategory || 'الاصناف العامة',
      categoryEn: newProdCategory || 'General Items',
      description: newProdDesc,
      descriptionEn: newProdDesc,
      image: newProdEmoji,
      isAvailable: true
    };

    setProducts(prev => [...prev, fresh]);
    setNewProdName('');
    setNewProdNameEn('');
    setNewProdPrice('');
    setNewProdCategory('');
    setNewProdDesc('');
    setShowAddProductModal(false);
  };

  // Toggle product availability status
  const toggleAvailability = (id: string) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, isAvailable: !p.isAvailable } : p));
  };

  // Erase catalog item
  const handleDeleteProduct = (id: string) => {
    if (confirm(lang === 'ar' ? 'هل أنت متأكد من حذف المنتج بالكامل من منيو موقعك؟' : 'Are you sure you want to delete this product?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  // Complete/cancel orders
  const updateOrderStatus = (orderId: string, nextStatus: 'pending' | 'completed' | 'cancelled') => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: nextStatus } : o));
    
    // Auto incremental orders count if completed
    if (nextStatus === 'completed') {
      setTenants(prev => prev.map(t => t.id === currentTenant.id ? { ...t, ordersCount: t.ordersCount + 1 } : t));
    }
  };

  // Plan triggers WhatsApp redirect
  const handleUpgradePlan = () => {
    const msg = `السلام عليكم، أنا مالك موقع (${currentTenant.name}) وأرغب بترقية الباقة الحالية (${currentTenant.planId}) لتفعيل ميزات إضافية من منصة NILO DASH`;
    window.open(`https://wa.me/9647839094156?text=${encodeURIComponent(msg)}`, '_blank', 'noreferrer,noopener');
  };

  // Technical support WhatsApp trigger
  const handleTechSupport = () => {
    const msg = `أحتاج لمساعدة تقنية بخصوص موقعي الجاري (${currentTenant.name}) على سيرفرات NILO DASH`;
    window.open(`https://wa.me/9647839094156?text=${encodeURIComponent(msg)}`, '_blank', 'noreferrer,noopener');
  };

  return (
    <div 
      className="pt-4 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-right"
      id="client-dashboard-root"
      style={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}
    >
      
      {/* Client Context Banner */}
      <div className="glass-panel-indigo rounded-2xl p-5 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-zinc-950 flex items-center justify-center text-xl border border-zinc-800">
            {currentTenant.logo}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-wider uppercase font-extrabold text-indigo-400 font-mono">
                {lang === 'ar' ? `لوحة التحكم العميل المعزولة (DATA ISOLATED)` : `SECURE CLIENT ENCLAVE`}
              </span>
              <span className="bg-[#25D366]/10 text-[#25D366] text-[9px] font-bold px-1.5 py-0.2 rounded font-mono uppercase">
                {currentTenant.planId.toUpperCase()}
              </span>
            </div>
            
            <h1 className="text-xl sm:text-2xl font-black text-white mt-0.5">
              {currentTenant.name}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={handleUpgradePlan}
            className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-600/15 group cursor-pointer flex items-center gap-1"
            id="client-upgrade-button"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>{lang === 'ar' ? '⬆️ ترقية الباقة الحالية' : 'Upgrade Plan'}</span>
          </button>

          <button
            onClick={handleTechSupport}
            className="px-4 py-2 bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1.5"
            id="client-help-button"
          >
            <HelpCircle className="w-4 h-4 text-[#25D366]" />
            <span>{lang === 'ar' ? '💬 مستشار الدعم الفني' : 'Technical Direct Call'}</span>
          </button>
        </div>
      </div>

      {/* ISOLATED CLIENT STATISTICS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10 text-right">
        
        <div className="glass-panel p-5 rounded-2xl border-zinc-900 flex justify-between items-center text-right">
          <div>
            <span className="text-[10px] text-zinc-500 font-bold block uppercase">{lang === 'ar' ? 'زيارات الموقع لشهر مايو' : 'MONTH VISITOR METRICS'}</span>
            <div className="text-2xl font-black text-white mt-1">{currentTenant.visitorsCount.toLocaleString()}</div>
            <span className="text-[9px] text-emerald-400 block mt-1 font-mono font-bold">● {lang === 'ar' ? 'منحدر الأداء: ممتاز' : 'STATUS: OPTIMAL'}</span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
            <BarChart className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border-zinc-900 flex justify-between items-center text-right">
          <div>
            <span className="text-[10px] text-zinc-500 font-bold block uppercase">{lang === 'ar' ? 'إجمالي الطلبات وحجوزات الطاولات' : 'COMPLETED RESERVATIONS'}</span>
            <div className="text-2xl font-black text-white mt-1">{isolatedOrders.length}</div>
            <span className="text-[9px] text-zinc-400 block mt-1">
              {lang === 'ar' ? `المعروض منها للفلترة: ${isolatedOrders.filter(o => o.status === 'pending').length} معلق` : `${isolatedOrders.filter(o => o.status === 'pending').length} pending inbox`}
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-pink-500/15 text-pink-400 flex items-center justify-center">
            <ShoppingCart className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border-zinc-900 flex justify-between items-center text-right">
          <div>
            <span className="text-[10px] text-zinc-500 font-bold block uppercase">{lang === 'ar' ? 'سعة التخزين المستهلكة من السيرفر' : 'PARTITION DISK USAGE'}</span>
            <div className="text-2xl font-black text-white mt-1">
              {currentTenant.storageUsed} GB <span className="text-xs text-zinc-500">/ 25 GB</span>
            </div>
            <span className="text-[9px] text-indigo-400 block mt-1 font-mono">{((currentTenant.storageUsed / 25) * 100).toFixed(1)}% {lang === 'ar' ? 'ممتلئ' : 'allocated'}</span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
            <LayoutGrid className="w-5 h-5" />
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* RIGHT COLUMN: Products Catalog Management */}
        <div className="lg:col-span-8 space-y-8">
          
          <div className="glass-panel rounded-2xl border-zinc-900">
            
            <div className="p-5 border-b border-zinc-900 flex justify-between items-center text-right">
              <div>
                <h3 className="text-base font-bold text-white">
                  {lang === 'ar' ? 'إدارة كتالوج المنتجات / قائمة المنيو والخدمات' : 'Inventory Catalog & interactive list'}
                </h3>
                <p className="text-xs text-zinc-500 font-medium">
                  {lang === 'ar' ? `عرض الأطباق أو الكورسات المعزولة لموقعك (${isolatedProducts.length} منتجات)` : `Manage products mapped directly on your database enclave`}
                </p>
              </div>

              <button
                onClick={() => setShowAddProductModal(true)}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-lg flex items-center gap-1 cursor-pointer transition-all"
                id="addItem-button"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'إضافة طبق/خدمة' : 'Add Item'}</span>
              </button>
            </div>

            {/* List current products */}
            <div className="divide-y divide-zinc-900">
              {isolatedProducts.length === 0 ? (
                <div className="p-10 text-center text-zinc-500 text-xs">
                  {lang === 'ar' ? 'لا توجد منتجات مضافة لهذا الموقع حتى الآن. انقر على الزر بالأعلى لإضافة منتجك الأول!' : 'No custom products added for this isolation partition yet.'}
                </div>
              ) : (
                isolatedProducts.map((prod) => (
                  <div key={prod.id} className="p-4 flex justify-between items-center hover:bg-zinc-900/15 transition-all text-right">
                    
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-zinc-950 flex items-center justify-center text-xl border border-zinc-900">
                        {prod.image}
                      </span>
                      <div>
                        <span className="text-white font-bold block text-sm">{lang === 'ar' ? prod.name : prod.nameEn}</span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-[10px] text-indigo-400 font-bold bg-indigo-500/5 border border-indigo-500/10 px-1.5 py-0.2 rounded">
                            {prod.category}
                          </span>
                          <span className="text-zinc-640 text-[10px] font-mono font-bold text-[#25D366]">${prod.price}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      
                      {/* Availability switcher */}
                      <button
                        onClick={() => toggleAvailability(prod.id)}
                        className={`px-3 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                          prod.isAvailable 
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                            : 'bg-zinc-800 text-zinc-500'
                        }`}
                      >
                        {prod.isAvailable ? (lang === 'ar' ? 'متوفر' : 'In stock') : (lang === 'ar' ? 'غير متوفر' : 'Out')}
                      </button>

                      <button
                        onClick={() => handleDeleteProduct(prod.id)}
                        className="p-1.5 rounded-lg bg-zinc-950 hover:bg-rose-950/20 border border-zinc-900 text-zinc-500 hover:text-rose-500 cursor-pointer transition-all"
                        id={`delete-prod-${prod.id}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                    </div>

                  </div>
                ))
              )}
            </div>

          </div>

          {/* ACTIVE CLIENT RESERVATION PIPELINE */}
          <div className="glass-panel rounded-2xl border-zinc-900">
            <div className="p-5 border-b border-zinc-900 text-right">
              <h3 className="text-base font-bold text-white">{lang === 'ar' ? 'طلبات التوصيل وحجوزات الزبائن المستلمة' : 'Reservations & Callbacks'}</h3>
              <p className="text-xs text-zinc-500">{lang === 'ar' ? 'معالجة وتأكيد الطلبات القادمة من زبائن موقعك الإلكتروني' : 'Process client reservations live'}</p>
            </div>

            <div className="divide-y divide-zinc-900 text-right">
              {isolatedOrders.length === 0 ? (
                <div className="p-10 text-center text-zinc-500 text-xs">
                  {lang === 'ar' ? 'أمور جيدة! لا توجد طلبات معلقة تحت الفهرس حالياً.' : 'Optimal! Clean queue with zero waiting tasks.'}
                </div>
              ) : (
                isolatedOrders.map((ord) => (
                  <div key={ord.id} className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-right">
                    
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-bold text-xs">{ord.customerName}</span>
                        <span className="text-[10px] text-zinc-500 font-mono tracking-wider">{ord.customerPhone}</span>
                        <span className={`px-2 py-0.2 rounded text-[9px] uppercase font-bold ${
                          ord.type === 'order' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-pink-500/10 text-pink-400'
                        }`}>
                          {ord.type === 'order' ? (lang === 'ar' ? 'طلب شراء' : 'order') : (lang === 'ar' ? 'حجز طاولة' : 'booking')}
                        </span>
                      </div>

                      <p className="text-[11px] text-zinc-400 font-medium leading-relaxed mt-1.5">
                        {lang === 'ar' ? ord.details : ord.detailsEn}
                      </p>

                      <div className="flex items-center gap-2 mt-2 text-[10px] text-zinc-500 font-mono">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{ord.date}</span>
                      </div>
                    </div>

                    {/* Order status controls */}
                    <div className="flex items-center gap-2 self-end sm:self-center">
                      {ord.status === 'pending' ? (
                        <div className="flex gap-1">
                          <button
                            onClick={() => updateOrderStatus(ord.id, 'cancelled')}
                            className="px-2.5 py-1 text-[10px] bg-zinc-900 hover:bg-rose-950/20 text-rose-500 font-bold rounded cursor-pointer border border-zinc-800"
                          >
                            {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                          </button>
                          <button
                            onClick={() => updateOrderStatus(ord.id, 'completed')}
                            className="px-2.5 py-1 text-[10px] bg-[#25D366] hover:bg-emerald-600 text-white font-bold rounded cursor-pointer"
                          >
                            {lang === 'ar' ? 'تأكيد الطلب' : 'Complete'}
                          </button>
                        </div>
                      ) : (
                        <span className={`text-[10px] font-bold ${ord.status === 'completed' ? 'text-emerald-400' : 'text-zinc-500'}`}>
                          ● {ord.status === 'completed' ? (lang === 'ar' ? 'تم التوصيل' : 'Finished') : (lang === 'ar' ? 'ملغى' : 'Cancelled')}
                        </span>
                      )}
                    </div>

                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* LEFT COLUMN: Site Core Settings */}
        <div className="lg:col-span-4">
          <div className="glass-panel rounded-2xl p-5 border-zinc-900 text-right">
            
            <h3 className="text-sm font-bold text-white mb-4 border-b border-zinc-900 pb-2.5 flex items-center gap-1.5">
              <LayoutGrid className="w-4 h-4 text-indigo-400" />
              <span>{lang === 'ar' ? 'إعدادات هوية الموقع الإلكتروني' : 'Site Branding Profiles'}</span>
            </h3>

            {saveSuccess && (
              <div className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400">
                {lang === 'ar' ? '✅ تم حفظ التحديثات ومزامنة الخادم بنجاح.' : '✅ Profile assets updated across nodes.'}
              </div>
            )}

            <form onSubmit={handleSaveSettings} className="space-y-4 text-right">
              
              <div>
                <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'اسم الكيان التجاري الفعلي' : 'Brand Name'}</label>
                <input
                  type="text"
                  value={tenantName}
                  onChange={(e) => setTenantName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-900 focus:border-indigo-505 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'أوقات الدوام والعمل اليومي' : 'Operating Hours'}</label>
                <input
                  type="text"
                  value={businessHours}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="12:00 PM - 12:00 AM"
                  className="w-full bg-zinc-950 border border-zinc-900 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'عنوان الكيان / المقر' : 'Physical Address'}</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-900 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'رقم الهاتف المباشر للاتصال' : 'Support Phone'}</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-900 rounded-xl px-3 py-2 text-xs text-white font-mono text-left"
                />
              </div>

              <div>
                <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'محتوى الوصف للأرشفة ومطوري SEO' : 'SEO Metadata Tag'}</label>
                <textarea
                  rows={3}
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-900 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold text-white cursor-pointer transition-all flex items-center justify-center gap-1.5"
                  id="client-save-btn"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'حفظ هوية الموقع ومزامنة التغييرات' : 'Save Profiles & Sync'}</span>
                </button>
              </div>

            </form>

          </div>
        </div>

      </div>

      {/* ADD INVENTORY ITEM MODAL */}
      {showAddProductModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 max-w-md w-full text-right shadow-2xl relative">
            <h3 className="text-base font-bold text-white mb-4 border-b border-zinc-900 pb-3 uppercase text-indigo-400">
              💡 {lang === 'ar' ? 'إضافة صنف جديد لقائمة الموقع' : 'Add New Item to Catalog'}
            </h3>

            <form onSubmit={handleAddProduct} className="space-y-4 text-right">
              
              <div>
                <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'اسم الطبق/الخدمة بالعربية *' : 'Item Name Arabic *'}</label>
                <input
                  type="text"
                  required
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  placeholder="مشويات مشكلة"
                  className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-3 py-2.5 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'اسم الطبق/الخدمة بالإنجليزية' : 'Item Name English (Optional)'}</label>
                <input
                  type="text"
                  value={newProdNameEn}
                  onChange={(e) => setNewProdNameEn(e.target.value)}
                  placeholder="Mixed Grills plate"
                  className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-3 py-2.5 text-xs text-white text-left font-mono"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'السعر بالدولار الأمريكي *' : 'Unit Price USD *'}</label>
                  <input
                    type="number"
                    required
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="12"
                    className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-3 py-2.5 text-xs text-white text-left font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'الصنف / الفئة' : 'Category / Class'}</label>
                  <input
                    type="text"
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value)}
                    placeholder="المشويات العائلية"
                    className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-3 py-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'كود تعبيري للمنتج (إيموجي)' : 'Emoji Tag'}</label>
                  <input
                    type="text"
                    value={newProdEmoji}
                    onChange={(e) => setNewProdEmoji(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-3 py-2.5 text-xs text-white text-center"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'وصف تفصيلي للمنتج' : 'Description details'}</label>
                <textarea
                  rows={2}
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  placeholder="شاورما لحم عراقية فاخرة..."
                  className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-3 py-2.5 text-xs text-white"
                />
              </div>

              <div className="flex gap-2 justify-end pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddProductModal(false)}
                  className="px-4 py-2 bg-zinc-900 text-zinc-400 text-xs rounded-xl"
                >
                  {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold"
                >
                  {lang === 'ar' ? 'تثبيت بالمنيو' : 'Add to Catalog'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
