import { SearchSuggestions } from '../types/search';

export const searchSuggestions: SearchSuggestions = {
  tours: [
    { id: '1', name: 'Kapadokya', type: 'Kültür Turu', category: 'Yurtiçi', location: 'Nevşehir' },
    { id: '2', name: 'Ege Turu', type: 'Sahil Turu', category: 'Yurtiçi', location: 'İzmir' },
    { id: '3', name: 'Karadeniz', type: 'Yayla Turu', category: 'Yurtiçi', location: 'Trabzon' },
    { id: '4', name: 'İstanbul', type: 'Şehir Turu', category: 'Yurtiçi', location: 'İstanbul' },
    { id: '5', name: 'Antalya', type: 'Sahil Turu', category: 'Yurtiçi', location: 'Antalya' },
    { id: '6', name: 'Pamukkale', type: 'Kültür Turu', category: 'Yurtiçi', location: 'Denizli' },
    { id: '7', name: 'Paris', type: 'Şehir Turu', category: 'Yurtdışı', location: 'Fransa' },
    { id: '8', name: 'Roma', type: 'Kültür Turu', category: 'Yurtdışı', location: 'İtalya' }
  ],
  hotels: [
    { id: '1', name: 'Hilton İstanbul', type: 'Otel', location: 'İstanbul' },
    { id: '2', name: 'Rixos Premium', type: 'Resort', location: 'Antalya' },
    { id: '3', name: 'Bodrum Palace', type: 'Tatil Köyü', location: 'Muğla' },
    { id: '4', name: 'Swiss Otel', type: 'Otel', location: 'İzmir' },
    { id: '5', name: 'Marmaris Resort', type: 'Resort', location: 'Muğla' }
  ],
  flights: [
    { id: '1', name: 'İstanbul Havalimanı', type: 'IST', location: 'İstanbul' },
    { id: '2', name: 'Antalya Havalimanı', type: 'AYT', location: 'Antalya' },
    { id: '3', name: 'İzmir Adnan Menderes', type: 'ADB', location: 'İzmir' },
    { id: '4', name: 'Ankara Esenboğa', type: 'ESB', location: 'Ankara' },
    { id: '5', name: 'Dalaman Havalimanı', type: 'DLM', location: 'Muğla' }
  ]
};