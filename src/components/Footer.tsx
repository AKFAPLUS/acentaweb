import React from 'react';
import { Plane, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo ve Hakkında */}
          <div>
            <div className="flex items-center mb-4">
              <Plane className="w-8 h-8 text-purple-500" />
              <span className="ml-2 text-xl font-bold text-white">TravelDream</span>
            </div>
            <p className="text-sm">
              2010 yılından beri binlerce müşterimize unutulmaz seyahat deneyimleri yaşatıyoruz.
            </p>
          </div>

          {/* Hızlı Linkler */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Hızlı Linkler</h3>
            <ul className="space-y-2">
              {['Hakkımızda', 'Turlarımız', 'Gizlilik Politikası', 'İletişim'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-purple-400 transition duration-300">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">İletişim</h3>
            <ul className="space-y-2 text-sm">
              <li>Adres: İstanbul, Türkiye</li>
              <li>Telefon: +90 (212) 555 0123</li>
              <li>E-posta: info@traveldream.com</li>
            </ul>
          </div>

          {/* Sosyal Medya */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Bizi Takip Edin</h3>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-purple-600 transition duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Alt Bilgi */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          <p>&copy; 2024 TravelDream. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}