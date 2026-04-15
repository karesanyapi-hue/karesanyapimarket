import { useState, useEffect } from 'react';

export interface CartItem {
  id: string;
  name: string;
  image: string;
  retailPrice: number;
  wholesalePrice: number;
  quantity: number;
  category: string;
  unit?: string;
}

export const useCart = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // İlk yükleme - localStorage'dan sepeti oku
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCart(parsedCart);
      } catch (error) {
        console.error('Sepet yüklenirken hata:', error);
        setCart([]);
      }
    }
    setIsLoaded(true);
  }, []);

  // Sepet güncellendiğinde localStorage'a kaydet ve event tetikle
  const updateCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    // Header ve diğer bileşenlerin anlık güncellenmesi için event
    window.dispatchEvent(new Event('cartUpdated'));
  };

  // Sepete ürün ekle
  const addToCart = (item: Omit<CartItem, 'quantity'>, quantity: number = 1) => {
    const existingItem = cart.find(i => i.id === item.id);
    if (existingItem) {
      // Mevcut ürünün miktarını artır
      updateCart(
        cart.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
        )
      );
    } else {
      // Yeni ürün ekle
      updateCart([...cart, { ...item, quantity, unit: item.unit || 'Adet' }]);
    }
  };

  // Sepetten ürün sil
  const removeFromCart = (id: string) => {
    updateCart(cart.filter(item => item.id !== id));
  };

  // Ürün miktarını güncelle
  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      // Miktar 0 veya negatifse ürünü sil
      removeFromCart(id);
    } else {
      updateCart(
        cart.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      );
    }
  };

  // Sepeti tamamen temizle
  const clearCart = () => {
    updateCart([]);
  };

  // Toplam fiyat hesapla (toptan fiyat üzerinden)
  const getTotal = () => {
    return cart.reduce((sum, item) => sum + item.wholesalePrice * item.quantity, 0);
  };

  // Toplam ürün adedi
  const getItemCount = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  return {
    cart,
    isLoaded,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotal,
    getItemCount,
  };
};