export interface WahanaComboLink {
  label: string;
  href: string;
}

export interface WahanaItem {
  id: string;
  title: string;
  meta: string;
  lokasi: string;
  dur: string;
  pax: string;
  level: string;
  img: string;
  lead: string;
  desc: string;
  gear: string[];
  benefits: string[];
  comboNote: string;
  comboLinks: WahanaComboLink[];
  galeri: string;
  waText: string;
}

export const WAHANA_LIST: WahanaItem[] = [
  {
    "id": "team-building",
    "title": "Team Building",
    "meta": "2–4 Jam",
    "lokasi": "Coban Rais / Coban Talun / Selecta",
    "dur": "2–4 Jam",
    "pax": "Min. 20 Pax",
    "level": "Semua Segmen",
    "img": "/images/team-building.jpg",
    "lead": "Simulasi kolaborasi, kepercayaan tim, dan kepemimpinan di area teduh hutan pinus.",
    "desc": "Sesi Team Building Cakrawala Batu menggabungkan ice breaking, synergy games berpos, dan final project bersama. Materi disesuaikan dengan profil rombongan — mulai dari perusahaan, instansi BUMN, sekolah LDKS, hingga komunitas keluarga.",
    "gear": [
      "Properti permainan synergy & papan berjalan lengkap",
      "Sound system lapangan & pengeras suara fasilitator",
      "Trainer BNSP per kelompok & tim P3K siaga",
      "Pendopo cadangan apabila cuaca gerimis"
    ],
    "benefits": [
      "Mencairkan komunikasi lintas divisi tanpa hierarki kaku",
      "Melatih problem-solving dan sinkronisasi kerja tim",
      "Meningkatkan rasa percaya dan kepemimpinan lapangan"
    ],
    "comboNote": "Menjadi inti dari seluruh program Corporate Team Synergy, Character & Leadership Camp, dan Family Fun Gathering.",
    "comboLinks": [
      {
        "label": "Corporate Team Synergy",
        "href": "/paket/corporate-team-synergy"
      },
      {
        "label": "Character & Leadership Camp",
        "href": "/paket/character-leadership-camp"
      }
    ],
    "galeri": "/galeri/lingkaran-kekompakan",
    "waText": "Halo Cakrawala Batu, saya ingin menjadwalkan sesi Team Building untuk rombongan kami."
  },
  {
    "id": "rafting-brantas",
    "title": "Rafting Brantas",
    "meta": "7 KM • Grade II–III",
    "lokasi": "Basecamp Torongrejo, Kota Batu",
    "dur": "±2 Jam Sungai",
    "pax": "Min. 20 Pax",
    "level": "Ramah Pemula",
    "img": "/images/rafting-brantas.jpg",
    "lead": "Arung jeram aman untuk pemula dengan pemandu sungai bersertifikat dan perlengkapan lengkap.",
    "desc": "Pengarungan Sungai Brantas sepanjang 7 km menyuguhkan kombinasi jeram seru Grade II–III dan aliran tenang yang cocok untuk pemula maupun peserta yang belum bisa berenang. Tersedia shuttle antar-jemput serta kamar bilas air hangat di basecamp.",
    "gear": [
      "Perahu karet standar keselamatan & dayung",
      "Helm pelindung kepala & pelampung (life jacket)",
      "Pemandu sungai (skipper) berlisensi & tim rescue",
      "Shuttle finish–basecamp, bilas air hangat & minuman jahe"
    ],
    "benefits": [
      "Menguji kekompakan mendayung mengikuti instruksi bersama",
      "Menghilangkan kejenuhan kerja dengan kesegaran sungai Batu",
      "Dilengkapi asuransi kegiatan & pengecekan debit sungai"
    ],
    "comboNote": "Paling populer dikombinasikan dalam paket Combo Full Day Outbound + Rafting Sungai Brantas.",
    "comboLinks": [
      {
        "label": "Outbound + Rafting Sungai Brantas",
        "href": "/paket/outbound-rafting-brantas"
      },
      {
        "label": "Artikel Rafting Brantas",
        "href": "/blog/outbound-rafting-sungai-brantas"
      }
    ],
    "galeri": "/galeri/rafting-sungai-brantas",
    "waText": "Halo Cakrawala Batu, saya ingin tanya jadwal Rafting Sungai Brantas."
  },
  {
    "id": "fun-offroad-jeep",
    "title": "Fun Offroad Jeep",
    "meta": "3 Jam • 4x4 Jeep",
    "lokasi": "Jalur Pinus Coban Talun",
    "dur": "±3 Jam",
    "pax": "4 Pax / Jeep",
    "level": "Petualangan Ringan",
    "img": "/images/offroad-jeep.jpg",
    "lead": "Jelajah jalur perkebunan apel, hutan pinus Coban Talun, dan gardu pandang lereng gunung.",
    "desc": "Dengan armada Jeep 4x4 berkapasitas 4 peserta per unit, rombongan diajak menyusuri trek tanah hutan pinus, perkebunan apel warga Batu, serta berhenti di titik panorama pegunungan untuk sesi foto bersama.",
    "gear": [
      "Unit Jeep 4x4 terawat dengan driver lokal berpengalaman",
      "Koordinasi konvoi & komunikasi antar-unit selama rute",
      "Perhentian di gardu pandang & area hutan pinus Coban Talun"
    ],
    "benefits": [
      "Pengalaman petualangan alam tanpa membutuhkan fisik berat",
      "Cocok untuk eksekutif, komunitas, maupun keluarga",
      "Banyak titik foto ikonik di lereng pegunungan Batu"
    ],
    "comboNote": "Dapat ditambahkan sebagai sesi petualangan setelah Corporate Team Synergy atau Outbound pagi di Coban Talun.",
    "comboLinks": [
      {
        "label": "Corporate Team Synergy",
        "href": "/paket/corporate-team-synergy"
      },
      {
        "label": "Lokasi Coban Talun",
        "href": "/lokasi/coban-talun"
      }
    ],
    "galeri": "/galeri/fun-offroad-jeep",
    "waText": "Halo Cakrawala Batu, saya tertarik menambahkan Fun Offroad Jeep 4x4 untuk rombongan kami."
  },
  {
    "id": "high-rope-camp",
    "title": "High Rope & Camp",
    "meta": "Ramah Anak",
    "lokasi": "Coban Talun & Taman Selecta",
    "dur": "Sesuai Agenda",
    "pax": "Min. 20 Pax",
    "level": "Ramah Anak & Dewasa",
    "img": "/images/flying-fox.webp",
    "lead": "Flying fox, jembatan tali, dan area kemah keluarga dengan pengawasan penuh tim teknis.",
    "desc": "Wahana ketinggian seperti flying fox dan jembatan tali melatih keberanian dan kepercayaan diri peserta dengan standar pengaman ganda. Untuk program menginap, tersedia juga bumi perkemahan dan tenda kerucut ala Apache Camp di tengah hutan pinus Coban Talun.",
    "gear": [
      "Full-body harness, helm, carabiner & pengaman ganda",
      "Inspeksi peralatan oleh Safety Officer sebelum sesi dimulai",
      "Opsi tenda kerucut Apache Camp & aula pendopo cadangan"
    ],
    "benefits": [
      "Melatih keberanian keluar dari zona nyaman dengan aman",
      "Wahana flying fox sudah termasuk di paket Family Fun Gathering",
      "Pilihan tepat untuk LDKS menginap maupun Family Camp"
    ],
    "comboNote": "Tersedia dalam paket Family Fun Gathering Batu maupun sebagai tambahan pada Character & Leadership Camp.",
    "comboLinks": [
      {
        "label": "Family Fun Gathering Batu",
        "href": "/paket/family-fun-gathering"
      },
      {
        "label": "Character & Leadership Camp",
        "href": "/paket/character-leadership-camp"
      }
    ],
    "galeri": "/galeri/flying-fox-pinus",
    "waText": "Halo Cakrawala Batu, saya ingin tanya aktivitas High Rope, Flying Fox, atau Family Camp."
  }
];

export function getWahanaById(id: string): WahanaItem | undefined {
  return WAHANA_LIST.find((item) => item.id === id);
}
