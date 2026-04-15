import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Sabit kullanıcı adı ve şifre kontrolü
    if (username === 'admin' && password === 'kym2024') {
      localStorage.setItem('adminAuth', 'true');
      setTimeout(() => {
        navigate('/admin');
      }, 500);
    } else {
      setError('Kullanıcı adı veya şifre hatalı!');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-teal-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img 
            src="https://static.readdy.ai/image/462a574349d19c517babfc55bf63e079/d5ea51b3d2f6240b3d4c255127ae83ae.png" 
            alt="KYM Logo" 
            className="h-16 mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-gray-900">Admin Paneli</h1>
          <p className="text-sm text-gray-600 mt-2">Yönetim paneline giriş yapın</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Kullanıcı Adı */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                Kullanıcı Adı
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="ri-user-line text-gray-400 text-lg"></i>
                </div>
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
                  placeholder="Kullanıcı adınızı girin"
                  required
                />
              </div>
            </div>

            {/* Şifre */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Şifre
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="ri-lock-line text-gray-400 text-lg"></i>
                </div>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
                  placeholder="Şifrenizi girin"
                  required
                />
              </div>
            </div>

            {/* Hata Mesajı */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2 text-sm">
                <i className="ri-error-warning-line text-lg"></i>
                <span>{error}</span>
              </div>
            )}

            {/* Giriş Butonu */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {loading ? (
                <>
                  <i className="ri-loader-4-line animate-spin text-lg"></i>
                  <span>Giriş yapılıyor...</span>
                </>
              ) : (
                <>
                  <i className="ri-login-box-line text-lg"></i>
                  <span>Giriş Yap</span>
                </>
              )}
            </button>
          </form>

          {/* Bilgi Notu */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="bg-teal-50 border border-teal-200 rounded-lg p-3 text-xs text-teal-800">
              <div className="flex items-start gap-2">
                <i className="ri-information-line text-base mt-0.5"></i>
                <div>
                  <p className="font-medium mb-1">Güvenlik Bilgisi</p>
                  <p className="text-teal-700">Bu alan sadece yetkili yöneticiler içindir. Giriş bilgilerinizi kimseyle paylaşmayın.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ana Sayfaya Dön */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/')}
            className="text-sm text-gray-600 hover:text-teal-600 transition-colors duration-200 flex items-center justify-center gap-1 mx-auto whitespace-nowrap"
          >
            <i className="ri-arrow-left-line"></i>
            <span>Ana Sayfaya Dön</span>
          </button>
        </div>
      </div>
    </div>
  );
}
