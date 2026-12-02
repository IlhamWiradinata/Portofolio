// Data cadangan (fallback). Dipakai kalau database MySQL belum diatur atau sedang tidak bisa dihubungi.
// Sumber utama data proyek ada di tabel `projects` di MySQL (lihat db/schema.sql).
import type { Project } from "./projects";

export const projects: Project[] = [
  {
    "slug": "sistem-informasi-akademik",
    "name": "Sistem Informasi Akademik Klasifikasi Prestasi Siswa",
    "year": "2026",
    "kind": "Tugas akhir",
    "summary": "Aplikasi web yang mengklasifikasikan prestasi siswa memakai algoritma Decision Tree berbasis aturan, dengan studi kasus di SMK Negeri 1 Cipeundeuy.",
    "description": [
      "Sistem informasi akademik berbasis web untuk mengelola data siswa dan mengklasifikasikan prestasinya dengan algoritma Decision Tree berbasis aturan (rule-based).",
      "Aplikasi ini dikembangkan sebagai studi kasus di SMK Negeri 1 Cipeundeuy, dibangun dengan Laravel dan MySQL."
    ],
    "features": [
      "Klasifikasi prestasi siswa dengan aturan Decision Tree.",
      "Hasil klasifikasi dapat ditelusuri dari aturan yang dipakai."
    ],
    "stack": [
      "Laravel",
      "MySQL",
      "Decision Tree"
    ],
    "screenshots": [
      {
        "src": "/proyek/sistem-informasi-akademik/1.png",
        "caption": "Contoh tampilan dashboard"
      },
      {
        "src": "/proyek/sistem-informasi-akademik/2.png",
        "caption": "Contoh tampilan hasil klasifikasi"
      }
    ]
  },
  {
    "slug": "website-portofolio",
    "name": "Website Portofolio",
    "year": "2026",
    "kind": "Proyek pribadi",
    "summary": "Website yang saya buat untuk menyimpan beberapa portofolio proyek yang telah saya kerjakan.",
    "description": [
      "Website portofolio pribadi untuk menampilkan proyek-proyek yang pernah saya buat, lengkap dengan halaman detail untuk setiap proyek.",
      "Dibangun dengan Next.js dan TypeScript."
    ],
    "features": [
      "Daftar proyek di beranda dengan halaman detail per proyek.",
      "Tautan ke profil LinkedIn dan Instagram."
    ],
    "stack": [
      "Next.js",
      "TypeScript"
    ],
    "screenshots": [
      {
        "src": "/proyek/website-portofolio/1.png",
        "caption": "Contoh tampilan beranda"
      },
      {
        "src": "/proyek/website-portofolio/2.png",
        "caption": "Contoh tampilan daftar proyek"
      }
    ]
  },
  {
    "slug": "qamarun-flutter-app",
    "name": "Qamarun: Aplikasi Al-Qur'an",
    "year": "2024",
    "kind": "Tugas kuliah",
    "summary": "Aplikasi Flutter Al-Qur'an yang terintegrasi dengan API dan memakai Bloc.",
    "description": [
      "Aplikasi mobile Al-Qur'an yang dibuat dengan Flutter dan terhubung ke API untuk mengambil datanya.",
      "Proyek ini merupakan tugas 2 dari mata kuliah Pemrograman Mobile 2, dengan state management memakai Bloc."
    ],
    "features": [
      "Data Al-Qur'an diambil dari API.",
      "State management dengan Bloc."
    ],
    "stack": [
      "Flutter",
      "Dart",
      "Bloc",
      "REST API"
    ],
    "screenshots": [
      {
        "src": "/proyek/qamarun-flutter-app/1.png",
        "caption": "Contoh tampilan daftar surah"
      },
      {
        "src": "/proyek/qamarun-flutter-app/2.png",
        "caption": "Contoh tampilan bacaan"
      }
    ]
  },
  {
    "slug": "scribbles-flutter-app",
    "name": "Scribbles",
    "year": "2025",
    "kind": "Tugas kuliah (UAS)",
    "summary": "Aplikasi Scribbles yang dibuat untuk memenuhi UAS mata kuliah Pemrograman Mobile 2.",
    "description": [
      "Aplikasi mobile yang dibangun dengan Flutter sebagai tugas Ujian Akhir Semester mata kuliah Pemrograman Mobile 2."
    ],
    "features": [
      "Aplikasi mobile lintas platform dengan Flutter."
    ],
    "stack": [
      "Flutter",
      "Dart"
    ],
    "screenshots": [
      {
        "src": "/proyek/scribbles-flutter-app/1.png",
        "caption": "Contoh tampilan beranda"
      },
      {
        "src": "/proyek/scribbles-flutter-app/2.png",
        "caption": "Contoh tampilan detail"
      }
    ]
  },
  {
    "slug": "matchain-app",
    "name": "Matchain App",
    "year": "2025",
    "kind": "Aplikasi mobile",
    "summary": "Aplikasi mobile yang dibangun dengan Flutter.",
    "description": [
      "Aplikasi mobile yang dibangun dengan Flutter dan Dart."
    ],
    "features": [
      "Aplikasi mobile lintas platform dengan Flutter."
    ],
    "stack": [
      "Flutter",
      "Dart"
    ],
    "screenshots": [
      {
        "src": "/proyek/matchain-app/1.png",
        "caption": "Contoh tampilan beranda"
      },
      {
        "src": "/proyek/matchain-app/2.png",
        "caption": "Contoh tampilan detail"
      }
    ]
  },
  {
    "slug": "crud-informasi-sekolah",
    "name": "CRUD Informasi Sekolah",
    "year": "2025",
    "kind": "Aplikasi web",
    "summary": "Aplikasi web berbasis PHP untuk mengelola informasi sekolah.",
    "description": [
      "Aplikasi web sederhana dengan PHP untuk mengelola data informasi sekolah lewat operasi tambah, lihat, ubah, dan hapus (CRUD)."
    ],
    "features": [
      "Tambah, lihat, ubah, dan hapus data informasi sekolah."
    ],
    "stack": [
      "PHP",
      "MySQL"
    ],
    "screenshots": [
      {
        "src": "/proyek/crud-informasi-sekolah/1.png",
        "caption": "Contoh tampilan data sekolah"
      },
      {
        "src": "/proyek/crud-informasi-sekolah/2.png",
        "caption": "Contoh tampilan formulir"
      }
    ]
  },
  {
    "slug": "inventaris-barang",
    "name": "Inventaris Barang",
    "year": "2025",
    "kind": "Tugas kuliah",
    "summary": "Program Java dengan antarmuka GUI untuk mengelola inventaris barang di sekolah.",
    "description": [
      "Tugas mata kuliah Pemrograman Berorientasi Objek (PBO): program Java berbasis GUI untuk mencatat inventaris barang di sekolah."
    ],
    "features": [
      "Antarmuka grafis (GUI) untuk mengelola data inventaris barang."
    ],
    "stack": [
      "Java",
      "GUI"
    ],
    "screenshots": [
      {
        "src": "/proyek/inventaris-barang/1.png",
        "caption": "Contoh tampilan utama"
      },
      {
        "src": "/proyek/inventaris-barang/2.png",
        "caption": "Contoh tampilan formulir"
      }
    ]
  },
  {
    "slug": "pembayaran-listrik",
    "name": "Pembayaran Listrik",
    "year": "2025",
    "kind": "Tugas kuliah",
    "summary": "Program Java sederhana untuk pembayaran listrik.",
    "description": [
      "Tugas pemrograman Java sederhana yang mensimulasikan pembayaran listrik."
    ],
    "features": [
      "Simulasi pembayaran listrik dengan program Java."
    ],
    "stack": [
      "Java"
    ],
    "screenshots": [
      {
        "src": "/proyek/pembayaran-listrik/1.png",
        "caption": "Contoh tampilan program"
      },
      {
        "src": "/proyek/pembayaran-listrik/2.png",
        "caption": "Contoh tampilan hasil"
      }
    ]
  },
  {
    "slug": "luas-bangun-datar",
    "name": "Luas Bangun Datar",
    "year": "2025",
    "kind": "Tugas kuliah",
    "summary": "Tugas proyek kuliah Pemrograman Java untuk menghitung luas bangun datar.",
    "description": [
      "Tugas proyek kuliah Pemrograman Java untuk menghitung luas berbagai bangun datar."
    ],
    "features": [
      "Perhitungan luas bangun datar dengan program Java."
    ],
    "stack": [
      "Java"
    ],
    "screenshots": [
      {
        "src": "/proyek/luas-bangun-datar/1.png",
        "caption": "Contoh tampilan program"
      },
      {
        "src": "/proyek/luas-bangun-datar/2.png",
        "caption": "Contoh tampilan hasil"
      }
    ]
  },
  {
    "slug": "tugas-pbo",
    "name": "Kumpulan Tugas PBO",
    "year": "2025",
    "kind": "Tugas kuliah",
    "summary": "Kumpulan tugas mata kuliah Pemrograman Berorientasi Objek (PBO) dengan Java.",
    "description": [
      "Kumpulan tugas mata kuliah Pemrograman Berorientasi Objek (PBO) yang dikerjakan dengan Java."
    ],
    "features": [
      "Latihan konsep pemrograman berorientasi objek dengan Java."
    ],
    "stack": [
      "Java",
      "OOP"
    ],
    "screenshots": [
      {
        "src": "/proyek/tugas-pbo/1.png",
        "caption": "Contoh tampilan tugas"
      },
      {
        "src": "/proyek/tugas-pbo/2.png",
        "caption": "Contoh tampilan keluaran"
      }
    ]
  }
];
