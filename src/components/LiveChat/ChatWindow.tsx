import React, { useState } from 'react';
import { Send, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatWindowProps {
  id: string;
}

export default function ChatWindow({ id }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Merhaba! Size nasıl yardımcı olabilirim?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: newMessage,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage("");

    // Simulate agent response
    setTimeout(() => {
      const agentMessage: Message = {
        id: messages.length + 2,
        text: "Mesajınız için teşekkürler. En kısa sürede size dönüş yapacağız.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, agentMessage]);
    }, 1000);
  };

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed bottom-24 right-6 z-50 w-96 h-[500px] bg-white/30 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/20"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600/70 to-pink-600/70 backdrop-blur-xl p-4 text-white border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold">Canlı Destek</h3>
            <p className="text-sm opacity-90">Çevrimiçi</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="h-[360px] overflow-y-auto p-4 space-y-4 bg-white/20 backdrop-blur-2xl">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-2xl backdrop-blur-xl ${
                  message.isUser
                    ? 'bg-gradient-to-r from-purple-600/80 to-pink-600/80 text-white rounded-br-none'
                    : 'bg-white/40 text-gray-800 rounded-bl-none'
                }`}
              >
                <p className={message.isUser ? 'text-white' : 'text-gray-800'}>{message.text}</p>
                <p className={`text-xs mt-1 ${message.isUser ? 'text-purple-100' : 'text-gray-600'}`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="absolute bottom-0 left-0 right-0 p-4 bg-white/30 backdrop-blur-xl border-t border-white/20">
        <div className="flex space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Mesajınızı yazın..."
            className="flex-1 px-4 py-2 rounded-full border border-white/30 bg-white/20 backdrop-blur-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 placeholder-gray-500 text-gray-800"
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-full bg-gradient-to-r from-purple-600/80 to-pink-600/80 backdrop-blur-xl text-white"
          >
            <Send className="w-5 h-5" />
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
}