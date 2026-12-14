# Design System Specification: Neo-Brutalist Retro-Cyber Portfolio

Dokumen ini berfungsi sebagai panduan *design system* bagi AI *agent* untuk mengimplementasikan antarmuka portofolio bergaya **Neo-Brutalism**, **Retro OS Window**, dan **Cyber Web3** berdasarkan referensi visual **XCHANGE**.

## 1. Filosofi & Identitas Visual

* **Tema Utama:** *Neo-Brutalism & Retro OS Interface* dengan nuansa *Cyber-Tech / Web3*.
* **Nuansa (Mood):** Berani (*bold*), enerjik, eksperimental, *playful*, dan berorientasi teknologi masa depan dengan sentuhan nostalgia sistem operasi komputer klasik (Windows 95 / Macintosh klasik) dan seni *pixel*.
* **Karakteristik:** Menggunakan warna kontras ekstrem (ungu elektrik, kuning neon, hitam pekat, putih bersih), garis tepi (*border*) hitam tebal (`2px`–`3px`), bayangan keras tanpa blur (*hard drop-shadow*), tipografi bergaya *pixel/arcade*, serta komponen berbentuk jendela aplikasi (*OS window frames*).

## 2. Sistem Warna (Color Palette)

Desain ini menggunakan sistem warna berenergi tinggi dengan kontras tajam untuk menarik perhatian seketika.

| Token Nama | Kode Hex | Penggunaan Utama |
| :--- | :--- | :--- |
| `--bg-canvas` | `#4F35F3` | Latar belakang kanvas utama halaman (*Electric Violet / Indigo*). |
| `--bg-dark` | `#0A0A0A` | Latar belakang *Header*, *Footer*, dan *card* mode gelap (*Pitch Black*). |
| `--bg-surface` | `#FFFFFF` | Latar belakang utama *window card*, kontainer konten, dan tombol sekunder. |
| `--accent-neon` | `#D4FF00` | Warna aksen utama untuk tombol CTA, *marquee ticker*, *highlight*, dan *card* promosi (*Acid Lime / Neon Chartreuse*). |
| `--accent-purple` | `#5B3DF5` | Warna aksen sekunder untuk badge persentase, *progress bar*, dan tombol di dalam kartu putih. |
| `--text-primary` | `#0A0A0A` | Teks utama di atas permukaan putih atau kuning neon. |
| `--text-inverse` | `#FFFFFF` | Teks utama di atas latar belakang ungu atau hitam pekat. |
| `--text-muted` | `#A1A1AA` | Teks deskripsi sekunder pada latar belakang gelap (*Footer* & *Dark Card*). |
| `--border-ink` | `#0A0A0A` | Warna wajib untuk semua garis tepi (*border*), *divider*, dan *hard shadow*. |
| `--status-positive` | `#16A34A` | Indikator metrik positif atau pertumbuhan (*Emerald Green*). |

## 3. Tipografi (Typography)

Kombinasi tipografi memadukan karakter *display* geometris/pixelated yang tegas dengan font *monospace* yang teknis dan mudah dibaca.

### A. Keluarga Font (Font Families)
* **Display & Hero Heading (`--font-display`):** `Silkscreen`, `Press Start 2P`, `Syne`, atau `Chakra Petch` (Bold/Heavy, *pixel-inspired* atau *modular geometric sans*).
* **UI, Body & Monospace (`--font-mono`):** `Space Mono`, `JetBrains Mono`, atau `IBM Plex Mono` (digunakan untuk paragraf, label window, metrik, tombol, dan navigasi).

### B. Skala & Aturan Tipografi
1. **Hero Display Title (Judul Utama):**
   * Font: `--font-display`, Weight: `700`–`800`, Transform: `UPPERCASE`.
   * Ukuran: `48px` – `72px` (`clamp(2.5rem, 5vw, 4.5rem)`).
   * *Line-height*: `1.05` (sangat rapat dan padat).
2. **Window Header / Card Title:**
   * Font: `--font-mono`, Weight: `700`, Transform: `UPPERCASE`.
   * Ukuran: `12px` – `14px`.
   * *Letter-spacing*: `0.05em`.
3. **Section / Banner Heading (di dalam Card):**
   * Font: `--font-display`, Weight: `700`, Transform: `UPPERCASE`.
   * Ukuran: `24px` – `32px`.
   * *Line-height*: `1.15`.
4. **Body Text & Deskripsi:**
   * Font: `--font-mono`, Weight: `400`.
   * Ukuran: `13px` – `15px`.
   * *Line-height*: `1.6`.
5. **Metrics & Big Numbers (Statistik Portofolio):**
   * Font: `--font-mono`, Weight: `700`.
   * Ukuran: `24px` – `36px`.

## 4. Tata Letak, Grid & Aturan Neo-Brutalist (Layout & Geometry)

* **Container Maksimal:** `1200px` terpusat dengan *padding* horizontal `24px`.
* **Aturan Border & Shadow (Wajib):**
  * **Border:** Semua kontainer, tombol, dan *input* memiliki garis tepi solid `2px solid #0A0A0A` (atau `2px solid #FFFFFF` jika berada di atas latar hitam).
  * **Hard Shadow:** Efek kedalaman tanpa blur: `box-shadow: 5px 5px 0px #0A0A0A;` (untuk tombol kecil gunakan `3px 3px 0px #0A0A0A`).
  * **Border Radius:** `0px` (sudut tajam 90 derajat) pada hampir seluruh komponen, kecuali ikon kontrol jendela atau *pagination dots*.
* **Sistem Grid (Bento / Modular OS Grid):**
  * Menggunakan komposisi *grid* asimetris yang terdiri dari beberapa kotak jendela (*OS windows*) dengan jarak (`gap`) `24px` hingga `32px`.

## 5. Spesifikasi Komponen & Seksi Portofolio

### 1. Top Header & Marquee Ticker
* **Navbar (Hitam `#0A0A0A`):**
  * **Kiri:** Logo ikon *pixel/geometric* ungu (`#4F35F3`) + Nama Brand/Portofolio (`UPPERCASE`) dan sub-teks kecil di bawahnya.
  * **Tengah:** Tab navigasi berbentuk kotak berderet dengan *border* putih tipis (`1px solid #333`). Tab aktif memiliki latar putih penuh (`#FFFFFF`) dengan teks hitam (`#0A0A0A`).
  * **Kanan:** Tombol CTA utama berwarna kuning neon (`#D4FF00`) dengan teks hitam tebal (misal: `HIRE ME` / `CONTACT`), diikuti ikon grid 9 titik (`⋮⋮⋮`).
* **Marquee Ticker Bar:**
  * Pita horizontal penuh di bawah *navbar* dengan latar kuning neon (`#D4FF00`), *border* atas dan bawah hitam `2px`, berisi teks berjalan `UPPERCASE` dipisahkan simbol titik (`•`) mengenai keahlian utama (misal: `• UI/UX DESIGN • FRONTEND DEV • WEB3 • CREATIVE CODING`).

### 2. Hero Section & Biografi Utama (Split 2 Kolom)
* **Latar Belakang:** Ungu elektrik (`#4F35F3`) dengan elemen dekoratif ikon *pixel crosshair* atau bintang kecil berwarna putih.
* **Kolom Kiri (Headline & Biografi Singkat):**
  * Judul besar 3–4 baris dalam font *pixel/display* putih (`BUILT FOR IMPACT. MADE FOR THE FUTURE.`).
  * Paragraf biografi singkat 2 baris di bawah judul dengan teks putih bersih.
  * **Dua Tombol Aksi:**
    1. Tombol Primer: Latar kuning neon (`#D4FF00`), *border* hitam `2px`, *hard shadow* `4px 4px 0px #0A0A0A`, teks + ikon panah kanan (`→`).
    2. Tombol Sekunder: Latar putih (`#FFFFFF`), gaya *border* dan *shadow* yang sama.
* **Kolom Kanan (Window Statistik / Overview & Tech Stack):**
  * **OS Window "OVERVIEW / METRICS":** Bingkai putih dengan *title bar* di atas (ikon kontrol `○ ▢ ☒` di kiri, judul di tengah, ikon *expand* `↗` di kanan). Berisi angka pencapaian besar (misal: Total Proyek, Klien, Pengalaman) dilengkapi grafik garis bergaya *cyber* dan 3 kolom sub-metrik di bagian bawah.
  * **Tech Stack Strip (Di bawah Window):** Kotak memanjang horizontal terbagi menjadi beberapa sel dengan *border* hitam; sel pertama berisi label (`TECH STACK` / `SUPPORTED TOOLS`), sel berikutnya berisi ikon teknologi monokrom (`React`, `Figma`, `Solidity`, `Next.js`, dll.) + tombol panah kanan.

### 3. Section Karya Utama (Bento Grid 3 Kolom)
* **Kolom Kiri (Window "FEATURED PROJECTS"):**
  * Jendela putih dengan *title bar* klasik.
  * Di dalamnya terdapat 3 kartu proyek berjajar horizontal. Setiap kartu memiliki *thumbnail* visual bergaya *pixel-art* atau kontras tinggi dengan latar warna cerah, judul proyek, metrik/peran, dan persentase dampak berwarna hijau (`+12.4%`).
  * Tombol lebar di bagian bawah: `VIEW ALL PROJECTS →`.
* **Kolom Tengah (Interactive Dropzone / Slot Kolaborasi):**
  * Kotak hitam pekat (`#0A0A0A`) dengan garis tepi putus-putus putih (`2px dashed #FFFFFF`), ikon tanda tambah (`+`) di tengah, teks `YOUR NEXT PROJECT HERE`, dan efek lipatan kertas (*folded corner*) berwarna kuning neon di sudut kanan bawah.
* **Kolom Kanan (Dark Window "WHY WORK WITH ME?"):**
  * Jendela berlatar hitam (`#0A0A0A`) dengan *border* dan teks putih.
  * Berisi daftar vertikal 4 poin keunggulan/keahlian, masing-masing dilengkapi ikon *outline* kuning neon (`#D4FF00`), judul `UPPERCASE`, dan deskripsi 1 baris.

### 4. Section Pengalaman, CTA & Highlight (Grid 3 Kolom Bawah)
* **Kolom Kiri (Window "EXPERIENCE / TIMELINE"):**
  * Daftar riwayat kerja atau pencapaian bernomor (`01`, `02`, `03`, `04`) dengan avatar *pixel*, nama perusahaan/klien, durasi/tahun, dan *progress bar* horizontal berwarna ungu (`#5B3DF5`).
* **Kolom Tengah (Card CTA "LET'S BUILD TOGETHER"):**
  * Kotak putih dengan aksen sudut siku (*corner brackets*), ilustrasi bola dunia *wireframe* (*globe*), ikon kursor *pixel* menumpuk di sudut kiri bawah, dan tombol penuh berwarna ungu (`#5B3DF5`) bertuliskan `GET IN TOUCH →`.
* **Kolom Kanan (Neon Window "LATEST UPDATE / MILESTONE"):**
  * Jendela berlatar kuning neon (`#D4FF00`) penuh, dilengkapi kontrol jendela minimalis (`— ▢ ×`) di kanan atas, ilustrasi ikon roket bergaya *pixel*, tombol ber-*border* hitam (`READ CASE STUDY →`), dan indikator *carousel dots* (`○ ○ ○`) di bagian bawah.

### 5. Footer (Hitam Pekat `#0A0A0A`)
* **Layout 4 Kolom:**
  * **Kolom 1:** Logo brand, deskripsi singkat, deretan 4 ikon media sosial putih (Twitter/X, Discord, Telegram, Medium/GitHub), dan teks *copyright* di bagian paling bawah.
  * **Kolom 2 & 3:** Tautan navigasi vertikal berkategori (`PORTFOLIO`, `RESOURCES`, `ABOUT`).
  * **Kolom 4 ("STAY UPDATED"):** *Input field* berlatar hitam dengan *border* putih tipis yang menyatu langsung dengan tombol kotak ungu (`#5B3DF5`) berikon panah putih (`→`).

## 6. Panduan Interaksi & Mikro-Animasi (Untuk AI Agent)

1. **Efek Tekan Tombol Brutalist (Tactile Press):**
   * Saat tombol di-*hover* atau diklik (`:active`), geser posisi tombol ke arah bayangannya (`transform: translate(3px, 3px)`) dan kurangi ukuran `box-shadow` menjadi `0px 0px 0px #0A0A0A` untuk memberikan sensasi menekan tombol fisik.
2. **Marquee Berjalan Tanpa Henti:**
   * Pita kuning neon di bawah *navbar* harus menganimasikan teks secara horizontal terus-menerus (`animation: marquee 20s linear infinite`).
3. **Kontrol Jendela Dekoratif:**
   * Setiap *card* bergaya OS window wajib memiliki *header bar* dengan garis pemisah bawah `2px solid #0A0A0A` serta ikon kontrol klasik (`○ ▢ ☒` dan `↗`).
4. **Kursor & Ikon Pixel:**
   * Gunakan ikon berbasis *stroke* tajam atau *pixel-art* SVG (seperti roket, petir, gembok, kursor panah retro) untuk menjaga konsistensi estetika *retro-computing*.