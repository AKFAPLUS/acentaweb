import { SearchSuggestion } from '../types/search';

export function filterSuggestions(suggestions: SearchSuggestion[], query: string): SearchSuggestion[] {
  const searchTerms = query.toLowerCase().split(' ');
  
  return suggestions.filter(suggestion => {
    const searchableText = `${suggestion.name} ${suggestion.type} ${suggestion.location || ''} ${suggestion.category || ''}`.toLowerCase();
    
    return searchTerms.every(term => searchableText.includes(term));
  });
}