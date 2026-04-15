import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  productCount: number;
}

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error: err } = await supabase
        .from('categories')
        .select('*')
        .order('name', { ascending: true });

      if (err) throw err;

      const mapped: Category[] = (data || []).map((row: any) => ({
        id: row.id,
        name: row.name,
        slug: row.slug,
        description: row.description,
        icon: row.icon,
        color: row.color,
        productCount: row.product_count,
      }));

      setCategories(mapped);
    } catch {
      setError('Kategoriler yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const createCategory = async (catData: Omit<Category, 'id'>) => {
    try {
      const newId = Date.now().toString();
      const { error: err } = await supabase.from('categories').insert([{
        id: newId,
        name: catData.name,
        slug: catData.slug,
        description: catData.description,
        icon: catData.icon,
        color: catData.color,
        product_count: catData.productCount,
      }]);
      if (err) throw err;
      await fetchCategories();
      return { success: true };
    } catch {
      return { success: false, error: 'Kategori eklenemedi' };
    }
  };

  const updateCategory = async (id: string, catData: Partial<Category>) => {
    try {
      const updateObj: any = {};
      if (catData.name !== undefined) updateObj.name = catData.name;
      if (catData.slug !== undefined) updateObj.slug = catData.slug;
      if (catData.description !== undefined) updateObj.description = catData.description;
      if (catData.icon !== undefined) updateObj.icon = catData.icon;
      if (catData.color !== undefined) updateObj.color = catData.color;
      if (catData.productCount !== undefined) updateObj.product_count = catData.productCount;

      const { error: err } = await supabase.from('categories').update(updateObj).eq('id', id);
      if (err) throw err;
      setCategories(prev => prev.map(c => c.id === id ? { ...c, ...catData } : c));
      return { success: true };
    } catch {
      return { success: false, error: 'Kategori güncellenemedi' };
    }
  };

  const deleteCategory = async (id: string) => {
    try {
      const { error: err } = await supabase.from('categories').delete().eq('id', id);
      if (err) throw err;
      setCategories(prev => prev.filter(c => c.id !== id));
      return { success: true };
    } catch {
      return { success: false, error: 'Kategori silinemedi' };
    }
  };

  return { categories, loading, error, createCategory, updateCategory, deleteCategory, refetch: fetchCategories };
}
