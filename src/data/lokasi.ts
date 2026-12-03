export interface LokasiLink {
  label: string;
  href: string;
}

export interface LokasiItem {
  slug: string;
  title: string;
  tag: string;
  access: string;
  cap: string;
  terrain: string;
  rain: string;
  bus: string;
  img: string;
  lead: string;
  desc: string;
  facilities: string[];
  activities: string[];
  paketDesc: string;
  paketLinks: LokasiLink[];
  waText: string;
}

export const LOKASI_LIST: LokasiItem[] = [
  {
    "slug": "coban-rais",
    "title": "Coban Rais",
    "tag": "Air Terjun • Hutan",
    "access": "20 Menit dari Alun-Alun Batu",
    "cap": "40–500 Pax",
    "terrain": "Lapangan Rumput Luas",
    "rain": "Pendopo Semi-Indoor",
    "bus": "Akses Bus Besar",
    "img": "/images/coban-rais-hd.webp",
    "lead": "Lapangan rumput luas di kaki air terjun — favorit untuk corporate team building dan sesi final project berskala besar.",
    "desc": "Terletak di kawasan Oro-Oro Ombo, Coban Rais memadukan lapangan rumput datar yang sangat luas dengan suasana hutan hijau dan air terjun alami. Lokasinya ideal untuk rombongan perusahaan berskala menengah hingga ratusan peserta yang membutuhkan banyak pos permainan sekaligus area berkumpul utama.",
    "facilities": [
      "Lapangan rumput rata berkapasitas hingga 500 peserta",
      "Pendopo/aula semi-indoor cadangan untuk antisipasi hujan",
      "Toilet bersih, musala, dan area parkir bus pariwisata",
      "Akses menuju spot foto Air Terjun Coban Rais & gardu pandang"
    ],
    "activities": [
      "Corporate Team Building & Synergy Games",
      "Final Project kolaboratif skala besar",
      "Fun Games & trekking ringan ke air terjun",
      "Foto bersama rombongan di area air terjun"
    ],
    "paketDesc": "Paling sering dipadukan dengan paket Full Day perusahaan yang menuntut banyak ruang gerak dan tantangan kelompok.",
    "paketLinks": [
      {
        "label": "Paket: Corporate Team Synergy",
        "href": "/paket/corporate-team-synergy"
      },
      {
        "label": "Galeri Coban Rais",
        "href": "/galeri/air-terjun-coban-rais"
      }
    ],
    "waText": "Halo Cakrawala Batu, saya ingin tanya ketersediaan jadwal outbound di Coban Rais."
  },
  {
    "slug": "taman-selecta",
    "title": "Taman Selecta",
    "tag": "Taman Bunga • Wahana",
    "access": "15 Menit dari Pusat Kota",
    "cap": "20–400 Pax",
    "terrain": "Taman Terbuka & Teduh",
    "rain": "Aula & Gazebo Besar",
    "bus": "Parkir Bus & Mobil",
    "img": "/images/selecta-wahana.webp",
    "lead": "Taman rekreasi legendaris dengan kebun bunga dan wahana keluarga — ideal untuk family gathering lintas usia.",
    "desc": "Taman Rekreasi Selecta berada tepat di Tulungrejo, Bumiaji—dekat dengan kantor basecamp kami. Jalur pejalan kakinya landai dan ramah untuk anak-anak maupun lansia, dengan taman bunga berwarna-warni, kolam renang, serta wahana ringan yang membuat peserta gathering betah sepanjang hari.",
    "facilities": [
      "Jalur landai ramah anak, stroller, dan orang tua",
      "Area piknik teduh, gazebo keluarga & aula cadangan hujan",
      "Taman bunga, bianglala, sepeda udara & wahana keluarga",
      "Restoran prasmanan dan toilet memadai di banyak titik"
    ],
    "activities": [
      "Family Fun Gathering lintas generasi",
      "Half-Day Company Family Day",
      "Lomba hiburan kelompok & sesi flying fox",
      "Piknik santai & wisata taman bunga"
    ],
    "paketDesc": "Pilihan nomor satu untuk Family Fun Gathering dan rombongan perusahaan yang membawa keluarga.",
    "paketLinks": [
      {
        "label": "Paket: Family Fun Gathering Batu",
        "href": "/paket/family-fun-gathering"
      },
      {
        "label": "Galeri Taman Selecta",
        "href": "/galeri/piknik-keluarga-selecta"
      }
    ],
    "waText": "Halo Cakrawala Batu, saya ingin tanya jadwal gathering atau outbound di Taman Selecta."
  },
  {
    "slug": "songgoriti",
    "title": "Songgoriti",
    "tag": "Air Panas • Sentral",
    "access": "10 Menit dari Alun-Alun",
    "cap": "20–250 Pax",
    "terrain": "Lapangan Teduh & Villa",
    "rain": "Pendopo & Aula Tertutup",
    "bus": "Akses Jalan Utama",
    "img": "/images/songgoriti.webp",
    "lead": "Kawasan pemandian air panas alami di pusat kota — praktis untuk half-day gathering yang ditutup relaksasi berendam.",
    "desc": "Songgoriti menawarkan kepraktisan akses karena lokasinya yang sangat dekat dari pusat Kota Batu dan kawasan hotel/villa. Setelah sesi outbound atau fun games pagi, rombongan dapat langsung menikmati pemandian air panas alami atau bersantai di area wisata sekitar.",
    "facilities": [
      "Akses sangat dekat dengan hotel, villa & penginapan rombongan",
      "Area lapangan kegiatan yang teduh dan mudah dijangkau",
      "Akses pemandian air panas belerang alami Songgoriti",
      "Pendopo cadangan hujan & area makan rombongan"
    ],
    "activities": [
      "Half-Day Fun Gathering & Komunitas",
      "Ice Breaking & Team Games ringan",
      "Relaksasi pemandian air panas pasca-kegiatan",
      "Outbound pagi + wisata kuliner siang"
    ],
    "paketDesc": "Ideal untuk rombongan yang waktunya terbatas (half-day) atau menginap di area Songgoriti.",
    "paketLinks": [
      {
        "label": "Paket: Family Fun Gathering Batu",
        "href": "/paket/family-fun-gathering"
      },
      {
        "label": "Paket: Corporate Team Synergy",
        "href": "/paket/corporate-team-synergy"
      }
    ],
    "waText": "Halo Cakrawala Batu, saya ingin konsultasi acara outbound/gathering di Songgoriti."
  },
  {
    "slug": "coban-talun",
    "title": "Coban Talun",
    "tag": "Hutan Pinus • Kemah",
    "access": "20 Menit ke Utara Batu",
    "cap": "30–500 Pax",
    "terrain": "Hutan Pinus & Bumi Kemah",
    "rain": "Pendopo & Tenda Besar",
    "bus": "Parkir Rombongan Luas",
    "img": "/images/coban-talun-path.jpg",
    "lead": "Hutan pinus pekat dan bumi perkemahan — pilihan utama LDKS sekolah dan character camp yang menginap.",
    "desc": "Berada di ketinggian Tulungrejo dengan tegakan pinus yang rapat dan udara pegunungan yang segar, Coban Talun adalah rumah bagi banyak kegiatan LDKS sekolah, character camp, hingga fun offroad jeep dan high rope. Suasananya yang tenang sangat mendukung sesi refleksi kepemimpinan.",
    "facilities": [
      "Lapangan di tengah tegakan hutan pinus yang teduh",
      "Area kemah & tenda Apache Camp untuk program menginap",
      "Lintasan Flying Fox, High Rope & titik start Fun Offroad Jeep",
      "Pendopo cadangan hujan, toilet, musala & kamar bilas"
    ],
    "activities": [
      "LDKS Sekolah & Character Leadership Camp",
      "High Rope, Flying Fox & Papan Berjalan",
      "Jelajah jalur pinus & Fun Offroad Jeep 4x4",
      "Family Camp & malam api unggun"
    ],
    "paketDesc": "Sangat cocok untuk LDKS sekolah, team building mendalam, maupun kombinasi offroad dan high rope.",
    "paketLinks": [
      {
        "label": "Paket: Character & Leadership Camp",
        "href": "/paket/character-leadership-camp"
      },
      {
        "label": "Galeri Hutan Pinus Coban Talun",
        "href": "/galeri/pembukaan-hutan-pinus"
      }
    ],
    "waText": "Halo Cakrawala Batu, saya ingin tanya jadwal kegiatan di Coban Talun."
  }
];

export function getLokasiBySlug(slug: string): LokasiItem | undefined {
  return LOKASI_LIST.find((item) => item.slug === slug);
}
