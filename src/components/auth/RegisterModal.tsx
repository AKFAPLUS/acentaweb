import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Loader } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import AuthInput from './AuthInput';
import GoogleButton from './GoogleButton';
import Divider from './Divider';

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
}

export default function RegisterModal({ isOpen, onClose, onSwitchToLogin }: RegisterModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    acceptTerms: false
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
    <Modal isOpen={isOpen} onClose={onClose} title="Üye Ol">
      <form onSubmit={handleSubmit} className="space-y-6">
        <GoogleButton
          onClick={handleGoogleSignIn}
          isLoading={isLoading}
        >
          Google ile Üye Ol
        </GoogleButton>

        <Divider text="veya e-posta ile üye ol" />

        <div className="grid grid-cols-2 gap-4">
          <AuthInput
            label="Ad"
            icon={User}
            type="text"
            required
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            placeholder="Ahmet"
          />

          <AuthInput
            label="Soyad"
            icon={User}
            type="text"
            required
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            placeholder="Yılmaz"
          />
        </div>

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

        <div className="flex items-start space-x-3">
          <div className="flex items-center h-5">
            <input
              type="checkbox"
              required
              checked={formData.acceptTerms}
              onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500 transition-colors duration-200"
            />
          </div>
          <label className="text-sm text-gray-600">
            <span>Üyelik sözleşmesini ve </span>
            <a href="#" className="text-purple-600 hover:text-purple-500 font-medium">
              gizlilik politikasını
            </a>
            <span> okudum, kabul ediyorum.</span>
          </label>
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full relative py-2.5"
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
            "Üye Ol"
          )}
        </Button>

        <div className="text-center text-sm text-gray-600">
          Zaten üye misiniz?{' '}
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-purple-600 hover:text-purple-500 font-semibold transition-colors duration-200"
          >
            Giriş Yap
          </button>
        </div>
      </form>
    </Modal>
  );
}