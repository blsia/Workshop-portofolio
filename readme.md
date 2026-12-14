# Product Requirements Document (PRD): Personal Portfolio & Mini CMS

> **Petunjuk Singkat Peserta:** 
> Isi bagian yang berada di dalam tanda kurung siku `[seperti ini]` pada **Bab 0 (Ideate)** sesuai dengan identitas, hobi, dan konsep portofolio pribadimu. **Bab 1, 2, dan 3** tidak perlu diubah. Setelah Bab 0 selesai diisi, salin seluruh isi dokumen ini dan tempelkan ke AI pada tahap **Foundation**.


---

## Bab 0: Kompas Persona & Identitas Karya (Target 3 Tahun SMK)

*Petunjuk Pengisian: Jangan cuma tulis "Saya siswa RPL". Gunakan rumus [Peran] + [Nuansa] untuk merumuskan identitas unikmu sendiri.*

- **1. Nama Pemilik:** Muhammad Al Fatih

- **2. Peran / Persona Utama:** "Quasitor Nexus - Calon Android Developer Dan Ingin juga berkecimpung di dunia Data Engineer"

- **3. Hook Utama (1 Kalimat):** "Saya adalah [Quasitor Nexus], siswa RPL yang suka [Melihat Berita perkembangan teknologi dan geopolitik] dan sedang melatih diri membangun Aplikasi Android yang rapi dan bermanfaat serta dapat terus berkembang seiring zaman."

- **4. 3 Pilar Minat / Keahlian Utama (Agar isi halaman terstruktur dalam 3 kolom):**
  1. **Pilar 1 — The Seeker of Technology ** Saya ingin tau apakah bisa mengikuti perkembangan teknologi yang cepat lewat android development contoh: Technology Kotlin MultiPlatform(Mirip dart flutter) Dan Compose Multiplatform(Mirip React Native tapi lebih lancar)
  2. **Pilar 2 — Vision of world ** Melihat dan mendengarkan berita tentang ekonomi,geopolitik dll.Untuk melihat apakah perkerjaan atau aspek hidup apa yang harus diubah
  3. **Pilar 3 — Comitment to me ** Saya akan keluar dari SMK dengan skill fullstack android developer dengan produk portofolio Backend dan Frontend dengan teknologi paling baru untuk melamar dan mengubah/membuat android app jadi lebih baik Tujuan Akhir: Membuat sass

- **5. Prinsip Kerja / Motto Penutup (1-2 Kalimat):** "Rancang dengan teliti, bangun untuk bertahan. Saya lebih suka menghabiskan waktu di blueprint daripada memperbaiki fondasi yang retak di kemudian hari."

- **6. 📌 Tema Portofolio: The Quasitor's Newsroom

Konsep Visual:
Tema ini menggabungkan dunia Reportase Geopolitik dengan Android Development. Latar belakang (background) halaman akan menampilkan ticker berita internasional—seperti headline peristiwa 9/11, tensi penyerangan Amerika ke Iran, atau grafik lonjakan harga minyak.

Di bagian depan (foreground), terdapat ilustrasi peralatan jurnalis (Kamera broadcast, Microphone, dan Headphone) yang ditempeli stiker logo teknologi: Google, Kotlin, dan Jetpack Compose.

Filosofi & Keterkaitan:

    Alat Reportase: Melambangkan saya sebagai Quasitor (Penyelidik). Sama seperti jurnalis yang mencari fakta di lapangan, saya menyelidiki masalah pengguna dan merancang solusinya dengan hati-hati.

    Headline Berita Dunia: Mencerminkan hobi saya dalam membaca geopolitik. Saya dilatih untuk melihat gambaran besar, pola konflik, dan efek jangka panjang (ripple effect)—sebuah mindset yang saya terapkan saat merancang arsitektur aplikasi Android.

    Sticker Tech Stack (Google, Kotlin, Jetpack Compose): Menegaskan identitas saya sebagai calon Android Developer. Peralatan reportase modern butuh software canggih, dan saya membangun solusi masa depan menggunakan tools Android yang paling up-to-date.

Tampilan di Web/Portofolio:

    "Sebuah ruang redaksi digital di mana berita dunia menjadi kanvas, dan baris kode Android menjadi lensa untuk melihat masa depan."

- **7. Tautan Sosial Media:** Github: https://github.com/blsia  Instagram: @mhmmd.aalfatih

---


## Bab 1: Tech Stack & Arsitektur File (WAJIB DIPATUHI AI)
- **STRICT FRONTEND-ONLY STACK:** Aplikasi ini 100% hanya menggunakan **HTML5, CSS3, dan Vanilla JavaScript (ES6+)** murni yang berjalan langsung di browser.
- **LARANGAN KERAS (STRICT EXCLUSION):** **DILARANG** menggunakan Python (Flask, Django, FastAPI), PHP, Node.js, Express, React, Vue, Next.js, Tailwind CSS, atau server backend tambahan dalam bentuk apa pun. Jangan menyertakan instruksi instalasi `pip`, `npm`, atau terminal server.
- **Struktur File (Tepat 4 File dalam 1 Folder):**
  1. `index.html` — Halaman Utama Portofolio Publik (Hanya untuk dibaca pengunjung).
  2. `admin.html` — Halaman Khusus Login & Dashboard Mini CMS (Terpisah total dari halaman publik).
  3. `style.css` — Satu file stylesheet eksternal untuk mengatur tampilan kedua halaman.
  4. `app.js` — Satu file script eksternal untuk mengatur logika halaman publik, autentikasi admin, dan koneksi database.
- **Database & Autentikasi:** Menggunakan **Supabase** langsung dari sisi client melalui CDN (`https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2`).
- **Hosting:** Vercel (Static Site Deployment via GitHub).

---

## Bab 2: Fitur Wajib (Minimum Viable Product)

### 2.1 Halaman Publik (`index.html`) — Dilarang Memuat Fitur CMS
- **Aturan Pemisahan:** `index.html` **TIDAK BOLEH** memiliki form tambah data, form login, tombol edit, maupun tombol hapus. Halaman ini murni tampilan portofolio publik.
- **Struktur Bagian Berurutan (Agar ritme baca nyaman dan tidak menumpuk):**
  1. **Hero Section:** Menampilkan **Nama Pemilik**, **Peran / Persona Utama**, 1 kalimat **Hook Utama**, dan tombol **Tautan Sosial Media** dari Bab 0.
  2. **Section 3 Pilar (Grid 3 Kolom Statis):** Menampilkan **3 Pilar Minat / Keahlian Utama** dari Bab 0 secara sejajar agar pengunjung memahami sisi multidisiplin pemilik web tanpa paragraf panjang.
  3. **Galeri / Daftar Konten Dinamis (Read):**
     - Menampilkan daftar karya/artikel yang sesuai dengan **Tema Portofolio** dari database dalam bentuk *grid cards* (gambar sampul, judul, kategori, ringkasan singkat).
     - **Fallback Gambar Otomatis:** Jika kolom `image_url` kosong atau gagal dimuat (`onerror`), otomatis tampilkan gambar placeholder dari `https://placehold.co/600x400`.
     - **Modal Detail Konten:** Ketika salah satu *card* diklik, muncul *popup/modal* berisi judul lengkap, gambar, kategori, dan isi lengkap karya/artikel tersebut, disertai tombol tutup modal.
  4. **Section Penutup / Manifesto:** Menampilkan 1 blok kutipan **Prinsip Kerja / Motto Penutup** dari Bab 0 sebelum masuk ke bagian footer.
  5. **Footer:** Menampilkan hak cipta sederhana dan satu tautan kecil bertuliskan *"Admin Login"* yang mengarah ke file `admin.html`.

### 2.2 Halaman CMS Terpisah (`admin.html`) — Wajib Login
- **Proteksi Halaman (Auth Guard):** Saat `admin.html` dibuka, `app.js` wajib mengecek status sesi login terlebih dahulu:
  - **Jika BELUM login:** Sembunyikan seluruh dashboard CMS dan **hanya tampilkan Form Login** (input Email dan Password). Tidak perlu fitur Register/Sign Up karena akun admin dibuat langsung dari dashboard Supabase.
  - **Jika SUDAH login:** Sembunyikan Form Login dan tampilkan **Dashboard Mini CMS**, link kembali ke `index.html`, serta tombol **Logout**.
- **Form Tambah Konten (Create):** Form di dalam dashboard admin untuk menambahkan konten baru (Judul, Kategori, URL Gambar [opsional], Ringkasan Singkat, dan Isi Lengkap).
- **Daftar Kelola & Hapus Konten (Read & Delete):** Menampilkan daftar seluruh konten yang ada dalam bentuk tabel atau *list* sederhana khusus admin, dilengkapi tombol **Hapus** pada setiap item.

---

## Bab 3: Aturan Teknis & Output untuk AI (Tahap Foundation)

### 3.1 Standar Penamaan ID HTML & Keamanan DOM
- Berikan atribut `id` yang eksplisit dan konsisten pada setiap kontainer utama, section, form, input, modal, dan tombol di `index.html` maupun `admin.html` (contoh: `id="portfolio-grid"`, `id="detail-modal"`, `id="login-section"`, `id="login-form"`, `id="cms-dashboard"`, `id="add-content-form"`, `id="admin-content-list"`).
- **Dilarang mengubah nama-nama `id` tersebut** pada tahap *redesign*/styling berikutnya agar logika JavaScript tidak terputus.
- Karena `index.html` dan `admin.html` berbagi satu file `app.js`, wajib gunakan pengecekan elemen (`if (document.getElementById('...'))`) sebelum memasang *event listener* agar tidak terjadi error `Cannot read properties of null` saat berpindah halaman.

### 3.2 Spesifikasi Output yang Diminta dari AI
1. **Source Code Lengkap:** Berikan kode siap jalan untuk 4 file: `index.html`, `admin.html`, `style.css`, dan `app.js`.
2. **Styling Minimalis:** Pada tahap Foundation ini, buat tampilan CSS minimalis dan polos dulu (fokus pada tata letak grid/flex yang rapi dan fungsi berjalan lancar sebelum tahap styling visual).
3. **Data Dummy & Struktur Async:** Gunakan data dummy (*array of objects*) di bagian paling atas file `app.js` (serta simulasi login dummy sederhana untuk tes awal) agar aplikasi langsung bisa dicoba di browser tanpa error. Siapkan struktur fungsi `async` terpisah dengan komentar penanda `// TODO: INTEGRASI SUPABASE` (beserta placeholder variabel `SUPABASE_URL` dan `SUPABASE_ANON_KEY`) agar siap dihubungkan ke database.
4. **Skrip Database (PostgreSQL):** Sediakan SQL Query PostgreSQL siap salin untuk Supabase SQL Editor yang mencakup:
   - Pembuatan tabel `portfolios` dengan kolom: `id` (`uuid primary key default gen_random_uuid()`), `title` (`text`), `category` (`text`), `summary` (`text`), `content` (`text`), `image_url` (`text`), dan `created_at` (`timestamptz default now()`).
   - Query `INSERT` untuk mengisi 3 data dummy awal yang relevan dengan **Tema Portofolio** dan **Pilar 2 (Hobi)** pada Bab 0.
   - Pengaturan *Row Level Security (RLS)*: Aktifkan RLS pada tabel `portfolios`, buat policy agar publik (`anon`) hanya bisa membaca data (`SELECT`), sedangkan user yang terautentikasi (`authenticated`) dapat menambah (`INSERT`) dan menghapus (`DELETE`) data.