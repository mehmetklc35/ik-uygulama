// Farklı ekranlarda (liste, detay) aynı formatı kullanmak için tek yerden.
export function formatCurrency(amount) {
  return new Intl.NumberFormat('tr-TR').format(amount) + ' ₺';
}

// Bugünün tarihini projede kullandığımız GG.AA.YYYY formatına çeviriyor.
// Performans değerlendirmesi oluşturulduğunda "date" alanını otomatik doldurmak için.
export function todayFormatted() {
  const d = new Date();
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}.${month}.${year}`;
}

// Şu anki saati "SS:DD" formatında döndürür - check-in/check-out saatleri için.
export function nowTimeFormatted() {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

// İki "SS:DD" saati arasındaki farkı "Xs Ydk" olarak hesaplıyor - toplam
// çalışma süresini göstermek için (giriş/çıkış saatleri arasındaki fark).
export function diffHoursMinutes(startHHMM, endHHMM) {
  const [sh, sm] = startHHMM.split(':').map(Number);
  const [eh, em] = endHHMM.split(':').map(Number);
  let totalMin = (eh * 60 + em) - (sh * 60 + sm);
  if (totalMin < 0) totalMin = 0;
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h}s ${m}dk`;
}
