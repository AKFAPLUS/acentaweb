import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';

interface Suggestion {
  id: string;
  name: string;
  type: string;
}

interface AutocompleteProps {
  suggestions: Suggestion[];
  isVisible: boolean;
  onSelect: (suggestion: Suggestion) => void;
}

export default function Autocomplete({ suggestions, isVisible, onSelect }: AutocompleteProps) {
  if (!isVisible || suggestions.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="absolute left-0 right-0 top-full mt-2 bg-white/90 backdrop-blur-lg rounded-xl shadow-lg border border-white/30 overflow-hidden z-50"
      >
        <div className="max-h-64 overflow-y-auto">
          {suggestions.map((suggestion) => (
            <motion.button
              key={suggestion.id}
              onClick={() => onSelect(suggestion)}
              className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-purple-50/50 transition-colors duration-200"
              whileHover={{ x: 5 }}
            >
              <MapPin className="w-5 h-5 text-purple-500" />
              <div>
                <p className="font-medium text-gray-800">{suggestion.name}</p>
                <p className="text-sm text-gray-500">{suggestion.type}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}