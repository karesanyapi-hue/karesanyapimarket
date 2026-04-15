import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface OrderItem {
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  date: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: string;
  status: string;
  shippingAddress: string;
  created_at?: string;
}

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error: err } = await supabase
        .from('orders')
        .select('*')
        .order('date', { ascending: false });

      if (err) throw err;

      const mapped: Order[] = (data || []).map((row: any) => ({
        id: row.id,
        date: row.date,
        customerName: row.customer_name,
        customerEmail: row.customer_email,
        customerPhone: row.customer_phone,
        items: row.items,
        totalAmount: Number(row.total_amount),
        paymentMethod: row.payment_method,
        status: row.status,
        shippingAddress: row.shipping_address,
        created_at: row.created_at,
      }));

      setOrders(mapped);
    } catch {
      setError('Siparişler yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const createOrder = async (orderData: Omit<Order, 'created_at'>) => {
    try {
      const { data, error: err } = await supabase.from('orders').insert([{
        id: orderData.id,
        date: orderData.date,
        customer_name: orderData.customerName,
        customer_email: orderData.customerEmail,
        customer_phone: orderData.customerPhone,
        items: orderData.items,
        total_amount: orderData.totalAmount,
        payment_method: orderData.paymentMethod,
        status: orderData.status,
        shipping_address: orderData.shippingAddress,
      }]).select().maybeSingle();

      if (err) throw err;
      await fetchOrders();
      return { success: true, data };
    } catch {
      return { success: false, error: 'Sipariş oluşturulamadı' };
    }
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const { error: err } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId);

      if (err) throw err;
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
      return { success: true };
    } catch {
      return { success: false, error: 'Durum güncellenemedi' };
    }
  };

  const getOrderStats = () => {
    const totalOrders = orders.length;
    const pending = orders.filter(o => o.status === 'Beklemede').length;
    const confirmed = orders.filter(o => o.status === 'Onaylandı').length;
    const shipping = orders.filter(o => o.status === 'Kargoda').length;
    const delivered = orders.filter(o => o.status === 'Teslim Edildi').length;
    const cancelled = orders.filter(o => o.status === 'İptal').length;
    const totalRevenue = orders
      .filter(o => o.status !== 'İptal')
      .reduce((sum, order) => sum + order.totalAmount, 0);

    return { totalOrders, pending, confirmed, shipping, delivered, cancelled, totalRevenue };
  };

  return { orders, loading, error, createOrder, updateOrderStatus, getOrderStats, refetch: fetchOrders };
}
