import { Tenant, Plan, Product, Order, SystemLog, SupportMessage, FeatureFlags } from '../types';

export const PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'الباقة الأساسية',
    nameEn: 'Basic Plan',
    price: '69$',
    period: 'شهرياً',
    periodEn: 'monthly',
    color: 'border-slate-800 bg-slate-950/40 text-slate-300',
    features: [
      'موقع واحد (1 Tenant)',
      'قالب جاهز للاختيار',
      '5 GB تخزين سحابي',
      'نطاق فرعي (.nilodash.com)',
      'دعم فني مدمج عبر الواتساب',
      'تحليلات أساسية للزوار',
      'شهادة أمان مجانية SSL',
      'حتى 1000 زائر شهرياً'
    ],
    featuresEn: [
      '1 Website (1 Tenant)',
      '1 Pre-built Template',
      '5 GB Storage',
      'Free Subdomain (.nilodash.com)',
      'WhatsApp Support',
      'Basic Analytics',
      'Free SSL Certificate',
      'Up to 1,000 monthly visitors'
    ]
  },
  {
    id: 'pro',
    name: 'الباقة الاحترافية',
    nameEn: 'Professional Plan',
    price: '99$',
    period: 'شهرياً',
    periodEn: 'monthly',
    color: 'border-indigo-500/40 bg-indigo-950/10 text-indigo-100',
    isPopular: true,
    features: [
      'حتى 3 مواقع ويب نشطة',
      'جميع القوالب المتاحة بلغات متعددة',
      '25 GB تخزين سحابي فائق السرعة',
      'نطاق مخصص بالكامل (Custom Domain)',
      'دعم واتساب ذو أولوية فائقة',
      'تحليلات متقدمة وسلوك المستخدمين',
      'تكامل بوابات الدفع (Stripe/Zain Cash)',
      'حتى 10,000 زائر شهرياً',
      'نظام حجوزات وطلبات رقمي متكامل',
      'إزالة العلامة المائية لمنصة NILO DASH'
    ],
    featuresEn: [
      'Up to 3 active sites',
      'All premium templates available',
      '25 GB Ultra-fast Storage',
      'Full Custom Domain',
      'Priority WhatsApp Support',
      'Advanced Analytics & Tracking',
      'Payment Gateway Integration',
      'Up to 10,000 monthly visitors',
      'Integrated Booking & Ordering System',
      'Remove NILO DASH branding'
    ]
  },
  {
    id: 'advanced',
    name: 'الباقة المتقدمة',
    nameEn: 'Advanced Plan',
    price: '199$',
    period: 'شهرياً',
    periodEn: 'monthly',
    color: 'border-violet-500 bg-violet-950/30 text-violet-100',
    features: [
      'عدد مواقع غير محدود',
      'جميع الميزات الحالية والمخصصة مستقبلاً',
      '100 GB تخزين سحابي مخصص',
      'نطاقات متعددة (Multi-Domain)',
      'دعم VIP فني مخصص على مدار الساعة',
      'أدوات ذكاء اصطناعي AI Tools لتوليد المحتوى',
      'واجهة برمجية كاملة API & Webhooks',
      'زوار وتدفق بيانات غير محدود',
      'تقارير أداء دورية واحترافية للعمليات',
      'تكامل تام مع WhatsApp Business API',
      'نسخ احتياطي يومي تلقائي للحماية'
    ],
    featuresEn: [
      'Unlimited Websites',
      'All current and future custom features',
      '100 GB Dedicated Storage',
      'Multi-Domain mapping support',
      '24/7 Dedicated VIP Support',
      'Built-in AI Content Generation tools',
      'Full API Access + Webhooks support',
      'Unlimited traffic and visitors',
      'Professional performance and business reports',
      'WhatsApp Business API integration',
      'Automated daily off-site backups'
    ]
  },
  {
    id: 'yearly',
    name: 'الباقة المتقدمة السنوية',
    nameEn: 'Advanced Yearly',
    price: '1999$',
    period: 'سنوياً',
    periodEn: 'yearly',
    color: 'border-amber-500/50 bg-amber-950/10 text-amber-100',
    features: [
      'كل مميزات الباقة المتقدمة بلا استثناء',
      'خصم سنوي خاص (وفر أكثر من 17٪ أو 389$ سنوياً)',
      'مدير حساب مخصص للدعم والاستشارات',
      'تدريب مجاني مخصص لفريق عملك',
      'الحصول على ميزات الاختبار التجريبية',
      'جلسة استشارية فنية وبنيوية شهرية مجانية',
      'شهادة شراكة رسمية للكيان مع NILO DASH'
    ],
    featuresEn: [
      'All features of the Advanced Plan included',
      'Annual Discount (Save 17% or $389/year)',
      'Dedicated Account Account Manager',
      'Free hands-on staff training',
      'Early access to beta features',
      'Monthly structural/technical consultation',
      'Official Partnership Certificate'
    ]
  }
];

export const INITIAL_TENANTS: Tenant[] = [
  {
    id: 't-sultan',
    name: 'مطعم السلطان للمأكولات الشرقية',
    arabicName: 'مطعم السلطان للمأكولات الشرقية',
    type: 'restaurant',
    subdomain: 'sultan-kitchen',
    customDomain: 'sultan-kitchen.com',
    logo: '🍽️',
    primaryColor: '#E11D48', // rose-600
    planId: 'pro',
    status: 'active',
    createdAt: '2026-01-10',
    expiresAt: '2026-10-10',
    visitorsCount: 8430,
    storageUsed: 14.8,
    ordersCount: 412,
    adminEmail: 'owner@sultan-kitchen.com',
    businessHours: '12:00 PM - 12:00 AM',
    address: 'العراق، بغداد، الكرادة، قرب ساحة التحريات',
    phone: '+964 780 123 4567',
    whatsappNumber: '+964 783 909 4156',
    seoDescription: 'أرقى المأكولات الشرقية والمشويات التركية في قلب بغداد. خدمة ممتازة وتوصيل سريع وعائلي.',
    featuresEnabled: {
      aiTools: false,
      customDomain: true,
      paymentIntegration: true,
      whatsappNotifications: true,
      bookingSystem: true,
      analytics: true
    }
  },
  {
    id: 't-nero',
    name: 'نيرو كافيه التفاعلي',
    arabicName: 'نيرو كافيه التفاعلي',
    type: 'cafe',
    subdomain: 'nero-cafe',
    customDomain: '',
    logo: '☕',
    primaryColor: '#D97706', // amber-600
    planId: 'basic',
    status: 'active',
    createdAt: '2026-03-15',
    expiresAt: '2026-06-15',
    visitorsCount: 940,
    storageUsed: 2.1,
    ordersCount: 84,
    adminEmail: 'hello@nerocafe.com',
    businessHours: '8:00 AM - 11:30 PM',
    address: 'العراق، أربيل، شارع 100، مقابل المجمع التجاري',
    phone: '+964 750 987 6543',
    whatsappNumber: '+964 783 909 4156',
    seoDescription: 'القهوة المختصة والحلوى اللذيذة مع هدوء تام للعمل والدراسة. جودة حبوب تفوق الخيال.',
    featuresEnabled: {
      aiTools: false,
      customDomain: false,
      paymentIntegration: false,
      whatsappNotifications: false,
      bookingSystem: true,
      analytics: true
    }
  },
  {
    id: 't-apex',
    name: 'بابل للحلول البرمجية الفائقة',
    arabicName: 'بابل للحلول البرمجية الفائقة',
    type: 'company',
    subdomain: 'babylon-tech',
    customDomain: 'babylontech-iq.com',
    logo: '🏢',
    primaryColor: '#2563EB', // blue-600
    planId: 'advanced',
    status: 'active',
    createdAt: '2025-11-01',
    expiresAt: '2026-11-01',
    visitorsCount: 24900,
    storageUsed: 78.4,
    ordersCount: 153,
    adminEmail: 'info@babylontech-iq.com',
    businessHours: '9:00 AM - 5:00 PM',
    address: 'العراق، البصرة، شارع العباسية التجاري، بناية السلام',
    phone: '+964 770 445 5667',
    whatsappNumber: '+964 783 909 4156',
    seoDescription: 'حلول الويب المبتكرة والتطبيقات الذكية بأقوى الأطر الحديثة. شريكك في التحول الرقمي بالعراق.',
    featuresEnabled: {
      aiTools: true,
      customDomain: true,
      paymentIntegration: true,
      whatsappNotifications: true,
      bookingSystem: true,
      analytics: true
    }
  },
  {
    id: 't-ur',
    name: 'مؤسسة أور للثقافة والفنون والتقارير',
    arabicName: 'مؤسسة أور للثقافة والفنون والتقارير',
    type: 'institution',
    subdomain: 'ur-heritage',
    customDomain: 'urheritage.org',
    logo: '🏛️',
    primaryColor: '#059669', // emerald-600
    planId: 'yearly',
    status: 'active',
    createdAt: '2025-05-10',
    expiresAt: '2027-05-10',
    visitorsCount: 39200,
    storageUsed: 92.5,
    ordersCount: 489,
    adminEmail: 'contact@urheritage.org',
    businessHours: '10:00 AM - 8:00 PM',
    address: 'العراق، الناصرية، شارع الثقافة، مبنى أور الأثري الدائم',
    phone: '+964 781 223 3445',
    whatsappNumber: '+964 783 909 4156',
    seoDescription: 'مؤسسة مستقلة لحفظ التراث السومري وتنشيط الفعاليات الفنية والوطنية في أراضي الرافدين.',
    featuresEnabled: {
      aiTools: true,
      customDomain: true,
      paymentIntegration: true,
      whatsappNotifications: true,
      bookingSystem: true,
      analytics: true
    }
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  // Sultan Restaurant
  {
    id: 'p1',
    tenantId: 't-sultan',
    name: 'قوزي بغدادي فاخر بالعسل واللوز',
    nameEn: 'Luxury Baghdadi Quzi with Almonds',
    price: 18,
    description: 'لحم خروف محلي مطهو ببطء يقدم مع الرز المتبل الفاخر، اللوز المحمص، الكشمش مرشوش بالعسل.',
    descriptionEn: 'Slow-cooked local lamb served on seasoned rice, topped with roasted almonds and honey.',
    category: 'الأطباق الرئيسية',
    categoryEn: 'Main Dishes',
    image: '🐏',
    isAvailable: true
  },
  {
    id: 'p2',
    tenantId: 't-sultan',
    name: 'صحن مشويات السلطان المشكلة',
    nameEn: 'Sultan Mixed Grill Plate',
    price: 15,
    description: 'أسياخ كباب عراقي مفروم باليد، تكة لحم غنم طرية، شيش طاووق متبل بخلطة السلطان السرية.',
    descriptionEn: 'Hand-minced kebab skewers, tender lamb tikka, and spiced shish taouk with secret garlic blend.',
    category: 'المشويات',
    categoryEn: 'Grills',
    image: '🍢',
    isAvailable: true
  },
  {
    id: 'p3',
    tenantId: 't-sultan',
    name: 'صحن كبة موصلية ملكية عملاقة',
    nameEn: 'Giant Royal Mawsili Kibbeh',
    price: 11,
    description: 'كبة برغل رقيقة محشوة باللحم والمكسرات مفرومة ومسلوقة بأبهى حلة تقليدية.',
    descriptionEn: 'Thin bulgur kibbeh layers stuffed with minced beef, pine nuts, and traditional northern spices.',
    category: 'المقبلات والشوربات',
    categoryEn: 'Appetizers',
    image: '🥟',
    isAvailable: true
  },

  // Nero Cafe
  {
    id: 'p4',
    tenantId: 't-nero',
    name: 'قهوة اسبريسو الإمبراطورية الكولومبية',
    nameEn: 'Imperial Colombian Espresso',
    price: 4,
    description: 'حبوب بن كولومبية فاخرة مستخلصة بعناية وحرارة مثالية لتعطي نكهة الفاكهة والشوكولاتة الداكنة.',
    descriptionEn: 'Premium single-origin beans pulled carefully with full crema and notes of dark cocoa.',
    category: 'القهوة المختصة',
    categoryEn: 'Specialty Coffee',
    image: '☕',
    isAvailable: true
  },
  {
    id: 'p5',
    tenantId: 't-nero',
    name: 'صحن وافل نيرو الذهبي بالفراولة والبلجيكية',
    nameEn: 'Nero Golden Waffle with Strawberries',
    price: 6.5,
    description: 'قطع كروية من الوافل المقرمش مع آيس كريم قشطة طازج وشوكولاتة بلجيكية فاخرة سائلة.',
    descriptionEn: 'Crispy golden waffle served with fresh vanilla ice cream and imported Belgian milk chocolate.',
    category: 'الحلويات الساخنة',
    categoryEn: 'Desserts',
    image: '🧇',
    isAvailable: true
  },

  // Babylon Tech
  {
    id: 'p6',
    tenantId: 't-apex',
    name: 'بناء وتطوير متاجر وتطبيقات الهواتف للشركات',
    nameEn: 'Corporate Mobile Apps & E-Commerce Development',
    price: 2499,
    description: 'تطوير تطبيق متكامل لنظامي iOS و Android مع لوحة تحكم ذكية متكاملة وبوابات دفع مباشرة بدعم زاين كاش.',
    descriptionEn: 'Full cross-platform iOS & Android development with dashboard and active Zain Cash API integration.',
    category: 'تطبيقات الأجهزة الذكية',
    categoryEn: 'Mobile Apps Development',
    image: '📱',
    isAvailable: true
  },
  {
    id: 'p7',
    tenantId: 't-apex',
    name: 'بوابة التحول السحابي للمؤسسات الكبرى وأمن البيانات',
    nameEn: 'Cloud Engineering & Enterprise Data Security',
    price: 1800,
    description: 'ترحيل قواعد البيانات للأنظمة السحابية المهيأة مع الحماية الكاملة من الاختراقات جدار الحماية الدائم و CDN.',
    descriptionEn: 'Full migrate databases to secure cloud networks with multi-layer firewalls and low-latency CDN.',
    category: 'الحلول السحابية والأمن',
    categoryEn: 'Cloud Solutions',
    image: '🛡️',
    isAvailable: true
  },

  // Ur Heritage
  {
    id: 'p8',
    tenantId: 't-ur',
    name: 'تذاكر المؤتمر السنوي لحفظ المخطوطات والآثار السومرية',
    nameEn: 'Annual Sumerian Artifacts & Manuscripts Conference',
    price: 15,
    description: 'تذكرة مشاركة ودخول الجلسات الحوارية الثقافية للمؤتمر المقام في قاعة أور التاريخية الكبرى.',
    descriptionEn: 'Access ticket and booklet for the cultural dialogue and panels in the Grand Hall of Ur.',
    category: 'الفعاليات والمؤتمرات',
    categoryEn: 'Events Tickets',
    image: '🎟️',
    isAvailable: true
  }
];

export const INITIAL_ORDERS: Order[] = [
  // Sultan Restaurant
  {
    id: 'ord-101',
    tenantId: 't-sultan',
    type: 'order',
    customerName: 'أبو أحمد الخفاجي',
    customerPhone: '+964 780 443 2110',
    details: 'عدد 2 قوزي بغدادي فاخر بالعسل، 1 صحن مشويات السلطان، الإجمالي مع التوصيل الكرادة الرستمية.',
    detailsEn: '2x Luxury Baghdadi Quzi, 1x Sultan Mixed Grill. Traditional delivery package to Karrada.',
    date: '2026-05-22 08:30 PM',
    status: 'completed',
    totalPrice: 51
  },
  {
    id: 'ord-102',
    tenantId: 't-sultan',
    type: 'booking',
    customerName: 'د. ليث الجبوري',
    customerPhone: '+964 771 998 8443',
    details: 'حجز طاولة لعدد 6 أشخاص في الصالة الـ VIP، مناسبة عيد ميلاد خاصة مع تزيين خفيف وشموع.',
    detailsEn: '6 VIP seats booking. Birthday special with light table roses and candles.',
    date: '2026-05-23 09:00 PM',
    status: 'pending'
  },
  
  // Nero Cafe
  {
    id: 'ord-201',
    tenantId: 't-nero',
    type: 'order',
    customerName: 'سارة العبيدي',
    customerPhone: '+964 750 439 1224',
    details: 'عدد 1 اسبريسو الإمبراطورية الكولومبية، 1 قطعة وافل نيرو بالبلجيكية. استلام الطلب من المحل.',
    detailsEn: '1x Espresso, 1x Waffle Belgian chocolate. Takeaway order.',
    date: '2026-05-23 10:15 AM',
    status: 'completed',
    totalPrice: 10.5
  },

  // Babylon Tech
  {
    id: 'ord-301',
    tenantId: 't-apex',
    type: 'contact',
    customerName: 'شركة الرافدين للتجارة العامة',
    customerPhone: '+964 782 111 2223',
    details: 'طلب استشارة لبناء موقع الشركة للحلول اللوجستية وتكامل بوابات دفع للعملاء ومتابعة شحنات النفط.',
    detailsEn: 'Logistics solutions website design and Zain cash setup callback requested.',
    date: '2026-05-21 11:30 AM',
    status: 'completed'
  },
  
  // Ur Heritage
  {
    id: 'ord-401',
    tenantId: 't-ur',
    type: 'order',
    customerName: 'أ.د. عبد المهدي الناصري',
    customerPhone: '+964 781 990 0112',
    details: 'شراء 3 تذاكر المؤتمر السنوي لحفظ المخطوطات والآثار السومرية. الدعم البنكي السنوي.',
    detailsEn: '3x Conference tickets purchased with official invitation request.',
    date: '2026-05-22 02:22 PM',
    status: 'completed',
    totalPrice: 45
  }
];

export const INITIAL_SUPPORT_MESSAGES: SupportMessage[] = [
  {
    id: 'msg-1',
    callerName: 'أبو فهد الحسيني',
    phone: '+964 773 998 1221',
    msg: 'السلام عليكم، نحن شركة استيراد سيارات في بغداد وبحاجة لباقة Professional مع تمكين الدومين المخصص لشركتنا. كيف نقوم بتحويل الدفعة الأولى؟',
    timestamp: '2026-05-23 08:44 AM',
    planId: 'pro',
    status: 'unread'
  },
  {
    id: 'msg-2',
    callerName: 'نورا السعدي - مالكة كافينيا',
    phone: '+964 782 554 1109',
    msg: 'مرحباً، أرغب بالاشتراك في الباقة الأساسية (Basic - 69$/شهر) من منصة NILO DASH للتبديل من المنيو الورقي التقليدي إلى الكيو آر كود.',
    timestamp: '2026-05-23 09:12 AM',
    planId: 'basic',
    status: 'unread'
  },
  {
    id: 'msg-3',
    callerName: 'مجموعة الميزان المصرفية',
    phone: '+964 750 909 8810',
    msg: 'نحن بحاجة للباقة المتقدمة السنوية (1999$/سنة) من منصة NILO DASH للتحكم بأكثر من 12 موقعاً لفروعنا في العراق وتوصيل واجهات البرمجة المخصصة.',
    timestamp: '2026-05-22 04:30 PM',
    planId: 'yearly',
    status: 'replied'
  },
  {
    id: 'msg-4',
    callerName: 'ياسين الجبوري',
    phone: '+964 781 002 9934',
    msg: 'سؤال بخصوص الباقة المتقدمة، هل يمكن ربط الباك اب اليومي بسيرفر خارجي عبر الويب هوكس التابعة لشركتنا؟',
    timestamp: '2026-05-22 11:20 AM',
    planId: 'advanced',
    status: 'replied'
  }
];

export const INITIAL_SYSTEM_LOGS: SystemLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-05-23 05:10:02',
    category: 'server',
    type: 'success',
    message: 'تم إقلاع نظام عزل المستأجرين (Tenant Isolation Router v4.2) بنجاح.',
    messageEn: 'Tenant Isolation Engine initialized successfully on port 3000.'
  },
  {
    id: 'log-2',
    timestamp: '2026-05-23 05:15:20',
    category: 'database',
    type: 'success',
    message: 'تمت مزامنة هياكل الجداول Schema-per-Tenant لعدد 4 مستأجرين بنشاط تام.',
    messageEn: 'Database schema synchronized for 4 active tenants consecutively.'
  },
  {
    id: 'log-3',
    timestamp: '2026-05-23 05:18:44',
    category: 'whatsapp',
    type: 'info',
    message: 'متصل بسيرفر واتساب بزنس وبوابة الدعم الفني +964 783 909 4156 مهيأة للإشعارات.',
    messageEn: 'Connected to WhatsApp Gateway on +964 783 909 4156 - ready to route alerts.'
  },
  {
    id: 'log-4',
    timestamp: '2026-05-23 05:22:10',
    category: 'tenant',
    type: 'success',
    message: 'تم رصد تحميل سريع لقالب مطعم السلطان (rosen-600) في 180 مللي ثانية.',
    messageEn: 'Sultan restaurant template loaded successfully in 180ms.'
  },
  {
    id: 'log-5',
    timestamp: '2026-05-23 05:30:15',
    category: 'server',
    type: 'info',
    message: 'استهلاك المعالج 4.2% - الذاكرة المستهلكة 1.83 GB من إجمالي 8 GB.',
    messageEn: 'CPU status optimal at 4.2% - RAM usage aligned, 1.83 GB of 8 GB allocated.'
  }
];

export const DEFAULT_FEATURE_FLAGS: FeatureFlags = {
  enableAiAssistant: true,
  enableWhatsAppGateway: true,
  enableGeoRedundancy: true,
  enableDailyBackups: true,
  maintenanceMode: false
};
