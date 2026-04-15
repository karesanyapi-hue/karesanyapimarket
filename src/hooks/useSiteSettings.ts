import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface SiteSettings {
  logo: string;
  siteTitle: string;
  siteDescription: string;
  phone: string;
  email: string;
  address: string;
  facebook: string;
  instagram: string;
  whatsapp: string;
  freeShippingLimit: number;
  footerCopyright: string;
  maintenanceMode: boolean;
  showPrices: boolean;
}

const defaultSettings: SiteSettings = {
  logo: 'https://static.readdy.ai/image/462a574349d19c517babfc55bf63e079/d5ea51b3d2f6240b3d4c255127ae83ae.png',
  siteTitle: 'KYM Gıda',
  siteDescription: 'Taze ve kaliteli gıda ürünleri',
  phone: '+90 (555) 123 45 67',
  email: 'info@kymgida.com',
  address: 'Örnek Mahallesi, Gıda Caddesi No:123, İstanbul',
  facebook: 'https://facebook.com',
  instagram: 'https://instagram.com',
  whatsapp: 'https://wa.me/905551234567',
  freeShippingLimit: 3000,
  footerCopyright: '© 2024 KYM Gıda. Tüm hakları saklıdır.',
  maintenanceMode: false,
  showPrices: true,
};

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error: err } = await supabase
        .from('site_settings')
        .select('*')
        .eq('id', 1)
        .maybeSingle();

      if (err) throw err;

      if (data) {
        setSettings({
          logo: data.logo || defaultSettings.logo,
          siteTitle: data.site_title || defaultSettings.siteTitle,
          siteDescription: data.site_description || defaultSettings.siteDescription,
          phone: data.phone || defaultSettings.phone,
          email: data.email || defaultSettings.email,
          address: data.address || defaultSettings.address,
          facebook: data.facebook || defaultSettings.facebook,
          instagram: data.instagram || defaultSettings.instagram,
          whatsapp: data.whatsapp || defaultSettings.whatsapp,
          freeShippingLimit: Number(data.free_shipping_limit) || defaultSettings.freeShippingLimit,
          footerCopyright: data.footer_copyright || defaultSettings.footerCopyright,
          maintenanceMode: data.maintenance_mode || false,
          showPrices: data.show_prices !== undefined ? data.show_prices : true,
        });
      }
    } catch {
      setError('Ayarlar yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const saveSettings = async (newSettings: SiteSettings) => {
    try {
      const payload = {
        id: 1,
        logo: newSettings.logo,
        site_title: newSettings.siteTitle,
        site_description: newSettings.siteDescription,
        phone: newSettings.phone,
        email: newSettings.email,
        address: newSettings.address,
        facebook: newSettings.facebook,
        instagram: newSettings.instagram,
        whatsapp: newSettings.whatsapp,
        free_shipping_limit: newSettings.freeShippingLimit,
        footer_copyright: newSettings.footerCopyright,
        maintenance_mode: newSettings.maintenanceMode,
        show_prices: newSettings.showPrices,
        updated_at: new Date().toISOString(),
      };

      const { error: err } = await supabase
        .from('site_settings')
        .upsert(payload, { onConflict: 'id' });

      if (err) throw err;
      setSettings(newSettings);
      return { success: true };
    } catch {
      return { success: false, error: 'Ayarlar kaydedilemedi' };
    }
  };

  return { settings, loading, error, saveSettings, refetch: fetchSettings };
}
