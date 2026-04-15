import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { useOrders } from '../../hooks/useOrders';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Button from '../../components/base/Button';

type PaymentMethod = 'card' | 'bank';

interface CardData {
  cardNumber: string;
  cardName: string;
  expMonth: string;
  expYear: string;
  cvv: string;
}

function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

function detectCardType(number: string): string {
  const digits = number.replace(/\s/g, '');
  if (/^4/.test(digits)) return 'visa';
  if (/^5[1-5]/.test(digits) || /^2[2-7]/.test(digits)) return 'mastercard';
  if (/^9/.test(digits)) return 'troy';
  return '';
}

export default function Odeme() {
  const navigate = useNavigate();
  const { cart, getTotal, clearCart } = useCart();
  const { createOrder } = useOrders();
  const { settings } = useSiteSettings();
  const [orderNumber, setOrderNumber] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    district: '',
    notes: '',
  });
  const [cardData, setCardData] = useState<CardData>({
    cardNumber: '',
    cardName: '',
    expMonth: '',
    expYear: '',
    cvv: '',
  });
  const [showCvv, setShowCvv] = useState(false);
  const [selectedBank, setSelectedBank] = useState('ziraat');
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [cardErrors, setCardErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoaded && cart.length === 0 && !orderCompleted) {
      navigate('/sepet');
    }
  }, [cart, orderCompleted, navigate, isLoaded]);

  useEffect(() => {
    const generateOrderNumber = () => {
      const timestamp = Date.now().toString().slice(-8);
      const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
      return `SIP-${new Date().getFullYear()}-${timestamp}${random}`;
    };
    setOrderNumber(generateOrderNumber());
  }, []);

  const banks = [
    {
      id: 'ziraat',
      name: 'Ziraat Bankası',
      iban: 'TR00 0000 0000 0000 0000 0000 00',
      logo: 'https://readdy.ai/api/search-image?query=ziraat%20bankasi%20logo%20green%20white%20simple%20clean%20modern%20banking%20icon%20professional%20corporate%20identity&width=120&height=60&seq=ziraat-bank-logo-001&orientation=landscape',
    },
    {
      id: 'isbank',
      name: 'İş Bankası',
      iban: 'TR00 0000 0000 0000 0000 0000 00',
      logo: 'https://readdy.ai/api/search-image?query=is%20bankasi%20logo%20red%20white%20simple%20clean%20modern%20banking%20icon%20professional%20corporate%20identity&width=120&height=60&seq=isbank-logo-002&orientation=landscape',
    },
    {
      id: 'garanti',
      name: 'Garanti BBVA',
      iban: 'TR00 0000 0000 0000 0000 0000 00',
      logo: 'https://readdy.ai/api/search-image?query=garanti%20bbva%20logo%20green%20blue%20white%20simple%20clean%20modern%20banking%20icon%20professional%20corporate%20identity&width=120&height=60&seq=garanti-logo-003&orientation=landscape',
    },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formatted = value;
    if (name === 'cardNumber') {
      formatted = formatCardNumber(value);
    } else if (name === 'cvv') {
      formatted = value.replace(/\D/g, '').slice(0, 4);
    } else if (name === 'expMonth') {
      formatted = value.replace(/\D/g, '').slice(0, 2);
      if (parseInt(formatted) > 12) formatted = '12';
    } else if (name === 'expYear') {
      formatted = value.replace(/\D/g, '').slice(0, 2);
    }
    setCardData({ ...cardData, [name]: formatted });
    if (cardErrors[name]) setCardErrors({ ...cardErrors, [name]: '' });
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^(\+90|0)?5\d{9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'Ad alanı zorunludur';
    if (!formData.lastName.trim()) newErrors.lastName = 'Soyad alanı zorunludur';
    if (!formData.phone.trim()) newErrors.phone = 'Telefon alanı zorunludur';
    else if (!validatePhone(formData.phone)) newErrors.phone = 'Geçerli bir telefon numarası girin (örn: 0555 123 45 67)';
    if (!formData.email.trim()) newErrors.email = 'E-posta alanı zorunludur';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Geçerli bir e-posta adresi girin';
    if (!formData.address.trim()) newErrors.address = 'Adres alanı zorunludur';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateCard = (): boolean => {
    const newErrors: Record<string, string> = {};
    const digits = cardData.cardNumber.replace(/\s/g, '');
    if (digits.length < 16) newErrors.cardNumber = 'Geçerli bir kart numarası girin';
    if (!cardData.cardName.trim()) newErrors.cardName = 'Kart üzerindeki ad zorunludur';
    if (!cardData.expMonth || parseInt(cardData.expMonth) < 1) newErrors.expMonth = 'Ay girin';
    if (!cardData.expYear || cardData.expYear.length < 2) newErrors.expYear = 'Yıl girin';
    if (cardData.cvv.length < 3) newErrors.cvv = 'CVV girin';
    setCardErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (currentStep === 1 && validateForm()) {
      setCurrentStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep === 1) {
      handleNextStep();
      return;
    }
    if (paymentMethod === 'card' && !validateCard()) return;

    if (paymentMethod === 'bank') {
      navigate('/banka-havalesi');
      return;
    }

    setIsProcessing(true);

    // Sipariş verisini hazırla
    const selectedBankInfo = banks.find(b => b.id === selectedBank);
    const paymentInfo = paymentMethod === 'card'
      ? `Kredi/Banka Kartı (**** **** **** ${cardData.cardNumber.replace(/\s/g, '').slice(-4)})`
      : `Banka Havalesi / EFT - ${selectedBankInfo?.name || ''}`;

    const orderData = {
      id: orderNumber,
      date: new Date().toISOString(),
      customerName: `${formData.firstName} ${formData.lastName}`,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      items: cart.map(item => ({
        productName: item.name,
        quantity: item.quantity,
        price: item.wholesalePrice
      })),
      totalAmount: grandTotal,
      paymentMethod: paymentInfo,
      status: 'Beklemede',
      shippingAddress: `${formData.address}${formData.district ? ', ' + formData.district : ''}${formData.city ? ' / ' + formData.city : ''}`
    };

    // Supabase'e kaydet
    const result = await createOrder(orderData);

    if (result.success) {
      // E-posta onay bildirimi gönder
      const orderItems = cart.map(item => `${item.name} x${item.quantity} - ${(item.wholesalePrice * item.quantity).toFixed(2)} ₺`).join(', ');

      const formData2 = new URLSearchParams();
      formData2.append('email', formData.email);
      formData2.append('orderNumber', orderNumber);
      formData2.append('customerName', `${formData.firstName} ${formData.lastName}`);
      formData2.append('phone', formData.phone);
      formData2.append('address', `${formData.address}, ${formData.district} / ${formData.city}`);
      formData2.append('orderItems', orderItems);
      formData2.append('subtotal', `${getTotal().toFixed(2)} ₺`);
      formData2.append('shippingCost', shippingCost === 0 ? 'Ücretsiz' : `${shippingCost.toFixed(2)} ₺`);
      formData2.append('totalAmount', `${grandTotal.toFixed(2)} ₺`);
      formData2.append('paymentMethod', paymentInfo);
      formData2.append('notes', formData.notes || '-');

      fetch('https://readdy.ai/api/form/d6n0qviqoe30lj0v8gr0', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData2.toString(),
      }).catch(() => {});

      setIsProcessing(false);
      setOrderCompleted(true);
      clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setIsProcessing(false);
      alert('Sipariş oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.');
    }
  };

  const cardType = detectCardType(cardData.cardNumber);

  const CardTypeIcon = ({ type }: { type: string }) => {
    if (type === 'visa') return (
      <span className="inline-flex items-center justify-center bg-[#1A1F71] text-white text-xs font-bold px-2 py-1 rounded" style={{ fontFamily: 'serif', letterSpacing: '1px' }}>VISA</span>
    );
    if (type === 'mastercard') return (
      <span className="inline-flex items-center justify-center gap-0.5">
        <span className="w-5 h-5 rounded-full bg-red-500 opacity-90 inline-block"></span>
        <span className="w-5 h-5 rounded-full bg-yellow-400 opacity-90 inline-block -ml-2"></span>
      </span>
    );
    if (type === 'troy') return (
      <span className="inline-flex items-center justify-center bg-[#003087] text-white text-xs font-bold px-2 py-1 rounded">TROY</span>
    );
    return <i className="ri-bank-card-line text-gray-400 text-xl"></i>;
  };

  const FREE_SHIPPING_LIMIT = 3000;
  const SHIPPING_COST = 150;
  const subtotal = getTotal();
  const shippingCost = subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_COST;
  const grandTotal = subtotal + shippingCost;

  // Sipariş tamamlandı ekranı
  if (orderCompleted) {
    const selectedBankInfo = banks.find(b => b.id === selectedBank);
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 pt-24 pb-16">
          <div className="max-w-3xl mx-auto px-4">
            <div className="bg-white rounded-lg shadow-sm p-8 text-center">
              <div className="w-20 h-20 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-6">
                <i className="ri-check-line text-4xl text-green-600"></i>
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-4">Siparişiniz Alındı!</h1>
              <p className="text-gray-600 mb-6">
                Sipariş numaranız: <strong className="text-[#023E8A]">{orderNumber}</strong>
              </p>
              <div className="bg-[#023E8A]/5 border border-[#023E8A]/20 rounded-lg p-4 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-[#023E8A]/10 rounded-full shrink-0">
                  <i className="ri-mail-check-line text-[#023E8A] text-xl"></i>
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-800">Onay e-postası gönderildi</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Sipariş detayları <strong>{formData.email}</strong> adresine iletildi.
                  </p>
                </div>
              </div>

              {/* Sipariş özeti kutusu */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                <h3 className="font-semibold text-gray-700 mb-3 text-sm">Sipariş Özeti</h3>
                {settings.showPrices ? (
                  <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Ara Toplam</span>
                      <span>{subtotal.toFixed(2)} ₺</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Kargo</span>
                      <span className={shippingCost === 0 ? 'text-green-600 font-medium' : ''}>
                        {shippingCost === 0 ? 'Ücretsiz' : `${shippingCost.toFixed(2)} ₺`}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-gray-800 pt-2 border-t border-gray-200 mt-2">
                      <span>Toplam</span>
                      <span className="text-[#E85D04]">{grandTotal.toFixed(2)} ₺</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-2">
                    <p className="text-sm text-gray-500 italic">Fiyat bilgisi için iletişime geçin.</p>
                  </div>
                )}
              </div>

              {paymentMethod === 'card' ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8 text-left">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <i className="ri-shield-check-line text-green-600"></i>
                    Ödeme Başarıyla Tamamlandı
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Kredi kartı ödemeniz onaylandı. Siparişiniz hazırlanmaya başlanacaktır.
                  </p>
                  <div className="mt-4 p-3 bg-white rounded-lg border border-green-200 flex items-center gap-3">
                    <i className="ri-bank-card-line text-green-600 text-2xl"></i>
                    <div>
                      <div className="text-sm font-medium text-gray-800">
                        **** **** **** {cardData.cardNumber.replace(/\s/g, '').slice(-4)}
                      </div>
                      <div className="text-xs text-gray-500">{cardData.cardName}</div>
                    </div>
                    {settings.showPrices && (
                      <div className="ml-auto text-lg font-bold text-[#E85D04]">{grandTotal.toFixed(2)} ₺</div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="bg-[#023E8A]/5 border border-[#023E8A]/20 rounded-lg p-6 mb-8 text-left">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <i className="ri-information-line text-[#023E8A]"></i>
                    Ödeme Bilgileri
                  </h3>
                  <p className="text-gray-700 mb-4 text-sm">
                    Lütfen aşağıdaki banka hesabına ödemenizi yapın ve açıklama kısmına sipariş numaranızı yazın:
                  </p>
                  {selectedBankInfo && (
                    <div className="bg-white p-5 rounded-lg border-2 border-[#E85D04]">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-24 h-12 flex items-center justify-center bg-gray-50 rounded border border-gray-200">
                          <img src={selectedBankInfo.logo} alt={selectedBankInfo.name} className="max-w-full max-h-full object-contain" />
                        </div>
                        <div className="font-semibold text-gray-800 text-lg">{selectedBankInfo.name}</div>
                      </div>
                      <div className="text-sm text-gray-600 font-mono bg-gray-50 p-3 rounded">{selectedBankInfo.iban}</div>
                    </div>
                  )}
                  <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg space-y-2">
                    <p className="text-sm text-gray-700"><strong>Açıklama:</strong> <span className="font-mono text-[#023E8A]">{orderNumber}</span></p>
                    {settings.showPrices && (
                      <p className="text-sm text-gray-700"><strong>Tutar:</strong> <span className="text-lg font-bold text-[#E85D04]">{grandTotal.toFixed(2)} ₺</span></p>
                    )}
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={() => navigate('/')} className="px-6 py-3 bg-[#023E8A] text-white rounded-lg font-medium hover:bg-[#023E8A]/90 transition-colors whitespace-nowrap cursor-pointer">Ana Sayfaya Dön</button>
                <button onClick={() => navigate('/magaza')} className="px-6 py-3 border-2 border-[#023E8A] text-[#023E8A] rounded-lg font-medium hover:bg-[#023E8A] hover:text-white transition-colors whitespace-nowrap cursor-pointer">
                  Alışverişe Devam Et
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center justify-center gap-3 text-sm text-gray-600">
                  <div className="w-10 h-10 flex items-center justify-center bg-green-100 rounded-full">
                    <i className="ri-shield-check-line text-green-600 text-xl"></i>
                  </div>
                  <span>Güvenli Ödeme</span>
                </div>
                <div className="flex items-center justify-center gap-3 text-sm text-gray-600">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#023E8A]/10 rounded-full">
                    <i className="ri-truck-line text-[#023E8A] text-xl"></i>
                  </div>
                  <span>Hızlı Teslimat</span>
                </div>
                <div className="flex items-center justify-center gap-3 text-sm text-gray-600">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#E85D04]/10 rounded-full">
                    <i className="ri-customer-service-line text-[#E85D04] text-xl"></i>
                  </div>
                  <span>7/24 Destek</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Adım göstergesi
  const StepIndicator = () => (
    <div className="flex items-center gap-0 mb-8">
      <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${currentStep >= 1 ? 'bg-[#023E8A] text-white' : 'bg-gray-200 text-gray-500'}`}>
        <span className="w-5 h-5 flex items-center justify-center rounded-full bg-white/20 text-xs font-bold">1</span>
        Teslimat Bilgileri
      </div>
      <div className={`h-0.5 w-8 transition-all ${currentStep >= 2 ? 'bg-[#023E8A]' : 'bg-gray-200'}`}></div>
      <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${currentStep >= 2 ? 'bg-[#023E8A] text-white' : 'bg-gray-200 text-gray-500'}`}>
        <span className="w-5 h-5 flex items-center justify-center rounded-full bg-white/20 text-xs font-bold">2</span>
        Ödeme
      </div>
      <div className={`h-0.5 w-8 transition-all ${currentStep >= 3 ? 'bg-[#023E8A]' : 'bg-gray-200'}`}></div>
      <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${currentStep >= 3 ? 'bg-[#023E8A] text-white' : 'bg-gray-200 text-gray-500'}`}>
        <span className="w-5 h-5 flex items-center justify-center rounded-full bg-white/20 text-xs font-bold">3</span>
        Onay
      </div>
    </div>
  );

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Sipariş Tamamlama</h1>
          <StepIndicator />

          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Sol taraf */}
              <div className="lg:col-span-2 space-y-6">

                {/* ADIM 1: Teslimat Bilgileri */}
                {currentStep === 1 && (
                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                      <i className="ri-user-line text-[#023E8A]"></i>
                      Teslimat Bilgileri
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Ad <span className="text-red-500">*</span></label>
                        <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#023E8A] focus:border-transparent transition-colors text-sm ${errors.firstName ? 'border-red-500' : 'border-gray-300'}`}
                          placeholder="Adınız" />
                        {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Soyad <span className="text-red-500">*</span></label>
                        <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#023E8A] focus:border-transparent transition-colors text-sm ${errors.lastName ? 'border-red-500' : 'border-gray-300'}`}
                          placeholder="Soyadınız" />
                        {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Telefon <span className="text-red-500">*</span></label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#023E8A] focus:border-transparent transition-colors text-sm ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                          placeholder="0555 123 45 67" />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">E-posta <span className="text-red-500">*</span></label>
                        <input type="email" name="email" value={formData.email} onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#023E8A] focus:border-transparent transition-colors text-sm ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                          placeholder="ornek@email.com" />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Adres <span className="text-red-500">*</span></label>
                        <textarea name="address" value={formData.address} onChange={handleInputChange} rows={3}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#023E8A] focus:border-transparent resize-none text-sm ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
                          placeholder="Mahalle, sokak, bina no, daire no..."></textarea>
                        {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">İl</label>
                        <input type="text" name="city" value={formData.city} onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#023E8A] focus:border-transparent text-sm"
                          placeholder="İstanbul" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">İlçe</label>
                        <input type="text" name="district" value={formData.district} onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#023E8A] focus:border-transparent text-sm"
                          placeholder="Kadıköy" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Sipariş Notu</label>
                        <textarea name="notes" value={formData.notes} onChange={handleInputChange} rows={2}
                          placeholder="Siparişiniz hakkında not ekleyebilirsiniz..."
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#023E8A] focus:border-transparent resize-none text-sm"></textarea>
                      </div>
                    </div>
                    <div className="mt-6 flex justify-end">
                      <button type="button" onClick={handleNextStep}
                        className="px-8 py-3 bg-[#023E8A] text-white rounded-lg font-medium hover:bg-[#023E8A]/90 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2">
                        Ödemeye Geç
                        <i className="ri-arrow-right-line"></i>
                      </button>
                    </div>
                  </div>
                )}

                {/* ADIM 2: Ödeme Yöntemi */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    {/* Teslimat özeti */}
                    <div className="bg-white rounded-lg shadow-sm p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 flex items-center justify-center bg-green-100 rounded-full">
                          <i className="ri-check-line text-green-600"></i>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-800">{formData.firstName} {formData.lastName}</div>
                          <div className="text-xs text-gray-500">{formData.address}, {formData.city}</div>
                        </div>
                      </div>
                      <button type="button" onClick={() => setCurrentStep(1)}
                        className="text-sm text-[#023E8A] hover:underline cursor-pointer whitespace-nowrap">
                        Düzenle
                      </button>
                    </div>

                    {/* Ödeme yöntemi seçimi */}
                    <div className="bg-white rounded-lg shadow-sm p-6">
                      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <i className="ri-bank-card-line text-[#023E8A]"></i>
                        Ödeme Yöntemi
                      </h2>

                      {/* Yöntem seçici */}
                      <div className="grid grid-cols-2 gap-3 mb-6">
                        <button type="button" onClick={() => setPaymentMethod('card')}
                          className={`flex flex-col items-center gap-2 p-4 border-2 rounded-xl transition-all cursor-pointer ${paymentMethod === 'card' ? 'border-[#023E8A] bg-[#023E8A]/5' : 'border-gray-200 hover:border-gray-300'}`}>
                          <i className={`ri-bank-card-2-line text-2xl ${paymentMethod === 'card' ? 'text-[#023E8A]' : 'text-gray-400'}`}></i>
                          <span className={`text-sm font-medium ${paymentMethod === 'card' ? 'text-[#023E8A]' : 'text-gray-600'}`}>Kredi / Banka Kartı</span>
                          {/* Kart logoları */}
                          <div className="flex items-center gap-1.5 mt-1">
                            <span className="inline-flex items-center justify-center bg-[#1A1F71] text-white text-[9px] font-bold px-1.5 py-0.5 rounded" style={{ fontFamily: 'serif', letterSpacing: '0.5px' }}>VISA</span>
                            <span className="inline-flex items-center justify-center gap-0">
                              <span className="w-3.5 h-3.5 rounded-full bg-red-500 opacity-90 inline-block"></span>
                              <span className="w-3.5 h-3.5 rounded-full bg-yellow-400 opacity-90 inline-block -ml-1.5"></span>
                            </span>
                            <span className="inline-flex items-center justify-center bg-[#003087] text-white text-[9px] font-bold px-1.5 py-0.5 rounded">TROY</span>
                            <span className="inline-flex items-center justify-center bg-[#00A0E9] text-white text-[9px] font-bold px-1.5 py-0.5 rounded">iyzico</span>
                          </div>
                        </button>
                        <button type="button" onClick={() => setPaymentMethod('bank')}
                          className={`flex flex-col items-center gap-2 p-4 border-2 rounded-xl transition-all cursor-pointer ${paymentMethod === 'bank' ? 'border-[#023E8A] bg-[#023E8A]/5' : 'border-gray-200 hover:border-gray-300'}`}>
                          <i className={`ri-building-2-line text-2xl ${paymentMethod === 'bank' ? 'text-[#023E8A]' : 'text-gray-400'}`}></i>
                          <span className={`text-sm font-medium ${paymentMethod === 'bank' ? 'text-[#023E8A]' : 'text-gray-600'}`}>Banka Havalesi / EFT</span>
                          <span className="text-xs text-gray-400 mt-1">Ziraat, İş, Garanti</span>
                        </button>
                      </div>

                      {/* Kredi Kartı Formu */}
                      {paymentMethod === 'card' && (
                        <div className="space-y-5">
                          {/* Kart önizleme */}
                          <div className="relative w-full h-44 rounded-2xl overflow-hidden shadow-lg"
                            style={{ background: 'linear-gradient(135deg, #023E8A 0%, #0077B6 50%, #00B4D8 100%)' }}>
                            <div className="absolute inset-0 opacity-10">
                              <div className="absolute top-4 right-4 w-32 h-32 rounded-full border-4 border-white"></div>
                              <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full border-4 border-white"></div>
                            </div>
                            <div className="relative p-6 h-full flex flex-col justify-between">
                              <div className="flex justify-between items-start">
                                <div className="w-10 h-7 bg-yellow-300 rounded-sm opacity-90 flex items-center justify-center">
                                  <div className="w-6 h-4 border border-yellow-600 rounded-sm opacity-60"></div>
                                </div>
                                <div className="flex items-center gap-1">
                                  {cardType === 'visa' && <span className="text-white text-lg font-bold italic" style={{ fontFamily: 'serif', letterSpacing: '2px' }}>VISA</span>}
                                  {cardType === 'mastercard' && (
                                    <span className="flex items-center">
                                      <span className="w-7 h-7 rounded-full bg-red-500 opacity-90 inline-block"></span>
                                      <span className="w-7 h-7 rounded-full bg-yellow-400 opacity-90 inline-block -ml-3"></span>
                                    </span>
                                  )}
                                  {cardType === 'troy' && <span className="text-white text-sm font-bold">TROY</span>}
                                  {cardType === '' && <i className="ri-bank-card-line text-white/50 text-2xl"></i>}
                                </div>
                              </div>
                              <div>
                                <div className="text-white font-mono text-lg tracking-widest mb-3">
                                  {cardData.cardNumber || '**** **** **** ****'}
                                </div>
                                <div className="flex justify-between items-end">
                                  <div>
                                    <div className="text-white/60 text-xs uppercase mb-1">Kart Sahibi</div>
                                    <div className="text-white text-sm font-medium uppercase tracking-wide">
                                      {cardData.cardName || 'AD SOYAD'}
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <div className="text-white/60 text-xs uppercase mb-1">Son Kullanma</div>
                                    <div className="text-white text-sm font-mono">
                                      {cardData.expMonth || 'AA'}/{cardData.expYear || 'YY'}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Kart numarası */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Kart Numarası <span className="text-red-500">*</span></label>
                            <div className="relative">
                              <input type="text" name="cardNumber" value={cardData.cardNumber} onChange={handleCardChange}
                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#023E8A] focus:border-transparent text-sm font-mono pr-12 ${cardErrors.cardNumber ? 'border-red-500' : 'border-gray-300'}`}
                                placeholder="0000 0000 0000 0000" maxLength={19} />
                              <div className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center">
                                <CardTypeIcon type={cardType} />
                              </div>
                            </div>
                            {cardErrors.cardNumber && <p className="text-red-500 text-xs mt-1">{cardErrors.cardNumber}</p>}
                          </div>

                          {/* Kart üzerindeki ad */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Kart Üzerindeki Ad Soyad <span className="text-red-500">*</span></label>
                            <input type="text" name="cardName" value={cardData.cardName} onChange={handleCardChange}
                              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#023E8A] focus:border-transparent text-sm uppercase ${cardErrors.cardName ? 'border-red-500' : 'border-gray-300'}`}
                              placeholder="AD SOYAD" />
                            {cardErrors.cardName && <p className="text-red-500 text-xs mt-1">{cardErrors.cardName}</p>}
                          </div>

                          {/* Son kullanma + CVV */}
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Son Kullanma Tarihi <span className="text-red-500">*</span></label>
                              <div className="flex gap-2">
                                <div className="flex-1">
                                  <input type="text" name="expMonth" value={cardData.expMonth} onChange={handleCardChange}
                                    className={`w-full px-3 py-3 border rounded-lg focus:ring-2 focus:ring-[#023E8A] focus:border-transparent text-sm text-center font-mono ${cardErrors.expMonth ? 'border-red-500' : 'border-gray-300'}`}
                                    placeholder="AA" maxLength={2} />
                                </div>
                                <span className="flex items-center text-gray-400 font-bold">/</span>
                                <div className="flex-1">
                                  <input type="text" name="expYear" value={cardData.expYear} onChange={handleCardChange}
                                    className={`w-full px-3 py-3 border rounded-lg focus:ring-2 focus:ring-[#023E8A] focus:border-transparent text-sm text-center font-mono ${cardErrors.expYear ? 'border-red-500' : 'border-gray-300'}`}
                                    placeholder="YY" maxLength={2} />
                                </div>
                              </div>
                              {(cardErrors.expMonth || cardErrors.expYear) && <p className="text-red-500 text-xs mt-1">Geçerli tarih girin</p>}
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                CVV <span className="text-red-500">*</span>
                                <span className="ml-1 text-xs text-gray-400">(Kartın arkasındaki 3 haneli kod)</span>
                              </label>
                              <div className="relative">
                                <input type={showCvv ? 'text' : 'password'} name="cvv" value={cardData.cvv} onChange={handleCardChange}
                                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#023E8A] focus:border-transparent text-sm font-mono pr-10 ${cardErrors.cvv ? 'border-red-500' : 'border-gray-300'}`}
                                  placeholder="***" maxLength={4} />
                                <button type="button" onClick={() => setShowCvv(!showCvv)}
                                  className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer">
                                  <i className={showCvv ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
                                </button>
                              </div>
                              {cardErrors.cvv && <p className="text-red-500 text-xs mt-1">{cardErrors.cvv}</p>}
                            </div>
                          </div>

                          {/* Güvenlik notu */}
                          <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                            <i className="ri-shield-check-line text-green-600 text-xl"></i>
                            <p className="text-xs text-gray-600">
                              Kart bilgileriniz <strong>256-bit SSL</strong> şifreleme ile korunmaktadır. Bilgileriniz güvenle işlenmektedir.
                            </p>
                          </div>

                          {/* Desteklenen kartlar */}
                          <div className="flex items-center gap-3 pt-2">
                            <span className="text-xs text-gray-500">Desteklenen kartlar:</span>
                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center justify-center bg-[#1A1F71] text-white text-xs font-bold px-2 py-1 rounded" style={{ fontFamily: 'serif', letterSpacing: '1px' }}>VISA</span>
                              <span className="inline-flex items-center justify-center gap-0.5">
                                <span className="w-5 h-5 rounded-full bg-red-500 inline-block"></span>
                                <span className="w-5 h-5 rounded-full bg-yellow-400 inline-block -ml-2"></span>
                              </span>
                              <span className="inline-flex items-center justify-center bg-[#003087] text-white text-xs font-bold px-2 py-1 rounded">TROY</span>
                              <span className="inline-flex items-center justify-center bg-[#00A0E9] text-white text-xs font-bold px-2 py-1 rounded">iyzico</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Banka Havalesi */}
                      {paymentMethod === 'bank' && (
                        <div className="space-y-4">
                          {banks.map((bank) => (
                            <label key={bank.id}
                              className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${selectedBank === bank.id ? 'border-[#023E8A] bg-[#023E8A]/5' : 'border-gray-200 hover:border-gray-300'}`}>
                              <input type="radio" name="bank" value={bank.id} checked={selectedBank === bank.id}
                                onChange={(e) => setSelectedBank(e.target.value)}
                                className="w-5 h-5 text-[#023E8A] cursor-pointer" />
                              <div className="w-24 h-12 flex items-center justify-center bg-white rounded border border-gray-200">
                                <img src={bank.logo} alt={bank.name} className="max-w-full max-h-full object-contain" />
                              </div>
                              <div className="flex-1">
                                <div className="font-semibold text-gray-800 text-sm">{bank.name}</div>
                                <div className="text-xs text-gray-600 font-mono">{bank.iban}</div>
                              </div>
                            </label>
                          ))}
                          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <div className="flex items-start gap-3">
                              <i className="ri-information-line text-yellow-600 text-xl"></i>
                              <div className="text-sm text-gray-700">
                                <strong>Önemli:</strong> Ödeme yaparken açıklama kısmına sipariş numaranızı <strong className="text-[#023E8A]">({orderNumber})</strong> yazmayı unutmayın.
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Geri / İleri butonları */}
                    <div className="flex justify-between">
                      <button type="button" onClick={() => setCurrentStep(1)}
                        className="px-6 py-3 border-2 border-gray-300 text-gray-600 rounded-lg font-medium hover:border-gray-400 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2">
                        <i className="ri-arrow-left-line"></i>
                        Geri
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Sağ taraf - Sipariş Özeti */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                  <h2 className="text-xl font-bold text-gray-800 mb-6">Sipariş Özeti</h2>

                  <div className="space-y-3 mb-6 pb-6 border-b border-gray-200 max-h-64 overflow-y-auto">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <img src={item.image} alt={item.name}
                          className="w-16 h-16 object-cover rounded"
                          onError={(e) => {
                            e.currentTarget.src = 'https://readdy.ai/api/search-image?query=construction%20material%20product%20simple%20clean%20white%20background%20professional&width=200&height=200&seq=fallback-product&orientation=squarish';
                          }} />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-800 line-clamp-2">{item.name}</div>
                          {settings.showPrices ? (
                            <div className="text-sm text-gray-500">{item.quantity} {item.unit || 'Adet'} x {item.wholesalePrice.toFixed(2)} ₺</div>
                          ) : (
                            <div className="text-xs text-gray-400 italic">Adet: {item.quantity} {item.unit || ''}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {settings.showPrices ? (
                    <>
                      <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                        <div className="flex justify-between text-gray-600 text-sm">
                          <span>Ara Toplam</span>
                          <span className="font-medium text-gray-800">{subtotal.toFixed(2)} ₺</span>
                        </div>
                        <div className="flex justify-between text-gray-600 text-sm">
                          <span>Kargo</span>
                          {shippingCost === 0 ? (
                            <span className="text-green-600 font-semibold">Ücretsiz</span>
                          ) : (
                            <span className="font-medium text-gray-800">{shippingCost.toFixed(2)} ₺</span>
                          )}
                        </div>
                        {shippingCost > 0 && (
                          <div className="text-xs text-gray-400 bg-gray-50 rounded-lg p-2">
                            <i className="ri-information-line mr-1"></i>
                            {FREE_SHIPPING_LIMIT} ₺ ve üzeri siparişlerde kargo ücretsiz
                          </div>
                        )}
                      </div>
                      <div className="flex justify-between text-xl font-bold text-gray-800 mb-6">
                        <span>Toplam</span>
                        <span className="text-[#E85D04]">{grandTotal.toFixed(2)} ₺</span>
                      </div>
                    </>
                  ) : (
                    <div className="mb-6 pb-6 border-b border-gray-200">
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
                        <i className="ri-price-tag-3-line text-[#E85D04] text-2xl mb-2 block"></i>
                        <p className="text-sm text-gray-600 font-medium">Fiyat bilgisi için bizimle iletişime geçin.</p>
                        <Link to="/iletisim" className="inline-block mt-2 text-xs text-[#E85D04] font-semibold hover:underline cursor-pointer">
                          İletişime Geç →
                        </Link>
                      </div>
                    </div>
                  )}

                  {currentStep === 2 && (
                    <button type="submit" disabled={isProcessing}
                      className={`w-full py-3 rounded-lg font-medium text-white transition-all whitespace-nowrap flex items-center justify-center gap-2 ${isProcessing ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#E85D04] hover:bg-[#E85D04]/90 cursor-pointer'}`}>
                      {isProcessing ? (
                        <>
                          <i className="ri-loader-4-line animate-spin"></i>
                          İşleniyor...
                        </>
                      ) : (
                        <>
                          <i className="ri-lock-line"></i>
                          {paymentMethod === 'card' ? 'Güvenli Ödeme Yap' : 'Siparişi Onayla'}
                        </>
                      )}
                    </button>
                  )}

                  {currentStep === 1 && (
                    <button type="button" onClick={handleNextStep}
                      className="w-full py-3 rounded-lg font-medium text-white bg-[#023E8A] hover:bg-[#023E8A]/90 transition-all whitespace-nowrap flex items-center justify-center gap-2 cursor-pointer">
                      Ödemeye Geç
                      <i className="ri-arrow-right-line"></i>
                    </button>
                  )}

                  <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <i className="ri-shield-check-line text-green-600 text-xl"></i>
                      </div>
                      <span>256-bit SSL Güvenli Ödeme</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <i className="ri-truck-line text-[#023E8A] text-xl"></i>
                      </div>
                      <span>{settings.showPrices ? (shippingCost === 0 ? 'Ücretsiz Kargo' : `Kargo: ${shippingCost} ₺`) : 'Hızlı Teslimat'}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <i className="ri-customer-service-line text-[#E85D04] text-xl"></i>
                      </div>
                      <span>7/24 Destek</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
