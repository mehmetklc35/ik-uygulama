// Farklı ekranlarda (liste, detay) aynı formatı kullanmak için tek yerden.
export function formatCurrency(amount) {
  return new Intl.NumberFormat('tr-TR').format(amount) + ' ₺';
}
