export interface GaleriItem {
  id: string;
  cat: string;
  catKey: string;
  title: string;
  loc: string;
  img: string;
  pax: string;
  dur: string;
  desc: string;
  notes: string;
  paket: string;
  lokasi: string;
  wahana: string;
}

export const GALERI_CATEGORIES = [
  { key: 'all', label: 'Semua', count: 12 },
  { key: 'pinus', label: 'Hutan Pinus', count: 3 },
  { key: 'team', label: 'Team Building', count: 3 },
  { key: 'rafting', label: 'Rafting', count: 1 },
  { key: 'offroad', label: 'Offroad', count: 1 },
  { key: 'rope', label: 'High Rope', count: 1 },
  { key: 'family', label: 'Family Camp', count: 3 },
];

export const GALERI_LIST: GaleriItem[] = [
  {
    "id": "pembukaan-hutan-pinus",
    "cat": "Hutan Pinus",
    "title": "Pembukaan di Hutan Pinus",
    "loc": "Coban Talun, Kota Batu",
    "img": "/images/hero-outbound.jpg",
    "pax": "30–300 Pax",
    "dur": "45–60 Menit",
    "desc": "Sesi pembukaan dan ice breaking rombongan perusahaan di lapangan hutan pinus Coban Talun — titik kumpul favorit sebelum synergy games dimulai.",
    "notes": "Peserta diarahkan membentuk lingkaran besar di bawah naungan pinus yang sejuk untuk senam ringan, pengenalan fasilitator, serta pembagian kelompok lintas divisi.",
    "paket": "/paket/corporate-team-synergy",
    "lokasi": "/lokasi/coban-talun",
    "wahana": "/wahana/team-building",
    "catKey": "pinus"
  },
  {
    "id": "lingkaran-kekompakan",
    "cat": "Team Building",
    "title": "Lingkaran Kekompakan",
    "loc": "Coban Talun, Kota Batu",
    "img": "/images/team-building.jpg",
    "pax": "20–250 Pax",
    "dur": "60 Menit",
    "desc": "Synergy games dalam lingkaran besar — permainan pembuka untuk mencairkan suasana dan menyatukan peserta lintas divisi sebelum masuk ke final project.",
    "notes": "Melalui permainan tanpa sekat jabatan, peserta membangun rasa percaya dan komunikasi spontan sejak menit awal acara.",
    "paket": "/paket/corporate-team-synergy",
    "lokasi": "/lokasi/coban-talun",
    "wahana": "/wahana/team-building",
    "catKey": "team"
  },
  {
    "id": "rafting-sungai-brantas",
    "cat": "Rafting",
    "title": "Rafting Sungai Brantas",
    "loc": "Basecamp Torongrejo, Kota Batu",
    "img": "/images/rafting-brantas.jpg",
    "pax": "Min. 20 Pax",
    "dur": "±2 Jam (7 KM)",
    "desc": "Pengarungan 7 km grade II–III di Sungai Brantas bersama pemandu sungai berlisensi — aman untuk pemula, lengkap dengan helm, pelampung, dan perahu karet standar.",
    "notes": "Setiap perahu diisi 4–6 peserta bersama 1 skipper profesional. Selesai pengarungan tersedia shuttle dan bilas air hangat di basecamp.",
    "paket": "/paket/outbound-rafting-brantas",
    "lokasi": "/lokasi/coban-rais",
    "wahana": "/wahana/rafting-brantas",
    "catKey": "rafting"
  },
  {
    "id": "fun-offroad-jeep",
    "cat": "Offroad",
    "title": "Fun Offroad Jeep",
    "loc": "Jalur Pinus Coban Talun, Kota Batu",
    "img": "/images/offroad-jeep.jpg",
    "pax": "4 Pax / Jeep",
    "dur": "±3 Jam",
    "desc": "Jeep 4x4 melintasi jalur tanah berlumpur di tengah hutan pinus — rute fun offroad melewati perkebunan apel dan gardu pandang lereng gunung, sekitar 3 jam perjalanan.",
    "notes": "Dipandu driver berpengalaman dengan rute terukur dan berhenti di beberapa spot foto panorama pegunungan Kota Batu.",
    "paket": "/paket/corporate-team-synergy",
    "lokasi": "/lokasi/coban-talun",
    "wahana": "/wahana/fun-offroad-jeep",
    "catKey": "offroad"
  },
  {
    "id": "flying-fox-pinus",
    "cat": "High Rope",
    "title": "Flying Fox di Atas Pinus",
    "loc": "Coban Talun, Kota Batu",
    "img": "/images/flying-fox.webp",
    "pax": "Anak & Dewasa",
    "dur": "Sesi Wahana",
    "desc": "Peserta meluncur di lintasan flying fox dengan helm, harness, dan sistem pengaman ganda yang dicek tim teknis sebelum digunakan — wahana favorit di sesi high rope.",
    "notes": "Safety Officer memastikan pemasangan harness dan carabiner terkunci rapat untuk setiap peserta sebelum meluncur.",
    "paket": "/paket/family-fun-gathering",
    "lokasi": "/lokasi/coban-talun",
    "wahana": "/wahana/high-rope-camp",
    "catKey": "rope"
  },
  {
    "id": "family-camp-apache",
    "cat": "Family Camp",
    "title": "Family Camp di Hutan Pinus",
    "loc": "Apache Camp, Coban Talun",
    "img": "/images/apache-camp.jpg",
    "pax": "20–150 Pax",
    "dur": "2H1M / 1 Hari",
    "desc": "Deretan tenda kerucut ala Apache di tengah hutan pinus Coban Talun — area family camp dan LDKS menginap dengan fasilitas bilas dan aula pendopo.",
    "notes": "Ideal untuk kegiatan menginap sekolah maupun gathering komunitas dengan suasana berkemah yang nyaman dan tertata.",
    "paket": "/paket/character-leadership-camp",
    "lokasi": "/lokasi/coban-talun",
    "wahana": "/wahana/high-rope-camp",
    "catKey": "family"
  },
  {
    "id": "jalur-setapak-pinus",
    "cat": "Hutan Pinus",
    "title": "Jalur Setapak Hutan Pinus",
    "loc": "Coban Talun, Kota Batu",
    "img": "/images/coban-talun-path.jpg",
    "pax": "20–200 Pax",
    "dur": "30–60 Menit",
    "desc": "Jalur setapak di antara tegakan pinus Coban Talun — rute jelajah ringan dan titik foto rombongan di sela-sela sesi outbound.",
    "notes": "Jalur teduh terlindung kanopi pohon pinus sehingga tetap nyaman dijelajahi bahkan pada siang hari.",
    "paket": "/paket/character-leadership-camp",
    "lokasi": "/lokasi/coban-talun",
    "wahana": "/wahana/team-building",
    "catKey": "pinus"
  },
  {
    "id": "final-project-papan-berjalan",
    "cat": "Team Building",
    "title": "Final Project Papan Berjalan",
    "loc": "Coban Talun, Kota Batu",
    "img": "/images/papan-berjalan.webp",
    "pax": "30–200 Pax",
    "dur": "60–90 Menit",
    "desc": "Permainan papan berjalan berkelompok — final project yang melatih sinkronisasi langkah, komunikasi, dan kepemimpinan dalam satu tim kecil.",
    "notes": "Satu langkah yang tidak kompak membuat papan berhenti — sehingga seluruh tim belajar menyamakan ritme dan mendengarkan komando bersama.",
    "paket": "/paket/corporate-team-synergy",
    "lokasi": "/lokasi/coban-talun",
    "wahana": "/wahana/team-building",
    "catKey": "team"
  },
  {
    "id": "outbound-ldks-sekolah",
    "cat": "Team Building",
    "title": "Outbound & LDKS Sekolah",
    "loc": "Bumi Perkemahan, Kota Batu",
    "img": "/images/about-circle.jpg",
    "pax": "Min. 40 Pax",
    "dur": "1 Hari Penuh",
    "desc": "Sesi outbound siswa bersama fasilitator — materi kepemimpinan dan permainan ketangkasan yang aman untuk peserta SD hingga SMA dalam program LDKS.",
    "notes": "Guru pendamping memperoleh fasilitas gratis dan setiap siswa mendapat materi experiential learning yang membangun kemandirian.",
    "paket": "/paket/character-leadership-camp",
    "lokasi": "/lokasi/coban-talun",
    "wahana": "/wahana/team-building",
    "catKey": "team"
  },
  {
    "id": "air-terjun-coban-rais",
    "cat": "Hutan Pinus",
    "title": "Air Terjun Coban Rais",
    "loc": "Coban Rais, Kota Batu",
    "img": "/images/coban-rais.jpg",
    "pax": "30–500 Pax",
    "dur": "30–45 Menit",
    "desc": "Air terjun Coban Rais di tengah hutan hijau — titik foto favorit rombongan setelah sesi outbound di lapangan rumput luas di kakinya.",
    "notes": "Setelah sesi final project selesai di lapangan utama, rombongan dapat berjalan santai menuju area air terjun untuk berfoto bersama.",
    "paket": "/paket/corporate-team-synergy",
    "lokasi": "/lokasi/coban-rais",
    "wahana": "/wahana/team-building",
    "catKey": "pinus"
  },
  {
    "id": "foto-bersama-family-gathering",
    "cat": "Family Camp",
    "title": "Foto Bersama Family Gathering",
    "loc": "Taman Selecta, Kota Batu",
    "img": "/images/family-gathering.jpg",
    "pax": "Min. 20 Pax",
    "dur": "Half Day",
    "desc": "Foto bersama penutup acara family gathering — momen lintas usia, dari anak-anak hingga orang tua, di area piknik yang teduh.",
    "notes": "Spanduk acara rombongan dan dokumentasi foto bersama disiapkan tim kami agar setiap keluarga membawa pulang kenangan berharga.",
    "paket": "/paket/family-fun-gathering",
    "lokasi": "/lokasi/taman-selecta",
    "wahana": "/wahana/team-building",
    "catKey": "family"
  },
  {
    "id": "piknik-keluarga-selecta",
    "cat": "Family Camp",
    "title": "Piknik Keluarga di Selecta",
    "loc": "Taman Selecta, Kota Batu",
    "img": "/images/selecta-bunga.jpg",
    "pax": "20–400 Pax",
    "dur": "Half / Full Day",
    "desc": "Suasana taman rekreasi legendaris Taman Selecta dengan kebun bunga dan wahana keluarga — lokasi favorit paket Family Fun Gathering.",
    "notes": "Lingkungan taman yang bersih, bunga berwarna-warni, serta fasilitas ramah keluarga menjadikan Selecta pilihan nyaman sepanjang tahun.",
    "paket": "/paket/family-fun-gathering",
    "lokasi": "/lokasi/taman-selecta",
    "wahana": "/wahana/high-rope-camp",
    "catKey": "family"
  }
];

export function getGaleriById(id: string): GaleriItem | undefined {
  return GALERI_LIST.find((item) => item.id === id);
}
