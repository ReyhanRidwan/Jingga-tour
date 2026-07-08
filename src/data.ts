import { Destination, TourPackage, Review } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'nusa-penida',
    name: 'Nusa Penida',
    image: '/src/assets/images/hero_bali_1782818190522.jpg',
    description: 'Nusa Penida adalah pulau eksotis yang terkenal dengan tebing-tebing kapur raksasa yang dramatis, perairan biru turquoise yang jernih, dan pantai berpasir putih yang sangat memesona.',
    highlights: ['Kelingking Beach (T-Rex Cliff)', 'Broken Beach', 'Angel\'s Billabong', 'Crystal Bay'],
    bestTime: 'April - Oktober (Musim Kemarau)',
    weather: '28°C - 31°C, Cerah Berawan',
    duration: 'Sangat disarankan untuk trip 1 hari atau menginap 2 hari 1 malam.'
  },
  {
    id: 'nusa-dua',
    name: 'Nusa Dua',
    image: '/src/assets/images/nusa_dua_1782818205825.jpg',
    description: 'Kawasan resor elit berkelas internasional dengan jajaran pantai yang tenang, air laut yang sangat bersih, pasir putih yang empuk, dan taman tropis yang sangat tertata rapi.',
    highlights: ['Pantai Geger', 'Water Blow', 'Tari Kecak Nusa Dua', 'Water Sports di Tanjung Benoa'],
    bestTime: 'Sepanjang tahun',
    weather: '27°C - 30°C, Cerah',
    duration: 'Cocok untuk liburan keluarga atau bersantai setengah hari.'
  },
  {
    id: 'bedugul',
    name: 'Bedugul',
    image: '/src/assets/images/bedugul_1782818217106.jpg',
    description: 'Daerah pegunungan yang sejuk di Bali tengah, terkenal dengan danau vulkanik Beratan yang tenang dan pura ikonik Ulun Danu yang seolah terapung di atas permukaan air.',
    highlights: ['Pura Ulun Danu Beratan', 'Kebun Raya Eka Karya', 'Pasar Candi Kuning', 'Danau Buyan & Tamblingan'],
    bestTime: 'Juni - September (Suhu udara sangat sejuk)',
    weather: '18°C - 24°C, Sejuk / Berkabut',
    duration: 'Disarankan sebagai rute tour sehari penuh (Full-day Tour).'
  },
  {
    id: 'handara-gate',
    name: 'Handara Gate',
    image: '/src/assets/images/handara_1782818227755.jpg',
    description: 'Gerbang tradisional Bali yang megah dan sangat ikonik dengan latar belakang bukit-bukit hijau subur berselimut kabut mistis, menjadikannya salah satu spot foto paling populer.',
    highlights: ['Berfoto di Gerbang Ikonik', 'Padang Golf Handara', 'Hutan Lindung Sekitar', 'Hutan Pinus Pancasari'],
    bestTime: 'Pagi hari jam 06.00 - 08.00 (Menghindari antrean)',
    weather: '17°C - 23°C, Sejuk dan Segar',
    duration: 'Satu paket kunjungan searah dengan Bedugul.'
  },
  {
    id: 'uluwatu',
    name: 'Uluwatu',
    image: '/src/assets/images/uluwatu_1782818244922.jpg',
    description: 'Pura luhur yang berdiri kokoh di puncak tebing karang setinggi 97 meter yang menjorok langsung ke Samudra Hindia, terkenal dengan pertunjukan Tari Kecak yang epik saat sunset.',
    highlights: ['Pura Luhur Uluwatu', 'Pertunjukan Tari Kecak & Api', 'Pantai Suluban (Single Fin)', 'Melihat Kera Liar yang Ramah'],
    bestTime: 'Sore hari jam 16.30 (Untuk menikmati Tari Kecak)',
    weather: '26°C - 29°C, Berangin, Sunset Indah',
    duration: 'Terbaik dikunjungi mulai sore hari hingga makan malam seafood di Jimbaran.'
  },
  {
    id: 'gwk',
    name: 'GWK',
    image: '/src/assets/images/gwk_1782818257139.jpg',
    description: 'Garuda Wisnu Kencana (GWK) Cultural Park adalah rumah bagi patung tembaga raksasa Dewa Wisnu menunggangi burung legendaris Garuda, salah satu patung tertinggi di dunia.',
    highlights: ['Patung GWK Setinggi 121 meter', 'Lotus Pond (Panggung Teater Terbuka)', 'Pertunjukan Seni Budaya Rutin', 'Pameran Ogoh-Ogoh'],
    bestTime: 'Sore hari (Udara tidak terlalu panas)',
    weather: '28°C - 32°C, Cerah',
    duration: 'Butuh waktu sekitar 2 - 3 jam untuk menjelajahi area taman budaya.'
  }
];

export const TOUR_PACKAGES: TourPackage[] = [
  // 1. Open Trip
  {
    id: 'nusa-dua-tour',
    name: 'NUSA DUA TOUR',
    price: 1600000,
    category: 'harian',
    type: 'Tour Harian',
    duration: '12 Jam (Full Day)',
    details: [
      'Transportasi Privat Ber-AC',
      'Tiket Masuk Semua Objek Wisata',
      'Makan Siang di Restoran Lokal',
      'Driver Sekaligus Guide Berpengalaman',
      'Bensin, Tol, & Parkir Sudah Termasuk',
      'Kunjungan: Pantai Geger, Water Blow, Tanjung Benoa'
    ],
    image: '/src/assets/images/nusa_dua_1782818205825.jpg',
    rating: 4.8
  },
  {
    id: 'kintamani-tour',
    name: 'KINTAMANI TOUR',
    price: 1300000,
    category: 'harian',
    type: 'Tour Harian',
    duration: '12 Jam (Full Day)',
    details: [
      'Transportasi Privat Ber-AC',
      'Tiket Masuk Semua Objek Wisata',
      'Makan Siang Prasmanan Latar Gunung Batur',
      'Air Mineral Dingin Selama Perjalanan',
      'Kunjungan: Kintamani Penelokan, Tegallalang Rice Terrace, Pura Tirta Empul',
      'Driver Ramah & Siap Bantu Foto-foto'
    ],
    image: '/src/assets/images/kintamani_1782818366002.jpg',
    rating: 4.9
  },
  {
    id: 'nusa-penida-tour',
    name: 'NUSA PENIDA TOUR',
    price: 2200000,
    category: 'harian',
    type: 'Tour Harian',
    duration: '14 Jam (Full Day)',
    details: [
      'Tiket Fastboat PP (Sanur - Penida)',
      'Transportasi Privat Ber-AC di Nusa Penida',
      'Makan Siang di Restoran Lokal',
      'Tiket Masuk & Retribusi Pulau',
      'Kunjungan: Kelingking Beach, Broken Beach, Angel\'s Billabong, Crystal Bay',
      'Guide Lokal Lokal yang Ahli Mengambil Foto'
    ],
    image: '/src/assets/images/hero_bali_1782818190522.jpg',
    rating: 5.0
  },
  {
    id: 'bedugul-handara-tour',
    name: 'BEDUGUL & HANDARA GATE TOUR',
    price: 1450000,
    category: 'harian',
    type: 'Tour Harian',
    duration: '11 Jam',
    details: [
      'Transportasi AC Privat',
      'Tiket Masuk Pura Ulun Danu & Handara Gate',
      'Makan Siang Prasmanan Sejuk',
      'Driver Ramah as Guide & Foto-foto',
      'Air Mineral Dingin & Parkir Tol',
      'Kunjungan: Bedugul Danau Beratan, Handara Gate, Kebun Raya'
    ],
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    rating: 4.9
  },
  {
    id: 'uluwatu-sunset-kecak',
    name: 'ULUWATU SUNSET & KECAK TOUR',
    price: 1550000,
    category: 'harian',
    type: 'Tour Harian',
    duration: '8 Jam',
    details: [
      'Transportasi AC Privat',
      'Tiket Masuk Pura Uluwatu',
      'Tiket Nonton Tari Kecak & Api',
      'Makan Malam Seafood Romantis di Jimbaran',
      'Driver Professional & Bensin',
      'Kunjungan: Pura Uluwatu, Pantai Suluban, Dinner Jimbaran'
    ],
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/v1783259886/ff111fc5-420e-4677-8c71-19437f814b2a.png',
    rating: 4.9
  },
  {
    id: 'ubud-waterfall-swing',
    name: 'UBUD JUNGLE SWING & WATERFALL TOUR',
    price: 1650000,
    category: 'harian',
    type: 'Tour Harian',
    duration: '10 Jam',
    details: [
      'Tiket Swing di Tegalalang Rice Terrace',
      'Tiket Masuk Air Terjun Kanto Lampo',
      'Makan Siang Latar Ubud Jungle',
      'Transportasi AC Privat + Bensin + Driver',
      'Kunjungan ke Monkey Forest Ubud & Pasar Seni Ubud'
    ],
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/v1783259686/52e43830-db53-4994-bcdc-5f89d5ab2d81.png',
    rating: 4.8
  },
  {
    id: 'open-trip-bus-jogja',
    name: 'OPEN TRIP JOGJA EXOTIC (BUS PARIWISATA)',
    price: 850000,
    category: 'harian',
    type: 'Open Trip / Group',
    duration: '3 Hari 2 Malam',
    minPax: 1,
    details: [
      'Bus Pariwisata Executive AC (Double Glass Luxury Class)',
      'Menginap 2 Malam di Hotel Nyaman Dekat Malioboro',
      'Makan Sesuai Jadwal (Prasmanan Khas Jogja)',
      'Tiket Masuk Candi Borobudur, Prambanan, & Heha Sky View',
      'Tour Leader & Dokumentasi Foto Grup Profesional',
      'Asuransi Perjalanan Selama Wisata'
    ],
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
    rating: 4.9
  },
  {
    id: 'open-trip-bus-bali',
    name: 'OPEN TRIP BALI OVERLAND (BUS PARIWISATA)',
    price: 1250000,
    category: 'harian',
    type: 'Open Trip / Group',
    duration: '4 Hari 3 Malam',
    minPax: 1,
    details: [
      'Bus Pariwisata Executive AC (Double Glass Luxury Class)',
      'Hotel AC Nyaman Selama Perjalanan & di Bali',
      'Makan Prasmanan Sepanjang Perjalanan',
      'Tiket Penyeberangan Kapal Feri Ketapang - Gilimanuk PP',
      'Kunjungan: Tanah Lot, Bedugul, Kuta, & Tanjung Benoa',
      'Tour Leader Profesional, Driver Berpengalaman, & Asuransi'
    ],
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80',
    rating: 4.9
  },

  // 2. Private Trip
  {
    id: 'honeymoon-romantic',
    name: 'HONEYMOON ROMANTIC ESCAPE 3D2N',
    price: 5200000,
    category: 'exclusive',
    type: 'Paket Pasangan',
    duration: '3 Hari 2 Malam',
    minPax: 2,
    details: [
      'Hotel Bintang 5 / Villa Private Pool',
      'Candle Light Dinner Romantis',
      'Sesi Spa Massage Pasangan 2 Jam',
      'Transportasi AC Privat Penjemputan Bandara',
      'Tiket Destinasi Honeymoon Pilihan'
    ],
    image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
    rating: 5.0
  },
  {
    id: 'tour-3h-2m-penida',
    name: 'TOUR 3H 2M Nusa Penida',
    price: 4400000,
    category: 'exclusive',
    type: 'Paket Min. 2 Pax',
    duration: '3 Hari 2 Malam',
    minPax: 2,
    details: [
      'Menginap 2 Malam di Resort Nusa Penida (Include Breakfast)',
      'Tiket Fastboat PP dari Pelabuhan Sanur',
      'Transportasi AC Privat + Bensin + Driver',
      'Makan Siang & Makan Malam Sesuai Program',
      'Sewa Perlengkapan Snorkeling & Perahu Tradisional',
      'Kunjungan Lengkap Barat & Timur Nusa Penida'
    ],
    image: '/src/assets/images/swing_1782818270952.jpg',
    rating: 4.9
  },
  {
    id: 'tour-4h-3m-bali',
    name: 'TOUR 4H 3M Classic Bali',
    price: 4690000,
    category: 'exclusive',
    type: 'Paket Min. 2 Pax',
    duration: '4 Hari 3 Malam',
    minPax: 2,
    details: [
      'Hotel Bintang 4 Selama 3 Malam (Kuta/Seminyak)',
      'Penjemputan & Pengantaran Bandara Ngurah Rai',
      'Transportasi AC Privat Sepanjang Tour',
      'Tiket Tari Kecak Uluwatu & Makan Malam Seafood Jimbaran',
      'Rute: Bedugul, Kintamani, Ubud, Uluwatu, Tanah Lot',
      'Makan Siang & Malam di Tempat Terpilih'
    ],
    image: '/src/assets/images/handara_1782818227755.jpg',
    rating: 5.0
  },
  {
    id: 'tour-5h-4m-escape',
    name: 'TOUR 5H 4M Paradise Escape',
    price: 5650000,
    category: 'exclusive',
    type: 'Paket Min. 2 Pax',
    duration: '5 Hari 4 Malam',
    minPax: 2,
    details: [
      'Hotel Bintang 4/Resort Villa dengan Private Pool',
      'Sesi Spa Tradisional Bali 2 Jam untuk Pasangan',
      'Makan Malam Romantis (Romantic Candlelight Dinner)',
      'Petualangan Rafting Sungai Ayung / ATV Jungle Ride',
      'Kunjungan Lengkap: Nusa Penida (1 Day), Bedugul, Uluwatu, Ubud',
      'Dokumentasi Foto Selama Trip'
    ],
    image: '/src/assets/images/atv_1782818283610.jpg',
    rating: 4.9
  },

  // 3. Sewa Mobil Harian
  {
    id: 'alphard-transformer',
    name: 'Toyota Alphard Transformer',
    price: 2750000,
    category: 'mobil',
    type: 'Sewa Mobil + Driver',
    duration: '12 Jam',
    details: [
      'Termasuk Driver Profesional & Ramah',
      'Termasuk Bahan Bakar (Bensin)',
      'Kapasitas Nyaman hingga 6 Penumpang',
      'Kondisi AC Dingin & Kabin Sangat Bersih',
      'Sangat Mewah untuk Tamu VIP atau Wedding',
      'Air Mineral Dingin Gratis di Dalam Mobil'
    ],
    image: '/src/assets/images/toyota_alphard_1782818305432.jpg',
    rating: 4.9
  },
  {
    id: 'alphard-gen4',
    name: 'Toyota Alphard Gen 4 (2026)',
    price: 4500000,
    category: 'mobil',
    type: 'Sewa Mobil + Driver',
    duration: '12 Jam',
    details: [
      'Armada Generasi Terbaru Tahun 2026',
      'Driver Premium Berpakaian Rapi & Profesional',
      'Kenyamanan Suspensi Maksimal & Captain Seat Premium',
      'Sistem Hiburan Modern & Sound System Teater',
      'Termasuk Bensin, Tol, & Biaya Parkir',
      'Sempurna untuk Kebutuhan Bisnis atau Bulan Madu Mewah'
    ],
    image: '/src/assets/images/wedding_car_1782818377689.jpg',
    rating: 5.0
  },
  {
    id: 'honda-brio',
    name: 'Honda Brio',
    price: 750000,
    category: 'mobil',
    type: 'Sewa Mobil + Driver',
    duration: '12 Jam',
    details: [
      'Termasuk Driver Ramah sekaligus Guide Lokal',
      'Termasuk Bahan Bakar (Bensin)',
      'Kapasitas Ideal untuk 3-4 Orang',
      'Mobil Kecil Lincah, Sangat Pas untuk Jalan Sempit Bali',
      'Sangat Hemat dan Nyaman untuk Pasangan',
      'Penjemputan Fleksibel Area Hotel Anda'
    ],
    image: '/src/assets/images/honda_brio_1782818317010.jpg',
    rating: 4.8
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Ahmad Fauzi',
    location: 'Jakarta',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    text: 'Sangat merekomendasikan Jingga Tour! Kami mengambil Paket Nusa Penida dan guidenya luar biasa hebat dalam mengambil foto-foto aesthetic. Kendaraan bersih dan on-time.',
    date: '25 Juni 2026'
  },
  {
    id: 'rev-2',
    name: 'Siti Rahmawati',
    location: 'Surabaya',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    text: 'Sewa Toyota Alphard Gen 4 untuk acara keluarga di Bali. Drivernya berpakaian sangat rapi, sopan, dan jalanannya halus sekali. Kami merasa sangat VIP. Harga sangat transparan sesuai penawaran.',
    date: '12 Juni 2026'
  },
  {
    id: 'rev-3',
    name: 'Made Wijaya',
    location: 'Denpasar (Local)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    text: 'Meskipun saya orang Bali asli, saya menyewa Brio dari Jingga Tour untuk sepupu saya yang datang dari luar pulau. Layanannya top, mobil prima, dan drivernya ramah betul.',
    date: '02 Mei 2026'
  }
];

export const FAQS = [
  {
    q: 'Apakah harga sudah termasuk tiket masuk wisata?',
    a: 'Ya, untuk semua Paket Open Trip dan Private Trip, harga yang tercantum sudah ALL-IN termasuk tiket masuk objek wisata, tol, bensin, biaya driver, dan makan sesuai program. Tidak ada biaya tersembunyi!'
  },
  {
    q: 'Bagaimana cara melakukan pembayaran?',
    a: 'Pembayaran dapat dilakukan melalui transfer bank ke rekening resmi kami atau cash pada hari pertama perjalanan. Untuk paket hotel/exclusive, diperlukan DP (Down Payment) sebesar 30% terlebih dahulu.'
  },
  {
    q: 'Apakah itinerary bersifat fleksibel?',
    a: 'Sangat fleksibel! Kami percaya perjalanan terbaik adalah perjalanan yang santai dan nyaman. Anda bisa mendiskusikan rute perjalanan dengan driver kami di lapangan untuk menyesuaikan destinasi yang ingin dilewati.'
  },
  {
    q: 'Bagaimana jika cuaca buruk saat ke Nusa Penida?',
    a: 'Keamanan adalah prioritas utama kami. Jika Fastboat dibatalkan oleh Syahbandar karena cuaca ekstrim, kami akan mengalihkan tour ke destinasi Bali daratan yang setara atau melakukan refund penuh biaya tiket fastboat.'
  }
];
