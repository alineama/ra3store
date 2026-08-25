import { useEffect, useState, useRef } from 'react';
import { Save, Loader2, Check, Image as ImageIcon, Type, MessageSquare, Mail, ShoppingBag, Upload } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/contexts/LanguageContext';
import AdminLayout from '@/components/admin/AdminLayout';

type SiteSettings = {
  hero_headline_en: string;
  hero_headline_ar: string;
  hero_subtext_en: string;
  hero_subtext_ar: string;
  hero_image: string;
  hero_cta_en: string;
  hero_cta_ar: string;
  hero_cta_link: string;
  statement_headline_en: string;
  statement_headline_ar: string;
  statement_text_en: string;
  statement_text_ar: string;
  story_title_en: string;
  story_title_ar: string;
  story_text_en: string;
  story_text_ar: string;
  craft_f1_en: string;
  craft_f1_ar: string;
  craft_f2_en: string;
  craft_f2_ar: string;
  craft_f3_en: string;
  craft_f3_ar: string;
  craft_f4_en: string;
  craft_f4_ar: string;
  newsletter_headline_en: string;
  newsletter_headline_ar: string;
  newsletter_text_en: string;
  newsletter_text_ar: string;
  contact_whatsapp: string;
  contact_email: string;
  contact_hours_en: string;
  contact_hours_ar: string;
  footer_statement_en: string;
  footer_statement_ar: string;
  instagram_url: string;
  facebook_url: string;
  twitter_url: string;
  youtube_url: string;
};

const defaultSettings: SiteSettings = {
  hero_headline_en: '', hero_headline_ar: '', hero_subtext_en: '', hero_subtext_ar: '',
  hero_image: '', hero_cta_en: '', hero_cta_ar: '', hero_cta_link: '',
  statement_headline_en: '', statement_headline_ar: '', statement_text_en: '', statement_text_ar: '',
  story_title_en: '', story_title_ar: '', story_text_en: '', story_text_ar: '',
  craft_f1_en: '', craft_f1_ar: '', craft_f2_en: '', craft_f2_ar: '', craft_f3_en: '', craft_f3_ar: '', craft_f4_en: '', craft_f4_ar: '',
  newsletter_headline_en: '', newsletter_headline_ar: '', newsletter_text_en: '', newsletter_text_ar: '',
  contact_whatsapp: '', contact_email: '', contact_hours_en: '', contact_hours_ar: '',
  footer_statement_en: '', footer_statement_ar: '',
  instagram_url: '#', facebook_url: '#', twitter_url: '#', youtube_url: '#',
};

type Section = {
  id: string;
  title: { en: string; ar: string };
  icon: any;
  fields: { key: keyof SiteSettings; label: string; ar?: boolean; textarea?: boolean }[];
};

const sections: Section[] = [
  {
    id: 'hero',
    title: { en: 'Hero Section', ar: 'القسم الرئيسي' },
    icon: ImageIcon,
    fields: [
      { key: 'hero_headline_en', label: 'Headline (EN)' },
      { key: 'hero_headline_ar', label: 'Headline (AR)', ar: true },
      { key: 'hero_subtext_en', label: 'Subtext (EN)', textarea: true },
      { key: 'hero_subtext_ar', label: 'Subtext (AR)', ar: true, textarea: true },
      { key: 'hero_cta_en', label: 'CTA Button Text (EN)' },
      { key: 'hero_cta_ar', label: 'CTA Button Text (AR)', ar: true },
      { key: 'hero_cta_link', label: 'CTA Button Link (e.g. /collections)' },
    ],
  },
  {
    id: 'statement',
    title: { en: 'Brand Statement', ar: 'بيان العلامة' },
    icon: Type,
    fields: [
      { key: 'statement_headline_en', label: 'Headline (EN)' },
      { key: 'statement_headline_ar', label: 'Headline (AR)', ar: true },
      { key: 'statement_text_en', label: 'Text (EN)', textarea: true },
      { key: 'statement_text_ar', label: 'Text (AR)', ar: true, textarea: true },
    ],
  },
  {
    id: 'story',
    title: { en: 'Brand Story', ar: 'حكاية العلامة' },
    icon: MessageSquare,
    fields: [
      { key: 'story_title_en', label: 'Title (EN)' },
      { key: 'story_title_ar', label: 'Title (AR)', ar: true },
      { key: 'story_text_en', label: 'Text (EN)', textarea: true },
      { key: 'story_text_ar', label: 'Text (AR)', ar: true, textarea: true },
    ],
  },
  {
    id: 'craft',
    title: { en: 'Craftsmanship Features', ar: 'مميزات الحرفية' },
    icon: ShoppingBag,
    fields: [
      { key: 'craft_f1_en', label: 'Feature 1 (EN)' },
      { key: 'craft_f1_ar', label: 'Feature 1 (AR)', ar: true },
      { key: 'craft_f2_en', label: 'Feature 2 (EN)' },
      { key: 'craft_f2_ar', label: 'Feature 2 (AR)', ar: true },
      { key: 'craft_f3_en', label: 'Feature 3 (EN)' },
      { key: 'craft_f3_ar', label: 'Feature 3 (AR)', ar: true },
      { key: 'craft_f4_en', label: 'Feature 4 (EN)' },
      { key: 'craft_f4_ar', label: 'Feature 4 (AR)', ar: true },
    ],
  },
  {
    id: 'newsletter',
    title: { en: 'Newsletter', ar: 'النشرة البريدية' },
    icon: Mail,
    fields: [
      { key: 'newsletter_headline_en', label: 'Headline (EN)' },
      { key: 'newsletter_headline_ar', label: 'Headline (AR)', ar: true },
      { key: 'newsletter_text_en', label: 'Text (EN)', textarea: true },
      { key: 'newsletter_text_ar', label: 'Text (AR)', ar: true, textarea: true },
    ],
  },
  {
    id: 'contact',
    title: { en: 'Contact & Social', ar: 'التواصل والسوشيال' },
    icon: MessageSquare,
    fields: [
      { key: 'contact_whatsapp', label: 'WhatsApp Number' },
      { key: 'contact_email', label: 'Email Address' },
      { key: 'contact_hours_en', label: 'Service Hours (EN)' },
      { key: 'contact_hours_ar', label: 'Service Hours (AR)', ar: true },
      { key: 'footer_statement_en', label: 'Footer Statement (EN)', textarea: true },
      { key: 'footer_statement_ar', label: 'Footer Statement (AR)', ar: true, textarea: true },
      { key: 'instagram_url', label: 'Instagram URL' },
      { key: 'facebook_url', label: 'Facebook URL' },
      { key: 'twitter_url', label: 'Twitter / X URL' },
      { key: 'youtube_url', label: 'YouTube URL' },
    ],
  },
];

export default function AdminContentPage() {
  const { lang } = useLanguage();
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    const { data } = await supabase.from('site_settings').select('*').eq('id', 1).maybeSingle();
    if (data) setSettings(data as unknown as SiteSettings);
    setLoading(false);
  };

  const updateField = (key: keyof SiteSettings, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleHeroImageUpload = async (file: File) => {
    if (!file) return;
    setUploading(true);
    const ext = file.name.split('.').pop();
    const path = `hero/hero-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from('site').upload(path, file, { upsert: true });
    if (!error) {
      const { data } = supabase.storage.from('site').getPublicUrl(path);
      updateField('hero_image', data.publicUrl);
    }
    setUploading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    await supabase.from('site_settings').update({ ...settings, updated_at: new Date().toISOString() }).eq('id', 1);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="p-10 text-center text-warm-ivory/30">{lang === 'ar' ? 'جاري التحميل...' : 'Loading...'}</div>
      </AdminLayout>
    );
  }

  const activeSec = sections.find((s) => s.id === activeSection) || sections[0];

  return (
    <AdminLayout>
      <div className="p-6 lg:p-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="section-title text-warm-ivory text-3xl">
              {lang === 'ar' ? 'محتوى الموقع' : 'Site Content'}
            </h1>
            <p className="text-warm-ivory/40 text-sm mt-2">
              {lang === 'ar' ? 'عدّل النصوص في كل أقسام الموقع' : 'Edit text across all site sections'}
            </p>
          </div>
          <button onClick={handleSave} disabled={saving} className="btn-primary text-sm">
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? (lang === 'ar' ? 'جاري الحفظ...' : 'Saving...') : (lang === 'ar' ? 'حفظ' : 'Save')}
          </button>
        </div>

        {saved && (
          <div className="mb-4 p-3 bg-green-400/10 border border-green-400/20 text-green-400 text-sm flex items-center gap-2 animate-fade-in">
            <Check size={16} />
            {lang === 'ar' ? 'تم حفظ التغييرات بنجاح' : 'Changes saved successfully'}
          </div>
        )}

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Section tabs */}
          <div className="lg:col-span-1">
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {sections.map((sec) => {
                const active = sec.id === activeSection;
                return (
                  <button
                    key={sec.id}
                    onClick={() => setActiveSection(sec.id)}
                    className={`flex items-center gap-2.5 px-4 py-3 text-sm whitespace-nowrap transition-all border-s-2 ${
                      active ? 'border-egyptian-gold text-egyptian-gold bg-egyptian-gold/5' : 'border-transparent text-warm-ivory/50 hover:text-warm-ivory hover:bg-warm-ivory/5'
                    }`}
                  >
                    <sec.icon size={16} />
                    {lang === 'ar' ? sec.title.ar : sec.title.en}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fields */}
          <div className="lg:col-span-3">
            <div className="p-6 bg-charcoal border border-warm-ivory/5">
              <h2 className="text-lg font-medium text-egyptian-gold mb-5 flex items-center gap-2">
                <activeSec.icon size={18} />
                {lang === 'ar' ? activeSec.title.ar : activeSec.title.en}
              </h2>
              <div className="space-y-4">
                {activeSection === 'hero' && (
                  <div>
                    <label className="text-xs uppercase tracking-wider text-warm-ivory/40 mb-1.5 block">
                      {lang === 'ar' ? 'صورة الخلفية' : 'Background Image'}
                    </label>
                    <div className="flex items-start gap-4">
                      <div className="relative w-40 h-24 shrink-0 overflow-hidden border border-warm-ivory/10 bg-obsidian">
                        {settings.hero_image ? (
                          <img src={settings.hero_image} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-warm-ivory/20">
                            <ImageIcon size={24} />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 space-y-2">
                        <input
                          type="file"
                          accept="image/*"
                          ref={fileInputRef}
                          onChange={(e) => e.target.files?.[0] && handleHeroImageUpload(e.target.files[0])}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          disabled={uploading}
                          className="inline-flex items-center gap-2 px-3 py-2 text-xs uppercase tracking-wider border border-egyptian-gold/30 text-egyptian-gold hover:bg-egyptian-gold/10 transition-colors disabled:opacity-50"
                        >
                          {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                          {uploading ? (lang === 'ar' ? 'جاري الرفع...' : 'Uploading...') : (lang === 'ar' ? 'رفع صورة' : 'Upload Image')}
                        </button>
                        <input
                          type="text"
                          value={settings.hero_image}
                          onChange={(e) => updateField('hero_image', e.target.value)}
                          placeholder="https://... or upload above"
                          className="w-full bg-obsidian border border-warm-ivory/10 px-3 py-2 text-sm text-warm-ivory focus:border-egyptian-gold focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                )}
                {activeSec.fields.map((field) => (
                  <div key={field.key}>
                    <label className="text-xs uppercase tracking-wider text-warm-ivory/40 mb-1.5 block">{field.label}</label>
                    {field.textarea ? (
                      <textarea
                        rows={3}
                        value={settings[field.key]}
                        onChange={(e) => updateField(field.key, e.target.value)}
                        dir={field.ar ? 'rtl' : 'ltr'}
                        className="w-full bg-obsidian border border-warm-ivory/10 px-3 py-2.5 text-sm text-warm-ivory focus:border-egyptian-gold focus:outline-none transition-colors resize-none"
                      />
                    ) : (
                      <input
                        type="text"
                        value={settings[field.key]}
                        onChange={(e) => updateField(field.key, e.target.value)}
                        dir={field.ar ? 'rtl' : 'ltr'}
                        className="w-full bg-obsidian border border-warm-ivory/10 px-3 py-2.5 text-sm text-warm-ivory focus:border-egyptian-gold focus:outline-none transition-colors"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
