// Gerçek bir backend'imiz olmadığı için şimdilik burada sabit (mock) veri
// tutuyoruz. İleride bunun yerine bir API çağrısı (fetch) yapacağız,
// ama ekranların çoğu bu adımda hiç değişmeyecek — sadece veri kaynağı değişecek.

export const employees = [
  {
    id: '1',
    name: 'Ayşe Yılmaz',
    department: 'İnsan Kaynakları',
    position: 'İK Uzmanı',
    email: 'ayse.yilmaz@sirket.com',
    phone: '0532 111 22 33',
    startDate: '12.03.2021',
    role: 'admin', // -> tüm veriyi görebilir, izinleri onaylayabilir
  },
  {
    id: '2',
    name: 'Mehmet Demir',
    department: 'Yazılım',
    position: 'Kıdemli Mobil Geliştirici',
    email: 'mehmet.demir@sirket.com',
    phone: '0533 222 33 44',
    startDate: '05.09.2019',
    role: 'employee', // -> sadece kendi verisini görür
  },
  {
    id: '3',
    name: 'Elif Kaya',
    department: 'Pazarlama',
    position: 'Pazarlama Müdürü',
    email: 'elif.kaya@sirket.com',
    phone: '0535 333 44 55',
    startDate: '18.01.2022',
    role: 'employee',
  },
  {
    id: '4',
    name: 'Can Öztürk',
    department: 'Finans',
    position: 'Finans Analisti',
    email: 'can.ozturk@sirket.com',
    phone: '0536 444 55 66',
    startDate: '02.06.2023',
    role: 'employee',
  },
  {
    id: '5',
    name: 'Zeynep Arslan',
    department: 'Yazılım',
    position: 'Frontend Geliştirici',
    email: 'zeynep.arslan@sirket.com',
    phone: '0537 555 66 77',
    startDate: '22.11.2022',
    role: 'employee',
  },
];
