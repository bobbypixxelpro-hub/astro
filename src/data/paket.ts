export interface PaketRundownItem {
  jam: string;
  sesi: string;
  detail: string;
}

export interface PaketLink {
  label: string;
  href: string;
}

export interface PaketItem {
  id: string;
  title: string;
  segment: string;
  segments: string[];
  badgeTone: 'pine' | 'terra';
  meta: string;
  minPax: string;
  durasi: string;
  lokasi: string;
  price: string;
  img: string;
  lead: string;
  cardDesc: string;
  cardBullets: string[];
  desc: string;
  included: string[];
  addons: string[];
  rundown: PaketRundownItem[];
  lokasiLinks: PaketLink[];
  waText: string;
}

export const PAKET_LIST: PaketItem[] = [
  {
    "id": "corporate-team-synergy",
    "title": "Corporate Team Synergy",
    "segment": "Perusahaan",
    "meta": "Min. 30 pax • Full Day",
    "minPax": "30 Pax",
    "durasi": "Full Day (08.00–15.30)",
    "lokasi": "Coban Rais / Taman Selecta",
    "price": "Rp 225.000",
    "img": "/images/corporate-synergy.jpg",
    "lead": "Dirancang untuk memperkuat komunikasi lintas divisi dan kepemimpinan melalui simulasi problem-solving di alam terbuka Kota Batu.",
    "desc": "Program Corporate Team Synergy menggabungkan simulasi komunikasi, koordinasi strategi, dan evaluasi reflektif bersama fasilitator bersertifikat BNSP. Setiap tantangan dirancang agar divisi yang jarang berinteraksi di kantor bisa bekerja dalam satu ritme, lalu ditutup dengan final project kolaboratif.",
    "included": [
      "Fasilitator & Master Games bersertifikat BNSP",
      "Ice breaking, synergy games & final project kolaboratif",
      "1x makan siang prasmanan & 1x coffee break",
      "Tiket masuk lokasi & sewa lapangan utama",
      "Sound system lapangan & spanduk acara rombongan",
      "Dokumentasi foto & video highlight kegiatan",
      "Air mineral isi ulang, P3K standar & tim medis siaga"
    ],
    "addons": [
      "Tambahan wahana Fun Offroad Jeep 4x4 (3 jam)",
      "Lintasan Flying Fox & High Rope",
      "Paket menginap 2H1M di hotel/villa Kota Batu",
      "Transportasi bus pariwisata dari Malang/Surabaya"
    ],
    "rundown": [
      [
        "08.00 – 08.30",
        "Registrasi peserta, pembagian kelompok & briefing keselamatan"
      ],
      [
        "08.30 – 09.30",
        "Opening, ice breaking & energizer pencair suasana"
      ],
      [
        "09.30 – 10.15",
        "Coffee break & koordinasi strategi tim"
      ],
      [
        "10.15 – 12.00",
        "Sesi Synergy Games (komunikasi, trust & problem-solving)"
      ],
      [
        "12.00 – 13.15",
        "ISHOMA & makan siang prasmanan"
      ],
      [
        "13.15 – 14.45",
        "Final Project kolaboratif seluruh divisi"
      ],
      [
        "14.45 – 15.30",
        "Debriefing, refleksi nilai kerja tim & foto bersama"
      ]
    ],
    "lokasiLinks": [
      {
        "label": "Detail Lokasi: Coban Rais",
        "href": "/lokasi/coban-rais"
      },
      {
        "label": "Detail Lokasi: Taman Selecta",
        "href": "/lokasi/taman-selecta"
      }
    ],
    "waText": "Halo Cakrawala Batu, saya tertarik detail paket Corporate Team Synergy (Rp 225.000/pax).",
    "segments": [
      "perusahaan"
    ],
    "badgeTone": "pine",
    "cardDesc": "Program half-day hingga full-day untuk meningkatkan komunikasi lintas divisi, koordinasi strategis, dan kekompakan tim.",
    "cardBullets": [
      "Fasilitator & Master Games bersertifikat",
      "1x makan siang + 1x coffee break",
      "Dokumentasi foto & video highlight"
    ]
  },
  {
    "id": "character-leadership-camp",
    "title": "Character & Leadership Camp",
    "segment": "Sekolah & LDKS",
    "meta": "Min. 40 pax • 1 Hari",
    "minPax": "40 Pax",
    "durasi": "1 Hari (07.30–15.00)",
    "lokasi": "Coban Talun / Bumi Perkemahan",
    "price": "Rp 145.000",
    "img": "/images/ldks-camp.jpg",
    "lead": "Program edukasi luar ruang untuk siswa SD–SMA dan mahasiswa OSIS guna melatih kemandirian, disiplin, serta empati kelompok.",
    "desc": "Character & Leadership Camp dirancang khusus untuk agenda LDKS sekolah, OSIS, dan organisasi kampus. Materi disampaikan lewat metode experiential learning yang aktif dan aman—melatih kedisiplinan, keberanian mengambil keputusan, dan tanggung jawab terhadap teman satu regu tanpa kesan kaku.",
    "included": [
      "Trainer BNSP & pendamping lapangan berpengalaman menangani pelajar",
      "Materi leadership, kedisiplinan & permainan ketangkasan aman",
      "1x makan siang kotak bergizi & 1x snack pagi",
      "Tiket masuk lokasi & pendampingan guru gratis",
      "Sertifikat kegiatan untuk peserta & pihak sekolah",
      "Sound system lapangan, air mineral & P3K siaga"
    ],
    "addons": [
      "Opsi menginap 2H1M di tenda Apache Camp Coban Talun",
      "Api unggun & malam refleksi kepemimpinan",
      "Wahana Flying Fox atau Jelajah Hutan Pinus",
      "Dokumentasi video aftermovie kegiatan sekolah"
    ],
    "rundown": [
      [
        "07.30 – 08.15",
        "Kedatangan rombongan, apel pembukaan & pembentukan regu"
      ],
      [
        "08.15 – 09.30",
        "Dinamika kelompok, yel-yel regu & snack pagi"
      ],
      [
        "09.30 – 11.45",
        "Sesi Leadership Games & ketangkasan berpos"
      ],
      [
        "11.45 – 13.00",
        "ISHOMA & makan siang kotak bergizi"
      ],
      [
        "13.00 – 14.15",
        "Simulasi kepemimpinan & final challenge regu"
      ],
      [
        "14.15 – 15.00",
        "Refleksi nilai karakter, penyerahan sertifikat & penutupan"
      ]
    ],
    "lokasiLinks": [
      {
        "label": "Detail Lokasi: Coban Talun",
        "href": "/lokasi/coban-talun"
      },
      {
        "label": "Baca Checklist LDKS 1 Hari",
        "href": "/blog/checklist-ldks-1-hari"
      }
    ],
    "waText": "Halo Cakrawala Batu, saya tertarik detail paket Character & Leadership Camp (Rp 145.000/pax) untuk sekolah.",
    "segments": [
      "sekolah"
    ],
    "badgeTone": "pine",
    "cardDesc": "Pelatihan kepemimpinan, kedisiplinan, dan kemandirian siswa SD–SMA maupun mahasiswa melalui experiential learning.",
    "cardBullets": [
      "Materi disesuaikan jenjang usia peserta",
      "Gratis pendampingan guru / pembina",
      "P3K lengkap & tim medis siaga"
    ]
  },
  {
    "id": "family-fun-gathering",
    "title": "Family Fun Gathering Batu",
    "segment": "Keluarga & Komunitas",
    "meta": "Min. 20 pax • Half Day",
    "minPax": "20 Pax",
    "durasi": "Half Day (4–5 Jam)",
    "lokasi": "Taman Selecta / Songgoriti",
    "price": "Rp 165.000",
    "img": "/images/paket-hero.jpg",
    "lead": "Permainan santai penuh tawa yang dapat diikuti anak-anak hingga orang tua, lengkap dengan area piknik teduh dan wahana ringan.",
    "desc": "Cocok untuk acara arisan keluarga besar, reuni komunitas, maupun company family day yang membawa anak dan orang tua. Alur kegiatan dibuat ringan, inklusif, penuh tawa dengan MC interaktif sehingga seluruh anggota keluarga dari segala usia merasa terlibat.",
    "included": [
      "MC interaktif & fasilitator ramah anak hingga lansia",
      "Fun games lintas usia & 1x wahana flying fox",
      "1x makan siang prasmanan khas Jawa Timur",
      "Hadiah hiburan kelompok & spanduk gathering",
      "Area piknik teduh & pendopo cadangan",
      "Sound system, air mineral & P3K standar"
    ],
    "addons": [
      "Tiket wahana tambahan di Taman Selecta / berendam air panas Songgoriti",
      "Kambing guling atau snack sore tradisional Batu",
      "Dokumentasi foto & video keluarga",
      "Doorprize paket oleh-oleh khas Kota Batu"
    ],
    "rundown": [
      [
        "08.30 – 09.00",
        "Kumpul peserta di area piknik & foto keluarga besar"
      ],
      [
        "09.00 – 10.00",
        "Pemanasan santai & fun games anak–orang tua"
      ],
      [
        "10.00 – 11.30",
        "Lomba kekompakan keluarga & sesi wahana flying fox"
      ],
      [
        "11.30 – 12.15",
        "Pembagian hadiah hiburan & penutupan MC"
      ],
      [
        "12.15 – 13.30",
        "Makan siang prasmanan khas Jawa Timur & acara bebas"
      ]
    ],
    "lokasiLinks": [
      {
        "label": "Detail Lokasi: Taman Selecta",
        "href": "/lokasi/taman-selecta"
      },
      {
        "label": "Detail Lokasi: Songgoriti",
        "href": "/lokasi/songgoriti"
      }
    ],
    "waText": "Halo Cakrawala Batu, saya tertarik detail paket Family Fun Gathering Batu (Rp 165.000/pax).",
    "segments": [
      "keluarga"
    ],
    "badgeTone": "terra",
    "cardDesc": "Permainan ringan lintas usia yang santai, penuh tawa, dan cocok untuk keluarga besar, arisan, hingga reuni.",
    "cardBullets": [
      "Aktivitas aman untuk anak & lansia",
      "Sound system & spanduk acara",
      "Opsi tambahan barbeque malam"
    ]
  },
  {
    "id": "outbound-rafting-brantas",
    "title": "Outbound + Rafting Sungai Brantas",
    "segment": "Favorit • Combo",
    "meta": "Min. 20 pax • Full Day",
    "minPax": "20 Pax",
    "durasi": "Full Day (08.00–15.30)",
    "lokasi": "Basecamp Torongrejo, Kota Batu",
    "price": "Rp 340.000",
    "img": "/images/rafting-combo.jpg",
    "lead": "Kombinasi sesi kekompakan pagi hari dilanjutkan arung jeram sepanjang 7 km di Sungai Brantas dengan pemandu berlisensi.",
    "desc": "Paket terlaris untuk rombongan perusahaan maupun komunitas yang ingin mendapatkan manfaat team building sekaligus pengalaman adrenalin aman di sungai. Pagi hari diisi permainan kekompakan darat, lalu siang hari dilanjutkan pengarungan Sungai Brantas sepanjang 7 km (Grade II–III) yang ramah bagi pemula.",
    "included": [
      "Sesi outbound team building pagi + pengarungan rafting ±2 jam (7 km)",
      "Peralatan rafting lengkap (helm, pelampung, dayung, perahu karet)",
      "Pemandu sungai (skipper) berlisensi & tim rescue",
      "Shuttle antar-jemput titik start–finish & kamar bilas air hangat",
      "Makan siang hangat & minuman jahe pasca-rafting",
      "Asuransi kegiatan & tim medis siaga"
    ],
    "addons": [
      "Dokumentasi foto & video aksi di titik jeram",
      "Tambahan sesi Fun Offroad Jeep 4x4",
      "Coffee break pagi & snack gorengan hangat",
      "Penginapan villa/hotel di sekitar Kota Batu"
    ],
    "rundown": [
      [
        "08.00 – 08.30",
        "Registrasi di Basecamp Torongrejo & welcome drink"
      ],
      [
        "08.30 – 11.00",
        "Sesi Outbound Team Building & Synergy Games"
      ],
      [
        "11.00 – 12.15",
        "Makan siang hangat & persiapan perlengkapan rafting"
      ],
      [
        "12.15 – 14.30",
        "Briefing safety & pengarungan Sungai Brantas (7 km, Grade II–III)"
      ],
      [
        "14.30 – 15.30",
        "Shuttle kembali ke basecamp, bilas air hangat & minum jahe hangat"
      ]
    ],
    "lokasiLinks": [
      {
        "label": "Detail Wahana: Rafting Brantas",
        "href": "/wahana/rafting-brantas"
      },
      {
        "label": "Baca Artikel Rafting Brantas",
        "href": "/blog/outbound-rafting-sungai-brantas"
      }
    ],
    "waText": "Halo Cakrawala Batu, saya tertarik detail paket combo Outbound + Rafting Sungai Brantas (Rp 340.000/pax).",
    "segments": [
      "perusahaan",
      "keluarga"
    ],
    "badgeTone": "terra",
    "cardDesc": "Kombinasi team building pagi di hutan pinus dan arung jeram grade II–III Sungai Brantas pada siang hari.",
    "cardBullets": [
      "Perahu karet, helm, pelampung & pemandu",
      "Asuransi peserta selama kegiatan",
      "Antar-jemput lokal antar titik kegiatan"
    ]
  }
];

export function getPaketById(id: string): PaketItem | undefined {
  return PAKET_LIST.find((item) => item.id === id);
}
