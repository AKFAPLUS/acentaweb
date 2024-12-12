import React from 'react';
import { Send } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center text-white">
          <h2 className="text-3xl font-bold mb-4">En İyi Fırsatları Kaçırmayın!</h2>
          <p className="mb-8">Özel teklifler ve yeni turlar hakkında bilgi almak için bültenimize kayıt olun.</p>
          
          <form className="max-w-md mx-auto">
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="E-posta adresiniz"
                className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button
                type="submit"
                className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300 flex items-center"
              >
                <Send className="w-5 h-5 mr-2" />
                Kayıt Ol
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}