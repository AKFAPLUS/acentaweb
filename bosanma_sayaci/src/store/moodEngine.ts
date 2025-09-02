// src/logic/moodEngine.ts
export type MoodTier =
  | 'divorce' | 'curse' | 'toxic' | 'cold'
  | 'neutral' | 'support' | 'chatty' | 'gifts' | 'full';

type Mood = {
  tier: MoodTier;
  title: string;
  badgeBg: string;
  badgeFg: string;
  messages: string[];
};

const TIERS: { range: [number, number]; data: Mood }[] = [
  { range: [-9999, -60], data: {
      tier: 'divorce', title: 'Boşanıyoruz…', badgeBg: '#450a0a', badgeFg: '#fecaca',
      messages: ['Bu böyle gitmez.', 'Ciddi mesafe var aramızda.', 'Bir mola şart gibi.']
  }},
  { range: [-59, -40], data: {
      tier: 'curse', title: 'Lanet Okuma Aşaması', badgeBg: '#7f1d1d', badgeFg: '#fecaca',
      messages: ['Her şeye sinirliyim!', 'Bugün olmaz.', 'Konuşmak istemiyorum.']
  }},
  { range: [-39, -25], data: {
      tier: 'toxic', title: 'Kötü Davranıyor', badgeBg: '#6b1a1a', badgeFg: '#ffd1d1',
      messages: ['İğneleyici bakışlar…', 'Sert cevaplar geliyor.', 'İklim fırtınalı.']
  }},
  { range: [-24, -10], data: {
      tier: 'cold', title: 'Tripli / Sessiz', badgeBg: '#3b1a1a', badgeFg: '#fecaca',
      messages: ['Mesafe var.', 'Cevaplar tek kelime.', 'Soğuk rüzgarlar esiyor.']
  }},
  { range: [-9, 9], data: {
      tier: 'neutral', title: 'Normal', badgeBg: '#233463', badgeFg: '#e6edf3',
      messages: ['Her şey dengede.', 'Rutin akış.', 'Stabil mod.']
  }},
  { range: [10, 24], data: {
      tier: 'support', title: 'Destekleyici', badgeBg: '#1f3d2a', badgeFg: '#a7f3d0',
      messages: ['Güzel gidiyoruz!', 'Tatlı jestler artıyor.', 'Moral yüksek.']
  }},
  { range: [25, 39], data: {
      tier: 'chatty', title: 'Esprili / Sohbetli', badgeBg: '#124b2b', badgeFg: '#a7f3d0',
      messages: ['Şakalar havada uçuşuyor.', 'Sohbet akıyor.', 'Kahkahalar yükseliyor.']
  }},
  { range: [40, 59], data: {
      tier: 'gifts', title: 'Sürprizler / Hediyeler', badgeBg: '#0e5e34', badgeFg: '#bfffe3',
      messages: ['Küçük sürprizler sırada.', 'Mutluluk paketleri!', 'Şımartma modu.']
  }},
  { range: [60, 9999], data: {
      tier: 'full', title: 'VIP: Full Özellik Kullanabilirsin Kocanı', badgeBg: '#065f46', badgeFg: '#bbf7d0',
      messages: ['Aşk seviyesinde rekor!', 'Tatil planı mı yapsak?', 'Sonsuz ayrıcalıklar açık.']
  }},
];

export function getMood(count: number): Mood {
  const row = TIERS.find(({ range: [a, b] }) => count >= a && count <= b) ?? TIERS[4];
  // küçük çeşitlilik: mesajı sayıya göre seç
  const msgs = row.data.messages;
  const pick = Math.abs(count) % msgs.length;
  return { ...row.data, messages: [msgs[pick]] };
}
