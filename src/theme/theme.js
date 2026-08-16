// Uygulama genelinde kullanacağımız renkler ve boşluk (spacing) değerleri.
// Web'de CSS değişkeni / Tailwind config gibi düşünebilirsin.
// Tüm ekranlarda renkleri buradan çekeceğiz ki tutarlı kalsın.

export const colors = {
  primary: '#2F6FED',      // Ana marka rengi (butonlar, aktif sekme vb.)
  primaryDark: '#1E4FBF',
  background: '#F4F6FB',   // Ekran arkaplanı
  card: '#FFFFFF',         // Kart / liste öğesi arkaplanı
  text: '#1A1D29',         // Ana metin
  textMuted: '#6B7280',    // İkincil / soluk metin
  border: '#E5E7EB',
  success: '#22C55E',      // Onaylandı
  warning: '#F59E0B',      // Bekliyor
  danger: '#EF4444',       // Reddedildi
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 20,
};
