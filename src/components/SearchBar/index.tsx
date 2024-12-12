import React, { useState, useEffect, useRef } from 'react';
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

// Mock suggestions data
const suggestions = {
  tours: [
    { id: '1', name: 'Kapadokya', type: 'Kültür Turu' },
    { id: '2', name: 'Ege Turu', type: 'Sahil Turu' },
    { id: '3', name: 'Karadeniz', type: 'Yayla Turu' },
    { id: '4', name: 'İstanbul', type: 'Şehir Turu' },
    { id: '5', name: 'Antalya', type: 'Sahil Turu' },
    { id: '6', name: 'Pamukkale', type: 'Kültür Turu' },
  ],
  hotels: [
    { id: '1', name: 'Hilton İstanbul', type: 'Otel' },
    { id: '2', name: 'Rixos Antalya', type: 'Resort' },
    { id: '3', name: 'Bodrum Palace', type: 'Tatil Köyü' },
    { id: '4', name: 'Swiss Otel İzmir', type: 'Otel' },
    { id: '5', name: 'Marmaris Resort', type: 'Resort' },
  ],
  flights: [
    { id: '1', name: 'İstanbul Havalimanı', type: 'IST' },
    { id: '2', name: 'Antalya Havalimanı', type: 'AYT' },
    { id: '3', name: 'İzmir Havalimanı', type: 'ADB' },
    { id: '4', name: 'Ankara Esenboğa', type: 'ESB' },
    { id: '5', name: 'Dalaman Havalimanı', type: 'DLM' },
  ],
};

export default function SearchBar() {
  const [selectedCategory, setSelectedCategory] = useState<SearchCategory>('tours');
  const [searchQuery, setSearchQuery] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredSuggestions = searchQuery.length >= 1
    ? suggestions[selectedCategory].filter(suggestion =>
        suggestion.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleSuggestionSelect = (suggestion: { name: string }) => {
    setSearchQuery(suggestion.name);
    setShowSuggestions(false);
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
                rounded-lg text-[15px] font-medium transition-all duration-300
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

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="relative md:col-span-2" ref={searchRef}>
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
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-white/30 
                     focus:outline-none focus:ring-2 focus:ring-purple-500/50 
                     bg-white/30 backdrop-blur-sm placeholder-gray-500
                     transition-all duration-300"
          />

          {/* Suggestions Dropdown */}
          <AnimatePresence>
            {showSuggestions && filteredSuggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute left-0 right-0 top-full mt-2 bg-white/90 backdrop-blur-lg rounded-xl shadow-lg border border-white/30 overflow-hidden z-50"
              >
                <div className="max-h-64 overflow-y-auto">
                  {filteredSuggestions.map((suggestion) => (
                    <motion.button
                      key={suggestion.id}
                      onClick={() => handleSuggestionSelect(suggestion)}
                      className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-purple-50/50 transition-colors duration-200"
                      whileHover={{ x: 5 }}
                    >
                      <Map className="w-5 h-5 text-purple-500" />
                      <div>
                        <p className="font-medium text-gray-800">{suggestion.name}</p>
                        <p className="text-sm text-gray-500">{suggestion.type}</p>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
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
    </div>
  );
}