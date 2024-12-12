import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Loader } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import AuthInput from './AuthInput';
import GoogleButton from './GoogleButton';
import Divider from './Divider';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToRegister: () => void;
}

export default function LoginModal({ isOpen, onClose, onSwitchToRegister }: LoginModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    onClose();
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    // Simulate Google Sign In
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Giriş Yap">
      <form onSubmit={handleSubmit} className="space-y-6">
        <GoogleButton
          onClick={handleGoogleSignIn}
          isLoading={isLoading}
        >
          Google ile Giriş Yap
        </GoogleButton>

        <Divider text="veya e-posta ile giriş yap" />

        <AuthInput
          label="E-posta Adresi"
          icon={Mail}
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="ornek@email.com"
        />

        <AuthInput
          label="Şifre"
          icon={Lock}
          type="password"
          required
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          placeholder="••••••••"
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.rememberMe}
              onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
            />
            <span className="text-sm text-gray-600">Beni Hatırla</span>
          </label>
          <button type="button" className="text-sm text-purple-600 hover:text-purple-500">
            Şifremi Unuttum
          </button>
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full relative"
          disabled={isLoading}
        >
          {isLoading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              <Loader className="w-5 h-5" />
            </motion.div>
          ) : (
            "Giriş Yap"
          )}
        </Button>

        <div className="text-center text-sm text-gray-600">
          Hesabınız yok mu?{' '}
          <button
            type="button"
            onClick={onSwitchToRegister}
            className="text-purple-600 hover:text-purple-500 font-semibold"
          >
            Üye Ol
          </button>
        </div>
      </form>
    </Modal>
  );
}