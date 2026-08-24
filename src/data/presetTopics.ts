export interface PresetTopic {
  id: string;
  title: string;
  category: 'Akhlak' | 'Ibadah' | 'Kisah & Teladan' | 'Keseharian & Sekolah';
  shortDesc: string;
  ayatSnippet: string;
  recommendedStyle: 'Ceria' | 'Tegas' | 'Menyentuh Hati';
  keywords: string[];
}

export const PRESET_TOPICS: PresetTopic[] = [
  {
    id: 'birrul-walidain',
    title: 'Birrul Walidain: Berbakti & Membahagiakan Orang Tua',
    category: 'Akhlak',
    shortDesc: 'Nasihat cinta kepada ayah & bunda, kunci ridho Allah dan pintu surga.',
    ayatSnippet: 'QS. Al-Isra: 23 — Perintah berbuat baik kepada orang tua',
    recommendedStyle: 'Menyentuh Hati',
    keywords: ['ibu', 'ayah', 'ridho', 'surga', 'berbakti']
  },
  {
    id: 'sholat-tiang-agama',
    title: 'Sholat 5 Waktu: Tiang Agama & Benteng Anak Sholeh',
    category: 'Ibadah',
    shortDesc: 'Pentingnya sholat tepat waktu, jangan sampai lalai karena main game atau malas.',
    ayatSnippet: 'HR. Baihaqi — Sholat adalah tiang agama',
    recommendedStyle: 'Tegas',
    keywords: ['sholat', 'adzan', 'subuh', 'tiang agama', 'disiplin']
  },
  {
    id: 'kejujuran-anak-sdit',
    title: 'Kejujuran: Mahkota Anak Sholeh dan Cerdas',
    category: 'Akhlak',
    shortDesc: 'Menjunjung tinggi kejujuran saat ujian, berteman, dan dalam kehidupan sehari-hari.',
    ayatSnippet: 'HR. Bukhari & Muslim — Kejujuran membawa kepada kebaikan',
    recommendedStyle: 'Ceria',
    keywords: ['jujur', 'amanah', 'tidak curang', 'akhlak terpuji']
  },
  {
    id: 'adab-menuntut-ilmu',
    title: 'Adab Menuntut Ilmu & Menghormati Ustadz/Ustadzah',
    category: 'Keseharian & Sekolah',
    shortDesc: 'Menghargai jasa guru, adab duduk di kelas, dan semangat belajar demi masa depan.',
    ayatSnippet: 'QS. Al-Mujadilah: 11 — Allah meninggikan orang berilmu',
    recommendedStyle: 'Ceria',
    keywords: ['guru', 'ustadz', 'ilmu', 'adab', 'sekolah']
  },
  {
    id: 'menjaga-lisan-stop-bullying',
    title: 'Menjaga Lisan & Stop Bullying di Sekolah!',
    category: 'Keseharian & Sekolah',
    shortDesc: 'Berkata baik atau diam, larangan mengejek teman, dan indahnya ukhuwah Islamiyah.',
    ayatSnippet: 'HR. Bukhari — Berkata baik atau diam',
    recommendedStyle: 'Tegas',
    keywords: ['lisan', 'stop bully', 'teman', 'ukhuwah', 'senyum']
  },
  {
    id: 'cinta-al-quran',
    title: 'Generasi Qurani: Sahabat Setia Al-Qur\'an Sejak Dini',
    category: 'Ibadah',
    shortDesc: 'Keutamaan menghafal dan mentadaburi ayat Al-Qur\'an pembawa mahkota kemuliaan.',
    ayatSnippet: 'HR. Tirmidzi — Mahkota kemuliaan bagi orang tua penghafal Qur\'an',
    recommendedStyle: 'Menyentuh Hati',
    keywords: ['qur\'an', 'tahfidz', 'mahkota', 'ayat suci', 'pahala']
  },
  {
    id: 'kebersihan-sebagian-iman',
    title: 'Kebersihan Lingkungan: Sebagian dari Iman',
    category: 'Keseharian & Sekolah',
    shortDesc: 'Membuang sampah pada tempatnya, menjaga kerapian kelas dan cinta alam ciptaan Allah.',
    ayatSnippet: 'HR. Muslim — Kebersihan itu sebagian dari iman',
    recommendedStyle: 'Ceria',
    keywords: ['bersih', 'sampah', 'sehat', 'iman', 'sekolah hijau']
  },
  {
    id: 'sabar-dan-syukur',
    title: 'Dua Sayap Kehidupan: Sabar dan Syukur',
    category: 'Akhlak',
    shortDesc: 'Menghadapi kesulitan dengan sabar dan nikmat dengan mengucap Alhamdulillah.',
    ayatSnippet: 'QS. Ibrahim: 7 — Jika kamu bersyukur, pasti Ku-tambah nikmat-Ku',
    recommendedStyle: 'Ceria',
    keywords: ['sabar', 'syukur', 'alhamdulillah', 'pantang menyerah']
  }
];

export const GRADE_OPTIONS = [
  'Kelas 1 SDIT (Level Pemula Cilik)',
  'Kelas 2 SDIT (Level Dasar)',
  'Kelas 3 SDIT (Level Menengah Muda)',
  'Kelas 4 SDIT (Level Utama Lomba)',
  'Kelas 5 SDIT (Level Mahir Lomba)',
  'Kelas 6 SDIT (Level Senior Dai Muda)'
];
