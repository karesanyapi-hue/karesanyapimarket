import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface PageContent {
  id: number;
  key: string;
  value: any;
  updated_at: string;
}

export const usePageContents = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // İçerik getir
  const fetchContent = async (key: string) => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('page_contents')
        .select('*')
        .eq('key', key)
        .maybeSingle();

      if (fetchError) throw fetchError;

      // Eğer veri yoksa localStorage'dan al ve Supabase'e kaydet
      if (!data) {
        const localData = localStorage.getItem(key);
        if (localData) {
          const parsedData = JSON.parse(localData);
          await saveContent(key, parsedData);
          return parsedData;
        }
        return null;
      }

      return data.value;
    } catch (err: any) {
      setError(err.message);
      console.error('İçerik getirme hatası:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // İçerik kaydet
  const saveContent = async (key: string, value: any) => {
    try {
      setLoading(true);
      setError(null);

      const { error: upsertError } = await supabase
        .from('page_contents')
        .upsert(
          {
            key,
            value,
            updated_at: new Date().toISOString(),
          },
          {
            onConflict: 'key',
          }
        );

      if (upsertError) throw upsertError;

      return true;
    } catch (err: any) {
      setError(err.message);
      console.error('İçerik kaydetme hatası:', err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Tüm içerikleri getir
  const fetchAllContents = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('page_contents')
        .select('*');

      if (fetchError) throw fetchError;

      return data || [];
    } catch (err: any) {
      setError(err.message);
      console.error('Tüm içerikleri getirme hatası:', err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    fetchContent,
    saveContent,
    fetchAllContents,
  };
};