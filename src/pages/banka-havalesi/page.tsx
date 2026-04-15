import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import { usePageContents } from '../../hooks/usePageContents';

interface BankAccount {
  id: string;
  name: string;
  iban: string;
  accountName: string;
  branch: string;
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

export default function BankaHavalesiPage() {
  const [copiedIban, setCopiedIban] = useState<string | null>(null);

  const defaultBanks: BankAccount[] = [
    {
      id: 'qnb',
      name: 'QNB Finansbank',
      iban: 'TR46 0011 1000 0000 0065 2141 38',
      accountName: 'KARESAN GAYRIMENKUL TEK. İNŞ. YAPI TAAH. İŞL. SAN. VE TİC. LTD. ŞTİ.',
      branch: '',
      icon: 'ri-bank-line',
      color: '#8B0000',
      bgColor: '#fff5f5',
      borderColor: '#fecaca',
    },
    {
      id: 'garanti',
      name: 'Garanti BBVA',
      iban: 'TR93 0006 2001 0460 0006 2939 67',
      accountName: 'KARESAN GAYRIMENKUL TEK. İNŞ. YAPI TAAH. İŞL. SAN. VE TİC. LTD. ŞTİ.',
      branch: '',
      icon: 'ri-bank-line',
      color: '#00A651',
      bgColor: '#f0fdf4',
      borderColor: '#bbf7d0',
    },
    {
      id: 'yapikredi',
      name: 'YapıKredi Bankası',
      iban: 'TR73 0006 7010 0000 0007 9189 584',
      accountName: 'KARESAN GAYRIMENKUL TEK. İNŞ. YAPI TAAH. İŞL. SAN. VE TİC. LTD. ŞTİ.',
      branch: '',
      icon: 'ri-bank-line',
      color: '#003087',
      bgColor: '#eff6ff',
      borderColor: '#bfdbfe',
    },
  ];

  const { content: bankAccountsContent, loading: banksLoading } = usePageContents('bank_accounts');
  const [banks, setBanks] = useState<BankAccount[]>(defaultBanks);

  useEffect(() => {
    if (!banksLoading && bankAccountsContent) {
      setBanks(bankAccountsContent);
    }
  }, [bankAccountsContent, banksLoading]);

  const handleCopy = (iban: string, bankId: string) => {
    navigator.clipboard.writeText(iban.replace(/\s/g, ''));
    setCopiedIban(bankId);
    setTimeout(() => setCopiedIban(null), 2000);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 pt-24 pb-16">
        {/* Hero */}
        <div className="bg-gradient-to-br from-[#023E8A] to-[#0077B6] text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="w-20 h-20 flex items-center justify-center bg-white/10 rounded-full mx-auto mb-6">
              <i className="ri-bank-line text-4xl"></i>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Banka Havalesi / EFT</h1>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              Aşağıdaki banka hesaplarından birine ödeme yaparak siparişinizi tamamlayabilirsiniz.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          {/* Önemli Bilgi */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-12 flex items-start gap-4">
            <div className="w-10 h-10 flex items-center justify-center bg-amber-100 rounded-full flex-shrink-0">
              <i className="ri-information-line text-xl text-amber-600"></i>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">Ödeme Yaparken Dikkat Edin</h3>
              <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                <li>Açıklama kısmına mutlaka <strong>sipariş numaranızı</strong> yazın.</li>
                <li>Ödeme yapıldıktan sonra siparişiniz en geç <strong>1 iş günü</strong> içinde onaylanır.</li>
                <li>Havale/EFT işlemlerinde banka komisyonu alıcıya aittir.</li>
                <li>Ödeme dekontu için <a href="mailto:info@karesanyapimarket.com" className="text-[#0077B6] underline">info@karesanyapimarket.com</a> adresine e-posta gönderebilirsiniz.</li>
              </ul>
            </div>
          </div>

          {/* Banka Hesapları */}
          <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <i className="ri-bank-card-line text-[#0077B6]"></i>
            Banka Hesap Bilgileri
          </h2>

          <div className="grid md:grid-cols-1 gap-6 mb-16 max-w-3xl">
            {banks.map((bank) => (
              <div
                key={bank.id}
                className="rounded-xl border p-6 hover:shadow-md transition-shadow"
                style={{ backgroundColor: bank.bgColor, borderColor: bank.borderColor }}
              >
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-14 h-14 flex items-center justify-center rounded-xl text-white flex-shrink-0"
                      style={{ backgroundColor: bank.color }}
                    >
                      <i className={`${bank.icon} text-2xl`}></i>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{bank.name}</h3>
                      {bank.branch && <p className="text-sm text-gray-600">{bank.branch}</p>}
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between bg-white rounded-lg px-4 py-3 border border-gray-200">
                    <div>
                      <p className="text-xs text-gray-500 mb-0.5">Hesap Adı</p>
                      <p className="font-semibold text-gray-900 text-sm">{bank.accountName}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between bg-white rounded-lg px-4 py-3 border border-gray-200">
                    <div>
                      <p className="text-xs text-gray-500 mb-0.5">IBAN</p>
                      <p className="font-mono font-bold text-gray-900 tracking-wider">{bank.iban}</p>
                    </div>
                    <button
                      onClick={() => handleCopy(bank.iban, bank.id)}
                      className="ml-4 flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap cursor-pointer"
                      style={{
                        backgroundColor: copiedIban === bank.id ? '#16a34a' : bank.color,
                        color: '#fff',
                      }}
                    >
                      <i className={`${copiedIban === bank.id ? 'ri-check-line' : 'ri-file-copy-line'}`}></i>
                      {copiedIban === bank.id ? 'Kopyalandı!' : 'Kopyala'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* QR Kod Bölümü */}
          <div className="bg-gradient-to-br from-[#023E8A] to-[#0077B6] rounded-2xl p-8 text-white mb-16 max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 flex items-center justify-center bg-white/10 rounded-xl">
                <i className="ri-qr-code-line text-3xl"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold">QR Kod ile Ödeme</h3>
                <p className="text-blue-100 text-sm">Mobil bankacılık uygulamanızla tarayın</p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 flex flex-col sm:flex-row items-center gap-6">
              <div className="w-40 h-40 flex-shrink-0 bg-gray-100 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="text-center">
                  <i className="ri-qr-code-line text-5xl text-gray-400 block mb-2"></i>
                  <p className="text-xs text-gray-500">QR Kod</p>
                </div>
              </div>
              <div className="text-gray-700">
                <p className="font-semibold text-gray-900 mb-2">Nasıl Kullanılır?</p>
                <ol className="text-sm space-y-2 list-decimal list-inside">
                  <li>Mobil bankacılık uygulamanızı açın</li>
                  <li>QR kod ile ödeme seçeneğini seçin</li>
                  <li>Kodu tarayın ve tutarı girin</li>
                  <li>Açıklama kısmına sipariş numaranızı yazın</li>
                  <li>Ödemeyi onaylayın</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Ödeme Adımları */}
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <i className="ri-list-ordered text-[#E85D04]"></i>
              Ödeme Adımları
            </h2>
            <div className="space-y-4">
              {[
                { step: 1, title: 'Sipariş Verin', desc: 'Sepetinizi oluşturun ve sipariş formunu doldurun. Sipariş numaranızı not alın.', icon: 'ri-shopping-cart-line' },
                { step: 2, title: 'Havale / EFT Yapın', desc: 'Yukarıdaki banka hesaplarından birine sipariş tutarını gönderin. Açıklamaya sipariş numaranızı yazmayı unutmayın.', icon: 'ri-bank-line' },
                { step: 3, title: 'Dekontu Gönderin', desc: 'Ödeme dekontunu info@karesanyapimarket.com adresine e-posta ile gönderin (isteğe bağlı).', icon: 'ri-mail-send-line' },
                { step: 4, title: 'Siparişiniz Onaylanır', desc: 'Ödemeniz doğrulandıktan sonra siparişiniz hazırlanır ve kargoya verilir.', icon: 'ri-checkbox-circle-line' },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-5 bg-gray-50 rounded-xl p-5 border border-gray-100">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#0077B6] text-white rounded-xl flex-shrink-0 font-bold text-lg">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <i className={`${item.icon} text-[#E85D04] text-lg`}></i>
                      <h4 className="font-bold text-gray-900">{item.title}</h4>
                    </div>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-gray-600 mb-6">Sorunuz mu var? Bize ulaşın, yardımcı olalım.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/iletisim"
                className="inline-flex items-center gap-2 bg-[#0077B6] hover:bg-[#023E8A] text-white px-8 py-3 rounded-xl font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <i className="ri-customer-service-2-line"></i>
                İletişime Geç
              </Link>
              <Link
                to="/magaza"
                className="inline-flex items-center gap-2 border-2 border-[#0077B6] text-[#0077B6] hover:bg-[#0077B6] hover:text-white px-8 py-3 rounded-xl font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <i className="ri-store-2-line"></i>
                Alışverişe Devam Et
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}