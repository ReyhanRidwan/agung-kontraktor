/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Service, Article, Testimonial, FAQItem } from '../types';
import { IMAGES } from './images';

export const SERVICES: Service[] = [
  {
    id: 'bangun-baru',
    title: 'Bangun Rumah Baru',
    description: 'Wujudkan hunian eksklusif impian Anda dari lahan kosong hingga serah terima kunci fisik dengan standar presisi tinggi.',
    image: IMAGES.serviceBangunBaru,
    iconName: 'Building2',
    features: [
      'Desain arsitektur 3D realistis lengkap dengan Detailed Engineering Design (DED)',
      'Pekerjaan fondasi kuat (struktur tapak beton ganda / cakar ayam mendalam)',
      'Konstruksi dinding bata merah press kualitas tinggi dengan plester aci halus',
      'Pemasangan atap rangka baja ringan berkualitas dengan garansi pabrikan 15 tahun',
      'Proteksi waterproofing berlapis pada seluruh dak beton dan area basah toilet',
    ],
  },
  {
    id: 'renovasi-total',
    title: 'Renovasi Rumah Total',
    description: 'Transformasikan rumah lama Anda lewat perombakan tata ruang, penambahan tingkat lantai sekunder, maupun facelift eksterior.',
    image: IMAGES.serviceRenovasi,
    iconName: 'Wrench',
    features: [
      'Pembongkaran aman dan rekayasa ulang struktur penyangga lantai peningkat',
      'Peralihan sekat dinding konvensional ke layout open-space modern',
      'Peremajaan penuh instalasi kelistrikan (kabel SNI) dan pipa air anti mampet',
      'Penggantian kusen kayu keropos menjadi material alumunium kedap air',
      'Facelift fasad fasad eksterior dengan kombinasi conwood, batu alam, atau roster',
    ],
  },
  {
    id: 'arsitektur-interior',
    title: 'Arsitektur & Interior',
    description: 'Layanan perencanaan visualisasi tata ruang estetis dengan gambar 3D imersif dan gambar instalasi teknik mendetail.',
    image: IMAGES.serviceArsitektur,
    iconName: 'Palette',
    features: [
      'Asistensi konsep denah ruang fungsional sesuai arah mata angin',
      'Visualisasi Render 3D kualitas tinggi untuk eksterior dan interior',
      'Penyusunan Rencana Anggaran Biaya (RAB) rinci per item material',
      'Pembuatan furnitur kustom (kitchen set, kabinet wardrobe, backdrop TV)',
      'Simulasi tata pencahayaan (lighting design) untuk suasana hangat dinamis',
    ],
  },
  {
    id: 'konstruksi-komersial',
    title: 'Konstruksi Umum & Komersial',
    description: 'Pembangunan ruko, kantor cabang, kafe, hingga aula industri dengan fokus kecepatan pengerjaan, ketahanan beton, dan regulasi K3.',
    image: IMAGES.serviceKomersial,
    iconName: 'Briefcase',
    features: [
      'Perakitan kolom baja WF (Wide Flange) bersertifikat untuk bentang lebar',
      'Cor lantai beton industri (ready-mix K-300) tahan gesekan beban berat',
      'Pemasangan partisi kaca temper tebal dipadu bingkai baja ekspos',
      'Instalasi kelistrikan daya tinggi 3-phase beserta pengaman surge protector',
      'Pendampingan pengurusan izin mendirikan bangunan (PBG / SLF) wilayah Tangerang',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'proyek-1',
    name: 'Mansion Modern BSD City',
    category: 'Renovasi Total & Facelift',
    location: 'BSD City Cluster Melati, Tangerang',
    challenge: 'Mansion lama mengalami kelembaban tanah yang parah hingga merusak cat dinding lantai dasar, serta memiliki layout gelap, sumpek, dan aliran angin terhambat.',
    solution: 'Tim Agung Kontraktor membongkar sekat dalam, menerapkan metode injeksi semen waterproofing anti kapiler pada struktur fondasi kaki, merancang void tengah berlantai kaca untuk asupan cahaya alami, serta memasang kusen alumunium hitam modern.',
    beforeImg: IMAGES.project1Before,
    afterImg: IMAGES.project1After,
    gallery: IMAGES.project1Gallery,
  },
  {
    id: 'proyek-2',
    name: 'Hunian Tropis Minimalis Graha Raya',
    category: 'Bangun Baru dari Nol',
    location: 'Graha Raya Cluster Fortune, Tangerang Selatan',
    challenge: 'Lahan tapak memanjang yang diapit rumah tetangga dengan kondisi tanah bekas sawah/rawa berdaya dukung rendah, memicu risiko bangunan retak amblas.',
    solution: 'Menerapkan fondasi tapak plat beton ganda sedalam 2.5 meter dengan balok sloof pengikat silang 40x25 cm untuk stabilitas beban guncangan. Desain dirancang bergaya tropis minimalis dengan skylight kaca guna menghidupkan ruang tengah yang memanjang.',
    beforeImg: IMAGES.project2Before,
    afterImg: IMAGES.project2After,
    gallery: IMAGES.project2Gallery,
  },
  {
    id: 'proyek-3',
    name: 'Kabin Modern Karawaci',
    category: 'Ekstensi Lantai & Remodeling',
    location: 'Karawaci, Tangerang',
    challenge: 'Klien menginginkan penambahan lantai kamar mezzanine yang seakan-akan melayang di ruang tamu tanpa menggunakan tiang kolom tiup tengah agar tidak mempersempit space berkumpul.',
    solution: 'Membangun balok gantung kantilever baja komposit tersembunyi berbentang 6 meter yang menjepit kuat pada dinding struktural beton bertulang samping, menghasilkan lantai bertingkat melayang kokoh dengan keamanan tingkat presisi 100%.',
    beforeImg: IMAGES.project3Before,
    afterImg: IMAGES.project3After,
    gallery: IMAGES.project3Gallery,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testi-1',
    name: 'Bapak H. Gunawan',
    role: 'Pemilik Mansion BSD',
    projectType: 'Renovasi Rumah Total',
    review: 'Hasil renovasi total sangat memuaskan, dinding lembab yang puluhan tahun rusak kini kering sempurna. Pak Agung jujur soal material, tidak ada pengurangan semen atau besi. Sangat direkomendasikan untuk area Tangerang.',
    rating: 5,
  },
  {
    id: 'testi-2',
    name: 'Ibu Dr. Cynthia Pratama',
    role: 'Pemilik Vila Graha Raya',
    projectType: 'Bangun Rumah Baru',
    review: 'Sejak coretan denah awal arsitek sampai pengerjaan dinding di lapangan terpantau rapi. Mandornya ramah dan tidak malas memberi laporan foto mingguan di WA. Hasil akhir presisi, struktur beton kokoh sekali.',
    rating: 5,
  },
  {
    id: 'testi-3',
    name: 'Bapak Ferry Setiawan',
    role: 'Pengusaha Kafe Karawaci',
    projectType: 'Remodeling Mezzanine',
    review: 'Konstruksi baja melayang kafe saya dibangun tanpa tiang tengah, mulanya ragu tapi perhitungan struktur baja Agung Kontraktor luar biasa kokoh. Tamu-tamu kafe kagum dengan lantai kaca melayangnya.',
    rating: 5,
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Apakah Agung Kontraktor melayani jasa konstruksi di luar Tangerang?',
    answer: 'Kami memfokuskan pengerjaan utama untuk wilayah Tangerang Raya (Tangerang Kota, Tangerang Selatan, Batu Ceper, Graha Raya, BSD, Karawaci, Serpong, Cikokol) serta daerah perbatasan seperti Jakarta Barat dan Jakarta Selatan guna memudahkan pengawasan mandor di lapangan agar kualitas bangunan tetap premium.',
    category: 'layanan',
  },
  {
    id: 'faq-2',
    question: 'Bagaimana metode awal pengerjaan proyek dari tim Agung Kontraktor?',
    answer: 'Alur kerja kami bersih dan teratur: 1) Konsultasi awal via WA/Telp mengenai kebutuhan ruangan, 2) Survei lokasi offline gratis guna mengukur elevasi tanah, 3) Penyusunan draf arsitektur 3D & rincian Rencana Anggaran Biaya (RAB), 4) Pembentukan Kontrak Kerja (SPK tertulis), 5) Mobilisasi bahan, mandor serta tukang terampil menuju lapangan.',
    category: 'layanan',
  },
  {
    id: 'faq-3',
    question: 'Berapakah rata-rata estimasi biaya konstruksi per meter persegi?',
    answer: 'Estimasi biaya pembangunan berkisar antara Rp 3.500.000,- /m² (Kualitas Standar), Rp 5.000.000,- /m² (Kualitas Medium), hingga Rp 7.000.000,- ke atas /m² (Kualitas Premium). Harga ini dipengaruhi oleh spek material finishing, elevasi lantai, dan lokasi logistik tanah.',
    category: 'biaya',
  },
  {
    id: 'faq-4',
    question: 'Apakah harga bangunan di tengah jalan bisa membengkak tiba-tiba?',
    answer: 'Sama sekali tidak. Agung Kontraktor menerapkan prinsip Transparansi Anggaran. Seluruh jenis komoditas material, ukuran besi cor, dan upah harian tercantum dalam Surat Perjanjian Kontrak (SPK). Pekerjaan tambah-kurang baru akan dimulai setelah ada persetujuan hitam-di-atas-putih oleh Anda selaku pemilik rumah.',
    category: 'biaya',
  },
  {
    id: 'faq-5',
    question: 'Berapa lama pembangunan fisik rumah tinggal standar selesai dikerjakan?',
    answer: 'Pembangunan rumah tinggal standar lantai 1 lantai berkisar 3-4 bulan. Untuk hunian lantai 2 berukuran 120-200 m² umumnya memakan durasi 5-7 bulan kalender pengerjaan intensif, tergantung kondisi alam/cuaca di wilayah Tangerang.',
    category: 'timeline',
  },
  {
    id: 'faq-6',
    question: 'Apakah bangunan yang telah diserahterimakan memiliki garansi resmi?',
    answer: 'Ya, semua bangunan fisik kami memiliki Garansi Pemeliharaan Struktural penuh selama 120 hari (4 bulan) terhitung sejak serah terima kunci. Melindungi bangunan Anda secara menyeluruh dari risiko retak rambut dinding, pemasangan genteng bocor, kran air tersumbat, atau instalasi kabel bermasalah.',
    category: 'garansi',
  },
];

export const ARTICLES: Article[] = [
  {
    id: 'artikel-1',
    title: 'Panduan Memilih Fondasi Rumah yang Tepat pada Jenis Tanah Tangerang',
    category: 'Tips Konstruksi',
    date: '12 Mei 2026',
    readTime: '4 Menit Baca',
    summary: 'Wilayah Tangerang Raya memiliki karakteristik tanah bervariasi dari padat hingga bekas rawa basah. Simak tips memilih fondasi cakar ayam agar struktur tahan guncangan dan anti retak amblas.',
    image: IMAGES.project1Before,
    content: [
      'Memilih fondasi yang tidak sesuai dengan karakter dasar tanah adalah penyebab nomor satu terjadinya keretakan dinding secara struktural (retak amblas). Untuk area Batu Ceper dan sekitarnya yang dahulunya didominasi area resapan air, kestabilan tanah harus menjadi prioritas.',
      'Jenis fondasi batu kali aman digunakan untuk hunian 1 lantai berbeban ringan. Namun jika Anda merencanakan rumah bertingkat, mutlak diperlukan fondasi tapak plat beton (footplate/cakar ayam) dengan kedalaman minimal 1,5 hingga 2,5 meter.',
      'Selain cakar ayam, pastikan balok pengikat dasar (sloof) menggunakan besi beton berstandard SNI minimal ulir diameter 12 mm untuk menangkis fluktuasi pergerakan tanah di musim kemarau basah.',
    ],
  },
  {
    id: 'artikel-2',
    title: 'Renovasi Hemat Anggaran: 5 Skala Prioritas Penting Sebelum Memulai Pembongkaran',
    category: 'Inspirasi Biaya',
    date: '28 Mei 2026',
    readTime: '5 Menit Baca',
    summary: 'Agar anggaran konstruksi tidak membengkak di tengah pengerjaan, simak bagian mana saja yang harus direnovasi terlebih dahulu dan material apa yang bisa Anda gantikan.',
    image: IMAGES.serviceRenovasi,
    content: [
      'Banyak pemilik rumah salah melangkah dengan merenovasi interior dekoratif terlebih dahulu sebelum mematangkan fungsi struktural luar rumah. Hal ini berujung pemborosan biaya ganda.',
      'Tahap pertama renovasi hemat yang mutlak harus diamankan adalah perbaikan atap bocor dan talang air hujan. Air yang merembes akan merusak gypsum plafon mewah sedemikian cepat.',
      'Tahap kedua, audit instalasi pembuangan selokan toilet. Setelah masalah struktur aman, barulah masuk ke restorasi cat eksterior finishing kosmetik seperti conwood fasad atau marmer buatan.',
    ],
  },
  {
    id: 'artikel-3',
    title: 'Mengenal Tren Desain Rumah Tropis Modern: Ramah Energi dan Asri',
    category: 'Tren Arsitektur',
    date: '04 Juni 2026',
    readTime: '3 Menit Baca',
    summary: 'Desain rumah tropis minimalis semakin dicari karena penghematan listrik yang masif berkat lubang ventilasi cerdas dan tata letak void pencahayaan tinggi.',
    image: IMAGES.serviceArsitektur,
    content: [
      'Gaya hunian tropis modern bukan sekadar urusan menaruh tanaman hijau di sudut kamar. Ini adalah ilmu menyeimbangkan panas khatulistiwa dengan aliran angin alami menggunakan ventilasi silang (cross-ventilation).',
      'Desain atap ber-pitch tinggi di atas 30 derajat dengan overstek lebar (teritisan) adalah kunci melindungi dinding acian halus dari paparan matahari terik langsung dan deburan hujan angin kencang.',
      'Gunakan jendela tinggi berporos pivot dan pasang kisi-kisi atau jalusi alumunium. Selain terlihat dinamis, sirkulasi udara kustom ini membebaskan ketergantungan AC secara drastis saat siang hari.',
    ],
  },
  {
    id: 'artikel-4',
    title: 'Rahasia Sukses Desain Open Space: Trik Mengatur Sekat Tanpa Mempersempit Ruang',
    category: 'Desain Ruang',
    date: '05 Juni 2026',
    readTime: '4 Menit Baca',
    summary: 'Desain tanpa sekat mematahkan sekat ruang tamu, ruang makan, dan dapur konvensional. Pelajari trik pemisah visual menggunakan penataan lantai dan instalasi lampu gantung.',
    image: IMAGES.project2After,
    content: [
      'Mendesain tata rumah mungil di lahan Tangerang menuntut kreativitas tinggi. Pilihan terbaik mengatasinya adalah dengan meruntuhkan dinding masif pemisah ruang tengah.',
      'Untuk membagi zona aktivitas, Anda bisa menerapkan level lantai bertingkat rendah (split level), maupun corak ubin granit bermotif beda. Dapur menggunakan granit semen ekspos, sedangkan ruang lounge menggunakan ubin kayu laminasi hangat.',
      'Pasang partisi fungsional portabel seperti rak buku kayu terbuka berkaki ramping atau sekat kaca transparan ramping untuk tetap menjaga privasi kerja tanpa memotong keleluasaan pandangan mata.',
    ],
  },
  {
    id: 'artikel-5',
    title: 'Tips Membaca Rencana Anggaran Biaya (RAB) Agar Menghindari Kontraktor Nakal',
    category: 'Edukasi Kontraktor',
    date: '07 Juni 2026',
    readTime: '6 Menit Baca',
    summary: 'Rencana Anggaran Biaya tidak boleh berbunyi borongan glondongan lump-sum. Pelajari detail spesifikasi bahan material, volume meteran kubik, dan upah kerja yang benar.',
    image: IMAGES.serviceKomersial,
    content: [
      'Hindari menyetujui penawaran jasa kontraktor yang hanya menulis satu baris kalimat: "Bangun Rumah - Rp 500.000.000,- Borongan Total". Ini adalah celah hukum yang sangat rawan memicu pengurangan mutu beton.',
      'RAB yang benar berstandard industri wajib mencantumkan lampiran berrincian tabulasi terpisah per item pengerjaan: mulai dari volume pengerjaan galian tanah padat m³, ukuran diameter besi beton mm, hingga merk semen serta pipa PVC.',
      'Pahami jua perbandingan harga antar vendor. Jangan mudah tergiur harga di bawah standard pasar, karena material struktural besi banci dan cor pasir hitam murahan taruhannya adalah nyawa keluarga Anda.',
    ],
  },
];
