import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface Product {
  id: number;
  name: string;
  category: string;
  categorySlug: string;
  description: string;
  image: string;
  retailPrice: number;
  wholesalePrice: number;
  stock: number;
  unit: string;
  specs: string[];
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error: err } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: true });

      if (err) throw err;

      const mapped: Product[] = (data || []).map((row: any) => ({
        id: row.id,
        name: row.name,
        category: row.category,
        categorySlug: row.category_slug,
        description: row.description,
        image: row.image,
        retailPrice: Number(row.retail_price),
        wholesalePrice: Number(row.wholesale_price),
        stock: row.stock,
        unit: row.unit,
        specs: row.specs || [],
      }));

      setProducts(mapped);
    } catch {
      setError('Ürünler yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const createProduct = async (productData: Omit<Product, 'id'>) => {
    try {
      const { data, error: err } = await supabase.from('products').insert([{
        name: productData.name,
        category: productData.category,
        category_slug: productData.categorySlug,
        description: productData.description,
        image: productData.image,
        retail_price: productData.retailPrice,
        wholesale_price: productData.wholesalePrice,
        stock: productData.stock,
        unit: productData.unit,
        specs: productData.specs,
      }]).select().maybeSingle();

      if (err) throw err;
      await fetchProducts();
      return { success: true, data };
    } catch {
      return { success: false, error: 'Ürün eklenemedi' };
    }
  };

  const updateProduct = async (id: number, productData: Partial<Product>) => {
    try {
      const updateObj: any = {};
      if (productData.name !== undefined) updateObj.name = productData.name;
      if (productData.category !== undefined) updateObj.category = productData.category;
      if (productData.categorySlug !== undefined) updateObj.category_slug = productData.categorySlug;
      if (productData.description !== undefined) updateObj.description = productData.description;
      if (productData.image !== undefined) updateObj.image = productData.image;
      if (productData.retailPrice !== undefined) updateObj.retail_price = productData.retailPrice;
      if (productData.wholesalePrice !== undefined) updateObj.wholesale_price = productData.wholesalePrice;
      if (productData.stock !== undefined) updateObj.stock = productData.stock;
      if (productData.unit !== undefined) updateObj.unit = productData.unit;
      if (productData.specs !== undefined) updateObj.specs = productData.specs;

      const { error: err } = await supabase
        .from('products')
        .update(updateObj)
        .eq('id', id);

      if (err) {
        console.error('updateProduct error:', err);
        throw err;
      }

      await fetchProducts();
      return { success: true };
    } catch (e) {
      console.error('updateProduct catch:', e);
      return { success: false, error: 'Ürün güncellenemedi' };
    }
  };

  const deleteProduct = async (id: number) => {
    try {
      const { data, error: err } = await supabase
        .from('products')
        .delete()
        .eq('id', id)
        .select();

      if (err) {
        console.error('deleteProduct error:', err);
        throw err;
      }
      if (!data || data.length === 0) {
        console.error('deleteProduct: no rows deleted for id', id);
        return { success: false, error: 'Silinecek ürün bulunamadı' };
      }
      setProducts(prev => prev.filter(p => p.id !== id));
      return { success: true };
    } catch (e) {
      console.error('deleteProduct catch:', e);
      return { success: false, error: 'Ürün silinemedi' };
    }
  };

  return { products, loading, error, createProduct, updateProduct, deleteProduct, refetch: fetchProducts };
}
