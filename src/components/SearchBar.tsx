import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plane, Building2, Map, Calendar, Users } from 'lucide-react';

type SearchCategory = 'tours' | 'hotels' | 'flights';

interface SearchOption {
  id: string;
  icon: typeof Plane;
  label: string;
  value: SearchCategory;
}

const searchOptions: SearchOption[] = [
  { id: '1', icon: Map, label: 'Turlar', value: 'tours' },
  { id: '2', icon: Building2, label: 'Oteller', value: 'hotels' },
  { id: '3', icon: Plane, label: 'Uçak Bileti', value: 'flights' },
];

export default function SearchBar() {
  const [selectedCategory, setSelectedCategory] = useState<SearchCategory>('tours');
  const [searchQuery, setSearchQuery] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ selectedCategory, searchQuery, date, guests });
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white/20 backdrop-blur-md rounded-2xl shadow-xl p-4 border border-white/30">
      <div className="flex gap-2 mb-4">
        {searchOptions.map((option) => {
          const Icon = option.icon;
          const isSelected = selectedCategory === option.value;
          
          return (
            <motion.button
              key={option.id}
              onClick={() => setSelectedCategory(option.value)}
              className={`
                relative flex items-center justify-center gap-1.5 py-1.5 px-4
                rounded-lg text-[13px] font-medium transition-all duration-300
                overflow-hidden
                ${isSelected 
                  ? 'text-white shadow-lg' 
                  : 'bg-white/30 text-gray-700 hover:bg-white/40'
                }
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isSelected && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"
                  layoutId="activeTab"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <Icon className="w-4 h-4" />
                {option.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      <form onSubmit={handleSearch}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative md:col-span-2">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={`${
                selectedCategory === 'tours'
                  ? 'Nereye gitmek istersiniz?'
                  : selectedCategory === 'hotels'
                  ? 'Otel veya şehir ara'
                  : 'Havalimanı veya şehir ara'
              }`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-white/30 
                       focus:outline-none focus:ring-2 focus:ring-purple-500/50 
                       bg-white/30 backdrop-blur-sm placeholder-gray-500
                       transition-all duration-300"
            />
          </div>

          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-white/30 
                       focus:outline-none focus:ring-2 focus:ring-purple-500/50 
                       bg-white/30 backdrop-blur-sm text-gray-700
                       transition-all duration-300"
            />
          </div>

          <div className="relative flex gap-3">
            <div className="relative flex-1">
              <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-white/30 
                         focus:outline-none focus:ring-2 focus:ring-purple-500/50 
                         bg-white/30 backdrop-blur-sm text-gray-700
                         appearance-none transition-all duration-300"
              >
                <option value="">Kişi</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5+">5+</option>
              </select>
            </div>

            <motion.button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-pink-600 
                       text-white py-3 px-6 rounded-xl font-semibold shadow-lg 
                       hover:shadow-xl transition-all duration-300
                       border border-white/20 backdrop-blur-sm"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <span className="relative z-10">Ara</span>
            </motion.button>
          </div>
        </div>
      </form>
    </div>
  );
}