import React, { useState, useRef, useCallback } from 'react';
import {
  Settings,
  Layers,
  Palette,
  Image as ImageIcon,
  Download,
  Plus,
  Trash2,
  Layout,
  Code2,
  CheckCircle,
  XCircle,
  HelpCircle,
  Upload,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  TrendingUp,
  Shield,
  Zap
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { SidebarTab, SlideData, DesignTheme, Feature } from './types';
import { THEMES, INITIAL_SLIDES } from './constants';

// Import logos from logooo folder
import logo1 from './logooo/logo-1.png';
import logo2 from './logooo/logo-2.png';
import logo3 from './logooo/logo-3.png';
import logo4 from './logooo/logo-4.png';

const PRESET_LOGOS = [
  { id: 'logo1', src: logo1, name: 'شعار 1' },
  { id: 'logo2', src: logo2, name: 'شعار 2' },
  { id: 'logo3', src: logo3, name: 'شعار 3' },
  { id: 'logo4', src: logo4, name: 'شعار 4' },
];

// Feature icon mapping based on feature name keywords
const getFeatureIcon = (featureName: string) => {
  const name = featureName.toLowerCase();
  if (name.includes('اقتصاد') || name.includes('نمو')) return <TrendingUp className="feature-icon" />;
  if (name.includes('أمان') || name.includes('حماية') || name.includes('تشفير')) return <Shield className="feature-icon" />;
  if (name.includes('سريع') || name.includes('فوري') || name.includes('لحظي')) return <Zap className="feature-icon" />;
  if (name.includes('ذك') || name.includes('تحليل') || name.includes('بيانات')) return <Sparkles className="feature-icon" />;
  return <HelpCircle className="feature-icon" />;
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SidebarTab>(SidebarTab.Content);
  const [slides, setSlides] = useState<SlideData[]>(INITIAL_SLIDES);
  const [activeIndex, setActiveIndex] = useState(0);
  const [theme, setTheme] = useState<DesignTheme>(THEMES[0]);
  const [customCss, setCustomCss] = useState<string>(`/* أضف كود CSS مخصص هنا */\n.slide-title {\n  font-weight: 900;\n  letter-spacing: -0.02em;\n}`);
  const [selectedLogo, setSelectedLogo] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);
  const currentSlide = slides[activeIndex];

  const handleExport = async () => {
    if (!canvasRef.current) return;
    setIsExporting(true);
    try {
      const dataUrl = await toPng(canvasRef.current, {
        quality: 1,
        pixelRatio: 3,
        cacheBust: true,
      });
      const link = document.createElement('a');
      link.download = `al-tajer-slide-${activeIndex + 1}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export failed', err);
    } finally {
      setIsExporting(false);
    }
  };

  const updateSlide = (updated: Partial<SlideData>) => {
    const newSlides = [...slides];
    newSlides[activeIndex] = { ...newSlides[activeIndex], ...updated };
    setSlides(newSlides);
  };

  const addNewSlide = () => {
    const newSlide: SlideData = {
      id: Date.now().toString(),
      title: 'عنوان الشريحة الجديدة',
      subtitle: 'وصف فرعي جذاب للشريحة',
      features: [
        { id: `nf-${Date.now()}`, name: 'ميزة جديدة', ourStatus: true, traditionalStatus: false, note: 'شرح الميزة' }
      ]
    };
    setSlides([...slides, newSlide]);
    setActiveIndex(slides.length);
  };

  const deleteSlide = (index: number) => {
    if (slides.length <= 1) return;
    const newSlides = slides.filter((_, i) => i !== index);
    setSlides(newSlides);
    setActiveIndex(Math.max(0, index - 1));
  };

  const handleLogoSelect = (logoSrc: string) => {
    setSelectedLogo(logoSrc);
  };

  const handleRemoveLogo = () => {
    setSelectedLogo(null);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setSelectedLogo(event.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="app-container" dir="rtl">
      {/* Sidebar - Navigation */}
      <aside className="sidebar-nav">
        <div className="mb-8">
           <div className="brand-logo">
             <Layout className="brand-logo-icon" />
           </div>
        </div>
        <nav className="flex flex-col space-y-2">
          <SidebarButton
            active={activeTab === SidebarTab.Content}
            onClick={() => setActiveTab(SidebarTab.Content)}
            icon={<Layers className="w-5 h-5" />}
            label="المحتوى"
          />
          <SidebarButton
            active={activeTab === SidebarTab.Themes}
            onClick={() => setActiveTab(SidebarTab.Themes)}
            icon={<Palette className="w-5 h-5" />}
            label="الثيمات"
          />
          <SidebarButton
            active={activeTab === SidebarTab.CSS}
            onClick={() => setActiveTab(SidebarTab.CSS)}
            icon={<Code2 className="w-5 h-5" />}
            label="CSS"
          />
          <SidebarButton
            active={activeTab === SidebarTab.Assets}
            onClick={() => setActiveTab(SidebarTab.Assets)}
            icon={<ImageIcon className="w-5 h-5" />}
            label="الوسائط"
          />
        </nav>
      </aside>

      {/* Control Panel */}
      <div className="control-panel">
        <h2 className="panel-title">
          {activeTab === SidebarTab.Content && <><Layers className="panel-icon"/> تعديل المحتوى</>}
          {activeTab === SidebarTab.Themes && <><Palette className="panel-icon"/> اختيار القالب</>}
          {activeTab === SidebarTab.CSS && <><Code2 className="panel-icon"/> محرر CSS</>}
          {activeTab === SidebarTab.Assets && <><ImageIcon className="panel-icon"/> الشعارات والصور</>}
        </h2>

        {activeTab === SidebarTab.Content && (
          <div className="space-y-6">
            <div className="form-group">
              <label className="form-label">العنوان الرئيسي</label>
              <textarea
                className="form-textarea form-textarea--small"
                value={currentSlide.title}
                onChange={(e) => updateSlide({ title: e.target.value })}
                placeholder="أدخل العنوان الرئيسي هنا..."
              />
            </div>
            <div className="form-group">
              <label className="form-label">العنوان الفرعي</label>
              <textarea
                className="form-textarea"
                value={currentSlide.subtitle}
                onChange={(e) => updateSlide({ subtitle: e.target.value })}
                placeholder="أدخل الوصف الفرعي هنا..."
              />
            </div>

            <div className="features-section">
              <div className="features-header">
                <span className="features-title">المقارنات والميزات</span>
                <button
                  onClick={() => {
                    const newFeatures = [...currentSlide.features, { id: `f-${Date.now()}`, name: 'ميزة جديدة', ourStatus: true, traditionalStatus: false, note: '' }];
                    updateSlide({ features: newFeatures });
                  }}
                  className="features-add-btn"
                  title="إضافة ميزة"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-3">
                {currentSlide.features.map((f, idx) => (
                  <div key={f.id} className="feature-editor-card feature-editor-card--group">
                    <button
                      onClick={() => {
                        const newFeatures = currentSlide.features.filter((_, i) => i !== idx);
                        updateSlide({ features: newFeatures });
                      }}
                      className="feature-delete-btn"
                      title="حذف الميزة"
                    >
                      <Trash2 className="feature-delete-btn-icon" />
                    </button>
                    <input
                      className="feature-input"
                      value={f.name}
                      onChange={(e) => {
                        const newFeatures = [...currentSlide.features];
                        newFeatures[idx].name = e.target.value;
                        updateSlide({ features: newFeatures });
                      }}
                      placeholder="اسم الميزة..."
                    />
                    <div className="feature-options">
                      <label className="feature-option">
                        <input type="checkbox" checked={f.ourStatus} onChange={() => {
                          const newFeatures = [...currentSlide.features];
                          newFeatures[idx].ourStatus = !f.ourStatus;
                          updateSlide({ features: newFeatures });
                        }} className="feature-checkbox--our" />
                        منصتنا
                      </label>
                      <label className="feature-option">
                        <input type="checkbox" checked={f.traditionalStatus} onChange={() => {
                          const newFeatures = [...currentSlide.features];
                          newFeatures[idx].traditionalStatus = !f.traditionalStatus;
                          updateSlide({ features: newFeatures });
                        }} className="feature-checkbox--traditional" />
                        تقليدي
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === SidebarTab.Themes && (
          <div className="theme-grid">
            {THEMES.map(t => (
              <button
                key={t.id}
                onClick={() => setTheme(t)}
                className={`theme-card ${theme.id === t.id ? 'theme-card--active' : ''}`}
              >
                <div className="theme-color-preview" style={{ backgroundColor: t.primary }}></div>
                <div className="theme-info">
                  <div className="theme-name">{t.name}</div>
                  <div className="theme-description">نمط تصميم عصري</div>
                </div>
              </button>
            ))}
          </div>
        )}

        {activeTab === SidebarTab.CSS && (
          <div className="css-editor-container">
            <p className="css-editor-hint">💡 أضف كود CSS مخصص لتخصيص العناصر. يمكنك استخدام الكلاسات: .slide-title, .feature-card, .status-badge</p>
            <textarea
              className="css-editor-textarea"
              value={customCss}
              onChange={(e) => setCustomCss(e.target.value)}
            />
          </div>
        )}

        {activeTab === SidebarTab.Assets && (
          <div className="assets-section">
            <div className="form-group">
              <label className="form-label">شعار المنصة</label>
              <div className="space-y-4">
                {/* Preset Logos Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {PRESET_LOGOS.map((logoItem) => (
                    <button
                      key={logoItem.id}
                      onClick={() => handleLogoSelect(logoItem.src)}
                      className={`logo-preset-card ${selectedLogo === logoItem.src ? 'logo-preset-card--active' : ''}`}
                    >
                      <img src={logoItem.src} alt={logoItem.name} className="logo-preset-image" />
                      <span className="logo-preset-name">{logoItem.name}</span>
                      {selectedLogo === logoItem.src && (
                        <div className="logo-preset-check">
                          <CheckCircle className="w-4 h-4" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                {/* Divider */}
                <div className="logo-divider">
                  <span>أو</span>
                </div>

                {/* Custom Upload */}
                <div className="logo-upload-area">
                  <input type="file" accept="image/*" onChange={handleLogoUpload} className="logo-upload-input" />
                  <div className="logo-upload-placeholder">
                    <Upload className="logo-upload-icon" />
                    <span className="logo-upload-text">رفع شعار مخصص</span>
                  </div>
                </div>

                {/* Remove Logo Button */}
                {selectedLogo && (
                  <button onClick={handleRemoveLogo} className="logo-remove-btn">
                    <Trash2 className="w-4 h-4" />
                    إزالة الشعار
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Preview Area */}
      <main className="main-preview">
        {/* Top Navbar in Preview */}
        <header className="preview-header">
          <div className="flex items-center gap-3 mr-auto">
            <button
              onClick={handleExport}
              disabled={isExporting}
              className="export-btn"
            >
              {isExporting ? 'جاري التصدير...' : <><Download className="export-icon"/> تصدير الشريحة</>}
            </button>
          </div>
        </header>

        {/* The Slide Canvas */}
        <div
          className="slide-canvas"
          style={{
            backgroundColor: theme.background,
            color: theme.textColor
          }}
          ref={canvasRef}
          dir="rtl"
        >
          {/* Custom CSS Injector */}
          <style>{customCss}</style>

          {/* Background Decorative Elements */}
          <div className="slide-bg-decorations">
            <div className="slide-bg-gradient--primary" style={{ backgroundColor: theme.primary }}></div>
            <div className="slide-bg-gradient--secondary" style={{ backgroundColor: theme.secondary }}></div>
          </div>

          {/* Header Area */}
          <div className="slide-header">
             {selectedLogo ? (
                <img src={selectedLogo} alt="Logo" className="slide-logo" />
              ) : (
                <div className="slide-logo-placeholder">
                  <div className="slide-logo-placeholder-icon"></div>
                  <span className="slide-logo-placeholder-text">التاجر الرقمي</span>
                </div>
              )}
              <div className="slide-counter">
                {activeIndex + 1} / {slides.length}
              </div>
          </div>

          {/* Main Content */}
          <div className="slide-content">
             <h1 className="slide-title" style={{ color: theme.textColor }}>
               {currentSlide.title}
             </h1>
             <p className="slide-subtitle">
               {currentSlide.subtitle}
             </p>

             {/* Comparison Cards Grid */}
             <div className="features-grid">
               {currentSlide.features.map((feature) => (
                 <div
                   key={feature.id}
                   className="feature-card"
                   style={{ backgroundColor: theme.cardBg }}
                 >
                   <div className="feature-icon-wrapper" style={{ color: theme.accent }}>
                     {getFeatureIcon(feature.name)}
                   </div>

                   <h3 className="feature-name">{feature.name}</h3>

                   <div className="feature-statuses">
                     <div className="feature-status-row feature-status-row--our">
                        <span className="feature-status-label">منصتنا</span>
                        {feature.ourStatus ? (
                          <div className="feature-status-value feature-status-value--yes">
                             نعم <CheckCircle className="feature-status-icon" />
                          </div>
                        ) : (
                          <div className="feature-status-value feature-status-value--no">
                             لا <XCircle className="feature-status-icon" />
                          </div>
                        )}
                     </div>
                     <div className="feature-status-row feature-status-row--traditional">
                        <span className="feature-status-label--traditional">الطرق التقليدية</span>
                        {feature.traditionalStatus ? (
                          <CheckCircle className="feature-status-icon" style={{ color: '#9CA3AF' }} />
                        ) : (
                          <XCircle className="feature-status-icon" style={{ color: '#6B7280' }} />
                        )}
                     </div>
                   </div>

                   {/* Strength Highlight */}
                   {feature.ourStatus && !feature.traditionalStatus && (
                      <div className="feature-highlight">
                        ميزة حصرية ✨
                      </div>
                   )}
                 </div>
               ))}
             </div>
          </div>

          {/* Footer Area */}
          <div className="slide-footer">
            <div className="slide-footer-text slide-footer-text--right">منصة التاجر الرقمية</div>
            <div className="slide-footer-text slide-footer-text--left">al-tajer.com</div>
          </div>
        </div>

        {/* Slider Controls (Visible only in editor) */}
        <div className="slider-controls">
           <button
            onClick={() => setActiveIndex(prev => Math.max(0, prev - 1))}
            className="slider-nav-btn"
            disabled={activeIndex === 0}
            title="الشريحة السابقة"
           >
             <ChevronRight className="slider-nav-icon" />
           </button>

           <div className="slider-dots">
             {slides.map((_, i) => (
               <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`slider-dot ${activeIndex === i ? 'slider-dot--active' : 'slider-dot--inactive'}`}
                title={`الشريحة ${i + 1}`}
               />
             ))}
             <button
              onClick={addNewSlide}
              className="slider-add-btn"
              title="إضافة شريحة"
             >
               <Plus className="slider-add-icon" />
             </button>
           </div>

           <button
            onClick={() => setActiveIndex(prev => Math.min(slides.length - 1, prev + 1))}
            className="slider-nav-btn"
            disabled={activeIndex === slides.length - 1}
            title="الشريحة التالية"
           >
             <ChevronLeft className="slider-nav-icon" />
           </button>

           <div className="slider-divider"></div>

           <button
            onClick={() => deleteSlide(activeIndex)}
            className="slider-delete-btn"
            title="حذف الشريحة"
           >
             <Trash2 className="slider-delete-icon" />
           </button>
        </div>
      </main>
    </div>
  );
};

interface SidebarButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const SidebarButton: React.FC<SidebarButtonProps> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`nav-button ${active ? 'nav-button--active' : 'nav-button--inactive'}`}
  >
    {icon}
    <span className="nav-button-tooltip">{label}</span>
  </button>
);

export default App;
