import { DesignTheme, SlideData } from './types';

export const THEMES: DesignTheme[] = [
  {
    id: 'al-tajer-light',
    name: 'التاجر الأبيض',
    primary: '#2563EB',
    secondary: '#F8FAFC',
    background: '#FFFFFF',
    cardBg: '#F8FAFC',
    accent: '#2563EB',
    textColor: '#0F172A'
  },
  {
    id: 'al-tajer-dark',
    name: 'التاجر الداكن',
    primary: '#2563EB',
    secondary: '#1E293B',
    background: '#0F172A',
    cardBg: '#1E293B',
    accent: '#3B82F6',
    textColor: '#F1F5F9'
  },
  {
    id: 'elegant-blue',
    name: 'أزرق أنيق',
    primary: '#3B82F6',
    secondary: '#DBEAFE',
    background: '#EFF6FF',
    cardBg: '#FFFFFF',
    accent: '#2563EB',
    textColor: '#1E3A8A'
  },
  {
    id: 'mint-fresh',
    name: 'نعناع منعش',
    primary: '#10B981',
    secondary: '#D1FAE5',
    background: '#F0FDF4',
    cardBg: '#FFFFFF',
    accent: '#059669',
    textColor: '#064E3B'
  }
];

export const INITIAL_SLIDES: SlideData[] = [
  {
    id: '1',
    title: 'الركائز الاستراتيجية للتحول الرقمي',
    subtitle: 'تحليل البيانات والنمو الاقتصادي المستدام للمشاريع الناشئة',
    features: [
      { id: 'f1', name: 'اقتصاد متنوع ومستدام', ourStatus: true, traditionalStatus: false, note: 'نستخدم خوارزميات الذكاء الاصطناعي لتنويع المصادر.' },
      { id: 'f2', name: 'بنية تحتية متطورة', ourStatus: true, traditionalStatus: true, note: 'تغطية شاملة لشبكات الجيل الخامس.' },
      { id: 'f3', name: 'تمكين المواهب الوطنية', ourStatus: true, traditionalStatus: false, note: 'برامج تدريبية مكثفة للسوق المحلي.' }
    ]
  },
  {
    id: '2',
    title: 'حلول الدفع الإلكتروني المتقدمة',
    subtitle: 'تجربة سلسة وآمنة للعملاء مع تقنيات التشفير الحديثة',
    features: [
      { id: 'f4', name: 'مدى و فيزا', ourStatus: true, traditionalStatus: true, note: 'دعم شامل لجميع البطاقات.' },
      { id: 'f5', name: 'أبل باي وجوجل باي', ourStatus: true, traditionalStatus: false, note: 'تكامل مع محافظ الهاتف المحمول.' },
      { id: 'f6', name: 'الدفع عبر الرابط', ourStatus: true, traditionalStatus: false, note: 'إرسال روابط دفع للعملاء.' }
    ]
  },
  {
    id: '3',
    title: 'إدارة المخزون الذكية',
    subtitle: 'تحكم كامل في منتجاتك مع تنبيهات تلقائية',
    features: [
      { id: 'f7', name: 'تتبع المخزون لحظياً', ourStatus: true, traditionalStatus: false, note: 'تحديث فوري عند كل عملية بيع.' },
      { id: 'f8', name: 'تنبيهات النفاذ', ourStatus: true, traditionalStatus: false, note: 'إشعارات عند اقتراب النفاذ.' },
      { id: 'f9', name: 'تقارير المبيعات', ourStatus: true, traditionalStatus: true, note: 'تحليلات مفصلة يومية وأسبوعية.' }
    ]
  },
  {
    id: '4',
    title: 'التسويق الرقمي المتكامل',
    subtitle: 'أدوات تسويقية متقدمة لزيادة مبيعاتك',
    features: [
      { id: 'f10', name: 'حملات واتساب', ourStatus: true, traditionalStatus: false, note: 'إرسال عروض للعملاء مباشرة.' },
      { id: 'f11', name: 'كوبونات خصم', ourStatus: true, traditionalStatus: true, note: 'إنشاء أكواد ترويجية مخصصة.' },
      { id: 'f12', name: 'برنامج ولاء', ourStatus: true, traditionalStatus: false, note: 'نظام نقاط للعملاء الدائمين.' }
    ]
  },
  {
    id: '5',
    title: 'تحليلات الأداء الشاملة',
    subtitle: 'رؤى عميقة تساعدك على اتخاذ قرارات أفضل',
    features: [
      { id: 'f13', name: 'لوحة تحكم تفاعلية', ourStatus: true, traditionalStatus: false, note: 'عرض جميع المقاييس في مكان واحد.' },
      { id: 'f14', name: 'تقارير PDF', ourStatus: true, traditionalStatus: true, note: 'تصدير تقارير شهرية.' },
      { id: 'f15', name: 'مقارنة الأداء', ourStatus: true, traditionalStatus: false, note: 'مقارنة الفترات الزمنية المختلفة.' }
    ]
  },
  {
    id: '6',
    title: 'لماذا تختار منصة التاجر؟',
    subtitle: 'شريكك الرقمي للنمو المستدام',
    features: [
      { id: 'f16', name: 'دعم فني 24/7', ourStatus: true, traditionalStatus: false, note: 'فريق متخصص جاهز دائماً.' },
      { id: 'f17', name: 'تحديثات مستمرة', ourStatus: true, traditionalStatus: false, note: 'ميزات جديدة بشكل دوري.' },
      { id: 'f18', name: 'أمان عالي', ourStatus: true, traditionalStatus: true, note: 'تشفير بيانات متقدم.' }
    ]
  }
];
