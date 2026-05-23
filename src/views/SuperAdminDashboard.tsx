import React, { useState, useEffect, Dispatch, SetStateAction } from 'react';
import { 
  Tenant, SystemLog, SupportMessage, FeatureFlags, Plan 
} from '../types';
import { PLANS } from '../data/initialData';
import { 
  Server, Database, Plus, RefreshCw, Radio, Settings, Shield, Trash2, 
  Ban, CheckCircle, Activity, MessageSquare, Terminal, AlertTriangle, Play 
} from 'lucide-react';

interface SuperAdminDashboardProps {
  lang: 'ar' | 'en';
  tenants: Tenant[];
  setTenants: Dispatch<SetStateAction<Tenant[]>>;
  systemLogs: SystemLog[];
  setSystemLogs: Dispatch<SetStateAction<SystemLog[]>>;
  supportMessages: SupportMessage[];
  setSupportMessages: Dispatch<SetStateAction<SupportMessage[]>>;
  featureFlags: FeatureFlags;
  setFeatureFlags: (flags: FeatureFlags) => void;
}

export default function SuperAdminDashboard({
  lang,
  tenants,
  setTenants,
  systemLogs,
  setSystemLogs,
  supportMessages,
  setSupportMessages,
  featureFlags,
  setFeatureFlags
}: SuperAdminDashboardProps) {
  
  // Real-time server resource simulator (ticks CPU & Memory values)
  const [cpu, setCpu] = useState(4.2);
  const [ram, setRam] = useState(1.83);
  const [bandwidth, setBandwidth] = useState(24.5);
  const [currentTime, setCurrentTime] = useState('2026-05-23 05:36:32');

  // Terminal active console input
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalOutputs, setTerminalOutputs] = useState<string[]>([
    'NILO DASH Super Terminal [Version 2.4.120]',
    '(c) 2026 NILO Cloud Systems. Isolated sandbox active.',
    'Type "help", "db-status", "flush-cache", or "backup" to issue host routines.'
  ]);

  // Filter logs status
  const [logCategoryFilter, setLogCategoryFilter] = useState<string>('all');

  // Adding Tenant form state
  const [newTenantName, setNewTenantName] = useState('');
  const [newSubdomain, setNewSubdomain] = useState('');
  const [newTenantPlan, setNewTenantPlan] = useState<'basic' | 'pro' | 'advanced' | 'yearly'>('pro');
  const [newTenantType, setNewTenantType] = useState<'restaurant' | 'cafe' | 'company' | 'institution'>('restaurant');
  const [newTenantCustomDomain, setNewTenantCustomDomain] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // reply modal
  const [activeMessageId, setActiveMessageId] = useState<string | null>(null);
  const [simulatedReplyMsg, setSimulatedReplyMsg] = useState('');

  // Tipping metric generator
  useEffect(() => {
    const timer = setInterval(() => {
      setCpu(parseFloat((Math.random() * 8 + 2).toFixed(1)));
      setRam(parseFloat((Math.random() * 0.15 + 1.8).toFixed(2)));
      setBandwidth(prev => parseFloat((prev + Math.random() * 0.2 - 0.1).toFixed(2)));
      
      const now = new Date();
      setCurrentTime(now.toISOString().replace('T', ' ').substring(0, 19));
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // System Log addition helper
  const addSysLog = (msg: string, category: 'server' | 'database' | 'auth' | 'tenant' | 'whatsapp', type: 'info' | 'success' | 'warning' | 'error') => {
    const fresh: SystemLog = {
      id: 'log-' + Date.now(),
      timestamp: new Date().toISOString().replace('T', ' ').substring(11, 19),
      category,
      type,
      message: msg,
      messageEn: msg
    };
    setSystemLogs(prev => [fresh, ...prev]);
  };

  // Add Tenant Logic
  const handleCreateTenant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTenantName || !newSubdomain) return;

    // Pick random colors and logos based on type
    const emojis = { restaurant: '🍽️', cafe: '☕', company: '🏢', institution: '🏛️' };
    const colors = { restaurant: '#E11D48', cafe: '#D97706', company: '#2563EB', institution: '#059669' };

    const freshTenant: Tenant = {
      id: 't-' + Date.now(),
      name: newTenantName,
      arabicName: newTenantName,
      type: newTenantType,
      subdomain: newSubdomain.toLowerCase().trim(),
      customDomain: newTenantCustomDomain.toLowerCase().trim(),
      logo: emojis[newTenantType],
      primaryColor: colors[newTenantType],
      planId: newTenantPlan,
      status: 'active',
      createdAt: new Date().toISOString().substring(0, 10),
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().substring(0, 10),
      visitorsCount: 0,
      storageUsed: 0.1,
      ordersCount: 0,
      adminEmail: `admin@${newSubdomain}.nilodash.com`,
      businessHours: '9:00 AM - 10:00 PM',
      address: 'العراق، بغداد',
      phone: '+964 780 000 0000',
      whatsappNumber: '+964 783 909 4156',
      seoDescription: `${newTenantName} - أحدث المواقع والحلول المدعومة من NILO DASH`,
      featuresEnabled: {
        aiTools: newTenantPlan === 'advanced' || newTenantPlan === 'yearly',
        customDomain: newTenantPlan !== 'basic',
        paymentIntegration: newTenantPlan !== 'basic',
        whatsappNotifications: newTenantPlan !== 'basic',
        bookingSystem: true,
        analytics: true
      }
    };

    setTenants(prev => [...prev, freshTenant]);
    addSysLog(`تم التثبيت وإصدار حاوية مستأجر جديدة لقاعدة "${newTenantName}" بنجاح.`, 'tenant', 'success');
    
    // reset form
    setNewTenantName('');
    setNewSubdomain('');
    setNewTenantCustomDomain('');
    setShowAddModal(false);
  };

  // Toggle tenant status (Active, Suspended, Outstanding)
  const toggleTenantStatus = (id: string, current: 'active' | 'suspended' | 'outstanding') => {
    const nextStatus: 'active' | 'suspended' | 'outstanding' = current === 'active' ? 'suspended' : 'active';
    setTenants(prev => prev.map(t => t.id === id ? { ...t, status: nextStatus } : t));
    
    const target = tenants.find(t => t.id === id);
    if (target) {
      addSysLog(`تغيير حالة المستأجر [${target.name}] إلى ${nextStatus === 'suspended' ? '🚫 معلق' : '✅ نشط'}.`, 'tenant', 'warning');
    }
  };

  const deleteTenant = (id: string) => {
    const target = tenants.find(t => t.id === id);
    if (!target) return;
    if (confirm(lang === 'ar' ? `هل أنت متأكد من رغبتك بحذف مستودع "${target.name}" بالكامل؟ لا يمكن التراجع.` : `Are you sure you want to completely erase the client partition "${target.name}"?`)) {
      setTenants(prev => prev.filter(t => t.id !== id));
      addSysLog(`تم تدمير كامل ملفات ومستودعات المستأجر [${target.name}] من السيرفر.`, 'tenant', 'error');
    }
  };

  // Handle support message replies
  const handleReplyMessage = (id: string) => {
    if (!simulatedReplyMsg) return;
    
    setSupportMessages(prev => prev.map(m => m.id === id ? { ...m, status: 'replied' } : m));
    addSysLog(`تم دفع رسالة واتساب آلية محملة للرقم المعرّف للعميل بنجاح.`, 'whatsapp', 'success');
    
    setTerminalOutputs(prev => [
      ...prev,
      `[WHATSAPP-GATEWAY] Outbound SMS dispatched to remote number.`
    ]);
    
    setSimulatedReplyMsg('');
    setActiveMessageId(null);
  };

  // Terminal actions simulator
  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput) return;

    const cmd = terminalInput.trim().toLowerCase();
    let reply = `Command not recognized. Type "help" for instructions.`;

    if (cmd === 'help') {
      reply = `Available tools: help, db-status, flush-cache, backup, sync-whatsapp, test-ping`;
    } else if (cmd === 'db-status') {
      reply = `DATABASE HEALTH: OPTIMAL. Spanned schemas: ${tenants.length}. Latency: 4ms. Connected nodes: true.`;
    } else if (cmd === 'flush-cache') {
      reply = `CACHE FLUSH: Success. Erased 412.3 MB server cache allocations.`;
      addSysLog('تم تفريغ ذاكرة السيرفر المؤقتة بنجاح بطلب من المطور.', 'server', 'info');
    } else if (cmd === 'backup') {
      reply = `COLD STORAGE SNAPSHOT CREATED: Backup successfully dispatched to Cloud R2. 129 MB compressed archive.`;
      addSysLog('تم إجراء نسخ احتياطي فوري يدوي للمستودعات السحابية.', 'database', 'success');
    } else if (cmd === 'sync-whatsapp') {
      reply = `WHATSAPP GATEWAY SYNC: Connection re-established on port 3000. Signal status: excellent.`;
      addSysLog('إعادة مزامنة بوابة إرسال الواتساب المتكاملة.', 'whatsapp', 'success');
    } else if (cmd === 'test-ping') {
      reply = `PING HOST SUCCESS: 31ms to Baghdad central exchange.`;
    }

    setTerminalOutputs(prev => [...prev, `nilo-dash@host:~$ ${terminalInput}`, `> ${reply}`]);
    setTerminalInput('');
  };

  // Calculations for Admin Overview Cards
  const totalMonthlyIncome = tenants.reduce((acc, t) => {
    const fee = t.planId === 'basic' ? 69 : t.planId === 'pro' ? 99 : t.planId === 'advanced' ? 199 : 166.5; 
    return acc + (t.status === 'active' ? fee : 0);
  }, 0);

  const totalVisitors = tenants.reduce((acc, t) => acc + t.visitorsCount, 0);
  const totalStorage = tenants.reduce((acc, t) => acc + t.storageUsed, 0);

  const filteredLogs = systemLogs.filter(log => logCategoryFilter === 'all' || log.category === logCategoryFilter);

  return (
    <div 
      className="pt-4 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-right"
      id="super-admin-view"
      style={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}
    >
      
      {/* Dev Header Badge */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-5 border-b border-zinc-900 gap-4 mb-8">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-indigo-400 font-bold uppercase select-none">
            {lang === 'ar' ? '🪐 لوحة التحكم الخارقة للمطور | SUPER ADMIN CONTROL ROOM' : '🪐 SYSTEM OVERSEER MODULE'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            {lang === 'ar' ? 'إدارة المنصة والبنى التحتية' : 'NILO DASH Command Core'}
          </h1>
        </div>

        {/* Real-time status heartbeat */}
        <div className="flex items-center gap-3 bg-zinc-950 px-4 py-2 rounded-xl border border-zinc-900 font-mono text-xs">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
          <span className="text-zinc-400">STATUS:</span>
          <span className="text-emerald-400 font-bold tracking-wider">SECURE & RUNNING</span>
        </div>
      </div>

      {/* METRICS METRICS (Server Stat Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10 text-right">
        
        {/* Metric 1: Income */}
        <div className="glass-panel rounded-2xl p-5 border-zinc-900">
          <span className="text-[10px] text-zinc-500 font-bold block uppercase">{lang === 'ar' ? 'الدخل الشهري المتكرر الخاضع لعزل' : 'MONTHLY RECURRING REVENUE'}</span>
          <div className="flex items-baseline gap-1 mt-2 mb-1 text-white">
            <span className="text-3xl font-extrabold text-emerald-400">${totalMonthlyIncome.toLocaleString()}</span>
            <span className="text-xs text-zinc-500">/ {lang === 'ar' ? 'شهرياً' : 'mo'}</span>
          </div>
          <p className="text-xs text-zinc-500 font-medium">
            {lang === 'ar' ? `مستخلص من ${tenants.length} مستأجرين نشطين حالياً` : `Extract from ${tenants.length} active tenant slots`}
          </p>
        </div>

        {/* Metric 2: Server Host CPU Use */}
        <div className="glass-panel rounded-2xl p-5 border-zinc-900">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] text-zinc-500 font-bold uppercase">{lang === 'ar' ? 'استهلاك معالج الخادم' : 'SERVER HOST CPU WORK'}</span>
            <span className="text-xs text-indigo-400 font-mono font-bold animate-pulse">{cpu}%</span>
          </div>
          
          {/* Custom SVG line-chart/progress bar */}
          <div className="w-full bg-zinc-950 rounded-full h-2 overflow-hidden mt-3 mb-2.5 border border-zinc-900">
            <div className="bg-indigo-500 h-full transition-all duration-1000" style={{ width: `${Math.min(cpu * 5, 100)}%` }}></div>
          </div>
          <p className="text-[10px] text-zinc-600 font-mono">
            {lang === 'ar' ? 'معمارية مستعارة دقيقة Intel vCPU' : 'Hyperisolated micro-core allocation'}
          </p>
        </div>

        {/* Metric 3: Memory */}
        <div className="glass-panel rounded-2xl p-5 border-zinc-900">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] text-zinc-500 font-bold uppercase">{lang === 'ar' ? 'الذاكرة المؤقتة للشبكة' : 'ALLOCATED SERVICE RAM'}</span>
            <span className="text-xs text-indigo-400 font-mono font-bold">{ram} GB</span>
          </div>
          <div className="w-full bg-zinc-950 rounded-full h-2 overflow-hidden mt-3 mb-2.5 border border-zinc-900">
            <div className="bg-indigo-500 h-full transition-all duration-1000" style={{ width: `${(ram / 8) * 100}%` }}></div>
          </div>
          <p className="text-[10px] text-zinc-600 font-mono">
            {lang === 'ar' ? 'المستهلك من إجمالي 8 GB المتاحة' : 'RAM cluster optimal usage index'}
          </p>
        </div>

        {/* Metric 4: Cloud Traffic aggregated */}
        <div className="glass-panel rounded-2xl p-5 border-zinc-900">
          <span className="text-[10px] text-zinc-500 font-bold block uppercase">{lang === 'ar' ? 'إجمالي حزمة تدفق الزوار السنوية' : 'ESTIMATED TOTAL VISITORS'}</span>
          <div className="text-white text-3xl font-extrabold mt-2 mb-1">
            {totalVisitors.toLocaleString()} <span className="text-xs text-zinc-500 font-medium">زائر</span>
          </div>
          <p className="text-[10px] text-zinc-500 font-medium">
            {lang === 'ar' ? `مساحة استهلاك القرص: ${totalStorage.toFixed(1)} GB` : `Aggregate storage quota: ${totalStorage.toFixed(1)} GB`}
          </p>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
        
        {/* MAIN PANEL COLUMN: Tenant Tables */}
        <div className="lg:col-span-8 space-y-8">
          
          <div className="glass-panel rounded-2xl overflow-hidden border-zinc-900">
            
            {/* Header of Tenant isolated table */}
            <div className="p-5 border-b border-zinc-900 flex justify-between items-center">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-1.5 font-sans">
                  <Database className="w-4 h-4 text-indigo-500" />
                  <span>{lang === 'ar' ? 'إدارة وجدولة مستودعات المستأجرين (Tenants)' : 'Active Tenant Partitions'}</span>
                </h3>
                <p className="text-xs text-zinc-500 font-medium">{lang === 'ar' ? 'التحكم بنطاقات وشروحات الكيانات المعزولة' : 'Configure localized network endpoints and DNS records'}</p>
              </div>

              <button 
                onClick={() => setShowAddModal(true)}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-lg flex items-center gap-1 cursor-pointer transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'إضافة مستأجر جديد' : 'Provision Tenant'}</span>
              </button>
            </div>

            {/* List Table */}
            <div className="overflow-x-auto text-right">
              <table className="w-full text-right text-xs border-collapse">
                <thead>
                  <tr className="bg-zinc-950 text-zinc-400 border-b border-zinc-900/80">
                    <th className="p-4 font-bold">{lang === 'ar' ? 'المستأجر / الموقع' : 'Tenant / Icon'}</th>
                    <th className="p-4 font-bold">{lang === 'ar' ? 'الباقة والاشتراك' : 'Plan / Tier'}</th>
                    <th className="p-4 font-bold">{lang === 'ar' ? 'النطاق المخصص' : 'Custom Host'}</th>
                    <th className="p-4 font-bold">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
                    <th className="p-4 font-bold">{lang === 'ar' ? 'أداء الزوار' : 'Visitors'}</th>
                    <th className="p-4 font-bold text-center">{lang === 'ar' ? 'إجراءات السيرفر' : 'System Guard'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900/60">
                  {tenants.map((t) => (
                    <tr key={t.id} className="hover:bg-zinc-900/20 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-sm border border-zinc-850">
                            {t.logo}
                          </span>
                          <div>
                            <span className="text-white font-bold block">{t.name}</span>
                            <span className="text-[10px] text-zinc-500 font-mono">{t.subdomain}.nilodash.com</span>
                          </div>
                        </div>
                      </td>

                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                          t.planId === 'pro' 
                            ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
                            : t.planId === 'yearly'
                            ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                            : t.planId === 'advanced'
                            ? 'bg-violet-500/10 text-violet-400 border border-violet-500/20'
                            : 'bg-zinc-800 text-zinc-400'
                        }`}>
                          {t.planId.toUpperCase()}
                        </span>
                      </td>

                      <td className="p-4 font-mono font-semibold text-zinc-400">
                        {t.customDomain || <span className="text-zinc-650 opacity-50">---</span>}
                      </td>

                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          t.status === 'active' 
                            ? 'bg-emerald-500/10 text-emerald-400' 
                            : 'bg-rose-500/10 text-rose-400'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${t.status === 'active' ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></span>
                          {t.status === 'active' ? (lang === 'ar' ? 'نشط' : 'Active') : (lang === 'ar' ? 'معلق' : 'Suspended')}
                        </span>
                      </td>

                      <td className="p-4 font-mono">
                        <div>
                          <span className="text-zinc-300 font-bold block">{t.visitorsCount.toLocaleString()}</span>
                          <span className="text-[9px] text-zinc-500 block">{t.storageUsed} GB {lang === 'ar' ? 'ديسك' : 'Disk'}</span>
                        </div>
                      </td>

                      <td className="p-4 text-center">
                        <div className="flex justify-center items-center gap-1.5">
                          <button
                            onClick={() => toggleTenantStatus(t.id, t.status)}
                            className="p-1.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
                            title={t.status === 'active' ? 'تعليق المستند' : 'إعادة التفعيل'}
                          >
                            <Ban className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteTenant(t.id)}
                            className="p-1.5 rounded bg-zinc-900 border border-zinc-800 text-rose-500 hover:bg-rose-950/20 cursor-pointer"
                            title="تدمير السجل"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

          {/* LOGS TERMINAL (Developer prompt) */}
          <div className="glass-panel rounded-2xl overflow-hidden border-zinc-900" id="terminal-dashboard-wrapper">
            
            <div className="p-4 bg-zinc-950 border-b border-zinc-900 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-indigo-400 animate-pulse" />
                <span className="text-xs font-bold text-white font-mono">NILO HOST CONTROLLER SHELL</span>
              </div>

              {/* Log filter buttons */}
              <div className="flex gap-1">
                {['all', 'server', 'database', 'tenant', 'whatsapp'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setLogCategoryFilter(cat)}
                    className={`px-2 py-1 rounded text-[9px] font-mono cursor-pointer transition-all ${
                      logCategoryFilter === cat 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300 border border-zinc-850'
                    }`}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Live Terminal Outputs */}
            <div className="bg-black p-4 font-mono text-[11px] text-zinc-300 space-y-1.5 min-h-36 max-h-52 overflow-y-auto border-b border-zinc-900/80 text-left">
              {terminalOutputs.map((out, idx) => (
                <div key={idx} className={out.startsWith('>') ? 'text-indigo-400 pl-4' : 'text-zinc-400'}>
                  {out}
                </div>
              ))}
            </div>

            {/* Terminal input form */}
            <form onSubmit={handleTerminalSubmit} className="flex bg-zinc-950 p-2">
              <span className="text-zinc-500 text-[11px] font-mono p-1 select-none font-bold">nilo-dash@host:~$</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="type 'db-status', 'backup', 'flush-cache'... press ENTER"
                className="w-full bg-transparent border-none text-[11px] text-white focus:outline-none focus:ring-0 px-2 font-mono"
              />
              <button type="submit" className="px-3.5 py-1 bg-indigo-600 text-white font-mono text-[9px] rounded-md hover:bg-indigo-500 font-bold">
                ENTER
              </button>
            </form>

            {/* System Logs List */}
            <div className="max-h-48 overflow-y-auto text-xs divide-y divide-zinc-900">
              {filteredLogs.slice(0, 8).map((log) => (
                <div key={log.id} className="p-3 hover:bg-zinc-900/10 flex justify-between items-center text-right">
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      log.type === 'success' ? 'bg-emerald-500' : log.type === 'warning' ? 'bg-amber-500' : 'bg-indigo-500'
                    }`}></span>
                    <span className="text-[10px] text-zinc-500 font-mono">[{log.category.toUpperCase()}]</span>
                    <span className="text-zinc-300 font-medium">{log.message}</span>
                  </div>
                  <span className="text-[10px] text-zinc-600 font-mono tracking-wider">{log.timestamp}</span>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* SIDE COLUMN: Feature Flags & Support Message Hub */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* FEATURE FLAGS */}
          <div className="glass-panel rounded-2xl p-5 border-zinc-900">
            <h3 className="text-sm font-bold text-white mb-4 border-b border-zinc-900 pb-2.5 flex items-center gap-1.5">
              <Settings className="w-4 h-4 text-indigo-400" />
              <span>{lang === 'ar' ? 'رافع ميزات النظام (Feature Flags)' : 'Global Feature Toggle'}</span>
            </h3>

            <div className="space-y-4">
              
              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <span className="text-xs text-white font-semibold block">{lang === 'ar' ? 'تفعيل ميزات الذكاء الاصطناعي (AI)' : 'Deploy AI Tools Integration'}</span>
                  <span className="text-[10px] text-zinc-500 block">{lang === 'ar' ? 'تمكين مولد المحتوى والمنيو التلقائي' : 'Power model creators on server'}</span>
                </div>
                <input
                  type="checkbox"
                  checked={featureFlags.enableAiAssistant}
                  onChange={(e) => {
                    setFeatureFlags({ ...featureFlags, enableAiAssistant: e.target.checked });
                    addSysLog(`تغيير حالة كفاءة أدوات الذكاء الاصطناعي إلى ${e.target.checked ? 'نشط' : 'معطل'}.`, 'server', 'info');
                  }}
                  className="w-4 h-4 rounded border-zinc-800 bg-zinc-900 text-indigo-600 focus:ring-0"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <span className="text-xs text-white font-semibold block">{lang === 'ar' ? 'بوابة إرسال الواتساب الدورية' : 'Enable WhatsApp Gateway'}</span>
                  <span className="text-[10px] text-zinc-500 block">{lang === 'ar' ? 'توصيل إشعارات الزبائن والفوترة' : 'Dispatch automatic notification alerts'}</span>
                </div>
                <input
                  type="checkbox"
                  checked={featureFlags.enableWhatsAppGateway}
                  onChange={(e) => {
                    setFeatureFlags({ ...featureFlags, enableWhatsAppGateway: e.target.checked });
                    addSysLog(`توجيه بوابة الواتساب الخارجية إلى حالة المزامنة: ${e.target.checked ? 'مفعل' : 'معطل'}`, 'whatsapp', 'info');
                  }}
                  className="w-4 h-4 rounded border-zinc-800 bg-zinc-900 text-indigo-600 focus:ring-0"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <span className="text-xs text-white font-semibold block">{lang === 'ar' ? 'النسخ الاحتياطي اليومي' : 'Daily System Backups'}</span>
                  <span className="text-[10px] text-zinc-500 block">{lang === 'ar' ? 'أتمتة الأرشفة لمدى الحياة' : 'Execute hot compressed snapshots hourly'}</span>
                </div>
                <input
                  type="checkbox"
                  checked={featureFlags.enableDailyBackups}
                  onChange={(e) => {
                    setFeatureFlags({ ...featureFlags, enableDailyBackups: e.target.checked });
                    addSysLog(`تم تعديل جدول جرد النسخ الاحتياطية.`, 'database', 'info');
                  }}
                  className="w-4 h-4 rounded border-zinc-800 bg-zinc-900 text-indigo-600 focus:ring-0"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <span className="text-xs text-rose-400 font-bold block">{lang === 'ar' ? 'وضع الصيانة الشامل' : 'System Maintenance Mode'}</span>
                  <span className="text-[10px] text-zinc-500 block">{lang === 'ar' ? 'قفل الخادم على لوحة المطور فقط' : 'Restrict router connections to Super User'}</span>
                </div>
                <input
                  type="checkbox"
                  checked={featureFlags.maintenanceMode}
                  onChange={(e) => {
                    setFeatureFlags({ ...featureFlags, maintenanceMode: e.target.checked });
                    addSysLog(`قفل الخادم العام لأغراض الصيانة الهيكلية!`, 'server', 'error');
                  }}
                  className="w-4 h-4 rounded border-zinc-800 bg-zinc-900 text-indigo-600 focus:ring-0"
                />
              </label>

            </div>
          </div>

          {/* SUPPORT MESSAGES HUB (Required WhatsApp support queues) */}
          <div className="glass-panel rounded-2xl p-5 border-zinc-900">
            <h3 className="text-sm font-bold text-white mb-4 border-b border-zinc-900 pb-2.5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-indigo-400" />
                <span>{lang === 'ar' ? 'إجمالي رسائل الواتساب الواردة' : 'Support Tickets Queue'}</span>
              </div>
              <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2.5 py-0.5 rounded border border-indigo-500/20 font-mono font-bold">
                {supportMessages.filter(m => m.status === 'unread').length} UNREAD
              </span>
            </h3>

            <div className="space-y-4">
              {supportMessages.map((msg) => (
                <div 
                  key={msg.id}
                  className={`p-3.5 rounded-xl border transition-all text-right ${
                    msg.status === 'unread' 
                      ? 'bg-indigo-950/20 border-indigo-500/20 shadow-md' 
                      : 'bg-zinc-950/40 border-zinc-900'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-white font-bold text-xs">{msg.callerName}</span>
                    <span className="text-[9px] text-[#25D366] font-mono font-bold tracking-wider">{msg.phone}</span>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed font-semibold mb-3">
                    {msg.msg}
                  </p>

                  <div className="flex justify-between items-center border-t border-zinc-900/60 pt-2.5 text-[10px]">
                    <span className="text-zinc-600 font-mono">{msg.timestamp}</span>
                    
                    {msg.status === 'unread' ? (
                      <button
                        onClick={() => setActiveMessageId(msg.id)}
                        className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-md cursor-pointer"
                      >
                        {lang === 'ar' ? 'رد وإرسال واتساب' : 'Reply Now'}
                      </button>
                    ) : (
                      <span className="text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" />
                        {lang === 'ar' ? 'تم الرد' : 'Replied'}
                      </span>
                    )}
                  </div>

                  {/* Expanding mini reply panel */}
                  {activeMessageId === msg.id && (
                    <div className="mt-3 pt-3 border-t border-indigo-500/10 space-y-2">
                      <textarea
                        value={simulatedReplyMsg}
                        onChange={(e) => setSimulatedReplyMsg(e.target.value)}
                        placeholder="أهلاً بك، تم تفعيل طلب الاشتراك الخاص بك بنجاح..."
                        rows={2}
                        className="w-full bg-zinc-950 border border-zinc-800 text-xs text-white p-2 focus:ring-0 focus:outline-none rounded-lg"
                      />
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => setActiveMessageId(null)}
                          className="px-2.5 py-1 text-[10px] bg-zinc-900 text-zinc-400 hover:bg-zinc-850 rounded"
                        >
                          {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                        </button>
                        <button
                          onClick={() => handleReplyMessage(msg.id)}
                          className="px-3 py-1 text-[10px] bg-[#25D366] text-white font-bold rounded"
                        >
                          {lang === 'ar' ? 'إرسال الرسالة' : 'Send'}
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* PROVISIONING ADD MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-right shadow-2xl relative">
            <h3 className="text-lg font-bold text-white mb-4 border-b border-zinc-900 pb-3 flex items-center gap-1.5 font-mono text-indigo-400">
              <span>⚙️</span> PROVISION NEW SYSTEM TENANT
            </h3>

            <form onSubmit={handleCreateTenant} className="space-y-4 text-right">
              
              <div>
                <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'اسم الكيان المحترف (المطعم أو الشركة) *' : 'Tenant Registry Name *'}</label>
                <input
                  type="text"
                  required
                  value={newTenantName}
                  onChange={(e) => {
                    setNewTenantName(e.target.value);
                    // Autofills subdomain slug from Arabic representation or simple slug guess
                    if (!newSubdomain) {
                      setNewSubdomain(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''));
                    }
                  }}
                  placeholder="مطعم الكربلائي الملكي"
                  className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'النطاق الفرعي المطلوب' : 'Subdomain Slug'}</label>
                  <div className="flex items-center bg-zinc-900 border border-zinc-850 rounded-xl p-1.5">
                    <input
                      type="text"
                      required
                      value={newSubdomain}
                      onChange={(e) => setNewSubdomain(e.target.value)}
                      placeholder="karbalai-royal"
                      className="w-full bg-transparent border-none text-xs text-white focus:outline-none focus:ring-0 text-left font-mono"
                    />
                    <span className="text-zinc-600 text-[10px] font-mono px-2 select-none">.nilodash.com</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'الدومين المخصص (اختياري)' : 'Custom Domain (Optional)'}</label>
                  <input
                    type="text"
                    value={newTenantCustomDomain}
                    onChange={(e) => setNewTenantCustomDomain(e.target.value)}
                    placeholder="karbalairoyal.com"
                    className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-4 py-3 text-xs text-white text-left font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'نوع النشاط والقالبي' : 'Activity Type Template'}</label>
                  <select
                    value={newTenantType}
                    onChange={(e: any) => setNewTenantType(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-850 text-xs text-white rounded-xl px-4 py-2.5"
                  >
                    <option value="restaurant">🍽️ {lang === 'ar' ? 'مطعم - منيو وحجوزات مميزة' : 'Restaurant'}</option>
                    <option value="cafe">☕ {lang === 'ar' ? 'كافيه - كيو آر كود تفاعلي' : 'Specialty Cafe'}</option>
                    <option value="company">🏢 {lang === 'ar' ? 'شركة برمجية وتجارية - أعمال' : 'Corporate Brand'}</option>
                    <option value="institution">🏛️ {lang === 'ar' ? 'مؤسسة وطنية مستقلة' : 'Institutional Hub'}</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-zinc-500 block mb-1.5 font-bold">{lang === 'ar' ? 'مستوى الاشتراك الممنوح' : 'Subscription Tier'}</label>
                  <select
                    value={newTenantPlan}
                    onChange={(e: any) => setNewTenantPlan(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-850 text-xs text-white rounded-xl px-4 py-2.5"
                  >
                    <option value="basic">🥉 {lang === 'ar' ? 'الأساسية - 69$/شهر' : 'Basic ($69)'}</option>
                    <option value="pro">🥈 {lang === 'ar' ? 'الاحترافية - 99$/شهر ⭐' : 'Professional ($99)'}</option>
                    <option value="advanced">🥇 {lang === 'ar' ? 'المتقدمة - 199$/شهر' : 'Advanced ($199)'}</option>
                    <option value="yearly">💎 {lang === 'ar' ? 'المتقدمة السنوية - 1999$/سنة' : 'Yearly ($1999)'}</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-zinc-900 border border-zinc-850 text-zinc-300 rounded-xl text-xs font-semibold hover:bg-zinc-800 cursor-pointer"
                >
                  {lang === 'ar' ? 'إلغاء الأمر' : 'Abort'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  {lang === 'ar' ? 'حفظ وتثبيت الحاوية' : 'Build Partition Node'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
