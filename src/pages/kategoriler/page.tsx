import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import { categories } from '../../mocks/products';

export default function Kategoriler() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Page Header */}
      <section className="pt-32 pb-12 bg-gradient-to-br from-[#0077B6] to-[#023E8A] text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Ürün Kategorileri</h1>
          <p className="text-lg text-gray-200">
            İhtiyacınız olan ürünleri kategorilere göre kolayca bulun
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 bg-gray-50 flex-grow">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Link 
                key={category.id} 
                to={`/kategoriler/${category.slug}`}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-full">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
                      <p className="text-sm text-gray-200 flex items-center gap-2">
                        <i className="ri-box-3-line"></i>
                        {category.productCount} Ürün
                      </p>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 mb-4">{category.description}</p>
                    <div className="flex items-center text-[#0077B6] font-medium group-hover:text-[#E85D04] transition-colors">
                      Ürünleri Görüntüle
                      <i className="ri-arrow-right-line ml-2 group-hover:translate-x-2 transition-transform"></i>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Geniş Ürün Yelpazesi</h2>
            <p className="text-gray-600 mb-8">
              KARESAN YAPI MARKET olarak, inşaat, hırdavat ve nalburiye sektöründe ihtiyaç duyabileceğiniz 
              tüm ürünleri tek çatı altında topluyoruz. Profesyonel ustalar, inşaat firmaları ve bireysel 
              müşteriler için kaliteli ürünler ve uygun fiyatlar sunuyoruz.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="p-6 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 flex items-center justify-center bg-[#E85D04]/10 rounded-full mx-auto mb-4">
                  <i className="ri-checkbox-circle-line text-2xl text-[#E85D04]"></i>
                </div>
                <h3 className="font-semibold mb-2">Kaliteli Ürünler</h3>
                <p className="text-sm text-gray-600">Güvenilir markalardan seçilmiş ürünler</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 flex items-center justify-center bg-[#0077B6]/10 rounded-full mx-auto mb-4">
                  <i className="ri-price-tag-3-line text-2xl text-[#0077B6]"></i>
                </div>
                <h3 className="font-semibold mb-2">Uygun Fiyatlar</h3>
                <p className="text-sm text-gray-600">Toptan ve perakende avantajlı fiyatlar</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 flex items-center justify-center bg-[#E85D04]/10 rounded-full mx-auto mb-4">
                  <i className="ri-customer-service-2-line text-2xl text-[#E85D04]"></i>
                </div>
                <h3 className="font-semibold mb-2">Profesyonel Destek</h3>
                <p className="text-sm text-gray-600">Uzman ekibimiz her zaman yanınızda</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
