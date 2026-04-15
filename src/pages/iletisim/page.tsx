import { useState, useEffect } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import { usePageContents } from '../../hooks/usePageContents';

interface ContactInfo {
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  workingHours: string;
  mapUrl: string;
}

export default function IletisimPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const defaultContactInfo: ContactInfo = {
    address: 'Halkalı Merkez Mahallesi\nÇeşme Sokak No: 13 E\nKüçükçekmece / İstanbul\nTürkiye',
    phone: '+90 532 500 38 69',
    whatsapp: '+90 532 500 38 69',
    email: 'info@karesanyapimarket.com',
    workingHours: 'Pzt - Cmt: 08:00 - 19:00\nPazar: 09:00 - 17:00',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.5!2d28.7897!3d41.0082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14b55f8b6e8b8b8b%3A0x0!2sHalkal%C4%B1+Merkez+Mah.+1.+%C3%87e%C5%9Fme+Sk.+No%3A13E%2C+K%C3%BC%C3%A7%C3%BCk%C3%A7ekmece%2C+%C4%B0stanbul!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str&q=Halkal%C4%B1+Merkez+Mah.+1.+%C3%87e%C5%9Fme+Sk.+No:13E,+K%C3%BC%C3%A7%C3%BCk%C3%A7ekmece,+%C4%B0stanbul'
  };

  const { content: contactInfoContent, loading: contactLoading } = usePageContents('contact_info');
  const [contactInfo, setContactInfo] = useState<ContactInfo>(defaultContactInfo);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!contactLoading && contactInfoContent) {
      setContactInfo(contactInfoContent);
    }
  }, [contactInfoContent, contactLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Lütfen tüm alanları doldurun.');
      return;
    }

    if (formData.message.length > 500) {
      alert('Mesajınız 500 karakterden uzun olamaz.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const form = new FormData();
      form.append('name', formData.name);
      form.append('email', formData.email);
      form.append('subject', formData.subject);
      form.append('message', formData.message);

      const response = await fetch('https://readdy.ai/api/form/d6mce614a3uojp5fgmjg', {
        method: 'POST',
        body: new URLSearchParams(form as any)
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-[#023E8A] via-[#0353A4] to-[#0466C8] text-white pt-36 pb-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">İletişim</h1>
            <p className="text-lg md:text-xl text-white/90">
              Sorularınız için bize ulaşın, size yardımcı olmaktan mutluluk duyarız
            </p>
          </div>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="py-16 bg-gradient-to-br from-[#F8F9FA] to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { icon: 'ri-map-pin-line', title: 'Adres', content: contactInfo.address, link: null },
              { icon: 'ri-phone-line', title: 'Telefon', content: contactInfo.phone, link: `tel:${contactInfo.phone.replace(/\s/g, '')}` },
              { icon: 'ri-whatsapp-line', title: 'WhatsApp', content: contactInfo.whatsapp, link: `https://wa.me/${contactInfo.whatsapp.replace(/\s|\+/g, '')}` },
              { icon: 'ri-mail-line', title: 'E-posta', content: contactInfo.email, link: `mailto:${contactInfo.email}` },
              { icon: 'ri-time-line', title: 'Çalışma Saatleri', content: contactInfo.workingHours, link: null },
            ].map((info, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-14 h-14 flex items-center justify-center ${info.title === 'WhatsApp' ? 'bg-gradient-to-br from-[#25D366] to-[#128C7E]' : 'bg-gradient-to-br from-[#E85D04] to-[#DC2F02]'} text-white rounded-xl mb-4`}>
                  <i className={`${info.icon} text-2xl`}></i>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{info.title}</h3>
                {info.link ? (
                  <a href={info.link} target={info.title === 'WhatsApp' ? '_blank' : undefined} rel={info.title === 'WhatsApp' ? 'noopener noreferrer' : undefined} className="text-gray-600 hover:text-[#E85D04] transition-colors cursor-pointer whitespace-pre-line text-sm">
                    {info.content}
                  </a>
                ) : (
                  <p className="text-gray-600 whitespace-pre-line text-sm">{info.content}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Form & Map */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Bize Mesaj Gönderin</h2>
                <p className="text-gray-600">
                  Sorularınız, önerileriniz veya talepleriniz için aşağıdaki formu doldurabilirsiniz.
                </p>
              </div>

              <form id="contact-form" data-readdy-form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Ad Soyad <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E85D04] focus:border-transparent outline-none transition-all text-sm"
                    placeholder="Adınız ve soyadınız"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    E-posta <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E85D04] focus:border-transparent outline-none transition-all text-sm"
                    placeholder="ornek@email.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                    Konu <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E85D04] focus:border-transparent outline-none transition-all text-sm"
                    placeholder="Mesajınızın konusu"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Mesaj <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    maxLength={500}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E85D04] focus:border-transparent outline-none transition-all resize-none text-sm"
                    placeholder="Mesajınızı buraya yazın..."
                    required
                  ></textarea>
                  <div className="text-right text-xs text-gray-500 mt-1">
                    {formData.message.length}/500 karakter
                  </div>
                </div>

                {submitStatus === 'success' && (
                  <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-2">
                    <i className="ri-checkbox-circle-line text-xl"></i>
                    <span>Mesajınız başarıyla gönderildi. En kısa sürede size dönüş yapacağız.</span>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex items-center gap-2">
                    <i className="ri-error-warning-line text-xl"></i>
                    <span>Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-[#E85D04] to-[#DC2F02] hover:from-[#DC2F02] hover:to-[#D00000] text-white px-8 py-4 rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <>
                      <i className="ri-loader-4-line text-xl animate-spin"></i>
                      Gönderiliyor...
                    </>
                  ) : (
                    <>
                      <i className="ri-send-plane-fill text-xl"></i>
                      Mesaj Gönder
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Map */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Konumumuz</h2>
                <p className="text-gray-600">
                  Mağazamızı ziyaret etmek isterseniz, aşağıdaki haritadan konumumuzu görebilirsiniz.
                </p>
              </div>

              <div className="bg-gray-100 rounded-xl overflow-hidden shadow-md h-[500px]">
                <iframe
                  src={contactInfo.mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="KARESAN YAPI MARKET Konum"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="bg-gradient-to-br from-[#023E8A] via-[#0353A4] to-[#0466C8] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Hızlı Destek İçin Bizi Arayın</h2>
            <p className="text-lg text-white/90 mb-8">
              Acil sorularınız için telefon veya WhatsApp ile bize ulaşabilir, anında destek alabilirsiniz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="inline-flex items-center justify-center gap-2 bg-[#E85D04] hover:bg-[#DC2F02] text-white px-6 py-3 rounded-xl font-bold text-base transition-colors whitespace-nowrap cursor-pointer">
                <i className="ri-phone-line text-xl"></i>
                {contactInfo.phone}
              </a>
              <a href={`https://wa.me/${contactInfo.whatsapp.replace(/\s|\+/g, '')}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 rounded-xl font-bold text-base transition-colors whitespace-nowrap cursor-pointer">
                <i className="ri-whatsapp-line text-xl"></i>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}