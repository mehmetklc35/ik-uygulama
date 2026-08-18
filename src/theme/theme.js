// Hüner Mühendislik marka renkleri - gerçek şirket logosundan örneklenmiştir:
// siyah (kuleler/başlık), turuncu (#F38105, ikinci kule/vurgu), gri (swoosh).
// Tüm ekranlarda renkleri buradan çekiyoruz ki marka logosuyla birebir tutarlı kalsın.

export const colors = {
  primary: '#141414',
  primaryDark: '#000000',
  accent: '#F38105',
  accentLight: '#FFA940',
  accentDeep: '#C25A00',
  neutral: '#8A8A8A',
  background: '#F4F6FB',
  card: '#FFFFFF',
  text: '#1A1D29',
  textMuted: '#6B7280',
  border: '#E5E7EB',
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
};

// Gradyan çiftleri - LinearGradient ile kullanılıyor. "flow" ismi bilinçli:
// logodaki swoosh (akış) motifinden esinlenilen turuncu geçiş.
export const gradients = {
  dark: ['#1F1F1F', '#000000'],
  flow: ['#F38105', '#C25A00'],
  flowLight: ['#FFA940', '#F38105'],
  hero: ['#1A1A1A', '#000000'],
};

// Tipografi sistemi: başlıklarda Sora (karakterli, teknik/geometrik his),
// gövde metinde Inter (temiz, çok okunaklı). App.js'te useFonts ile yükleniyor.
export const fonts = {
  display: 'Sora_700Bold',
  displaySemi: 'Sora_600SemiBold',
  displayMedium: 'Sora_500Medium',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemi: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
};

// Çapraz platform gölge preset'leri (iOS: shadow*, Android: elevation).
// Kartları düz renklerden çıkarıp gerçek derinlik hissi vermek için.
export const shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.16,
    shadowRadius: 20,
    elevation: 8,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
};
