import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export type SiteSettings = {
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

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    supabase
      .from('site_settings')
      .select('*')
      .eq('id', 1)
      .maybeSingle()
      .then(({ data }) => {
        if (data) setSettings(data as unknown as SiteSettings);
      });
  }, []);

  return settings;
}
