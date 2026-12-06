# Panduan Website Personal — Astro + Keystatic + Vercel

Panduan ini tidak menuntut Anda menginstal apa pun di komputer. Semua langkahnya lewat browser.

---

## Bagian A. Online-kan website (sekali saja, ±30 menit)

### 1. Unggah proyek ke GitHub
1. Buat akun di github.com kalau belum punya.
2. Klik **New repository**, beri nama misalnya `website-yoga`, pilih **Private**, lalu **Create**.
3. Di halaman repo yang masih kosong, klik **uploading an existing file**.
4. Ekstrak file zip ini, lalu seret **seluruh isi folder** `yoga-site` (bukan foldernya) ke halaman itu. Klik **Commit changes**.

### 2. Hubungkan ke Vercel
1. Login ke vercel.com memakai akun GitHub.
2. Klik **Add New → Project**, pilih repo `website-yoga`, lalu **Deploy**.
3. Tunggu 1–2 menit. Website Anda sudah tayang di `website-yoga.vercel.app`.

Sampai tahap ini website sudah bisa dibuka, tapi admin `/keystatic` belum bisa menyimpan tulisan. Lanjutkan langkah 3.

### 3. Hubungkan admin Keystatic ke GitHub
Keystatic menyimpan setiap tulisan langsung ke repo GitHub Anda. Untuk itu perlu dibuat sebuah "GitHub App".

1. Buka github.com → foto profil → **Settings → Developer settings → GitHub Apps → New GitHub App**.
2. Isi:
   - **GitHub App name**: misalnya `keystatic-website-yoga` (catat nama ini)
   - **Homepage URL**: `https://website-yoga.vercel.app`
   - **Callback URL**: `https://website-yoga.vercel.app/api/keystatic/github/oauth/callback`
   - **Webhook**: hilangkan centang **Active**
   - **Repository permissions**: Contents → *Read and write*, Metadata → *Read-only*, Pull requests → *Read and write*
   - **Where can this app be installed**: *Only on this account*
3. Klik **Create GitHub App**. Di halaman berikutnya:
   - catat **Client ID**
   - klik **Generate a new client secret** dan catat hasilnya (hanya ditampilkan sekali)
4. Di menu kiri klik **Install App**, lalu install ke akun Anda dan pilih **Only select repositories** → `website-yoga`.

### 4. Isi environment variable di Vercel
Buka Vercel → project → **Settings → Environment Variables**, lalu tambahkan:

| Nama | Isi |
|---|---|
| `PUBLIC_KEYSTATIC_REPO` | `username-github/website-yoga` |
| `KEYSTATIC_GITHUB_CLIENT_ID` | Client ID dari langkah 3 |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | Client secret dari langkah 3 |
| `KEYSTATIC_SECRET` | Teks acak minimal 40 karakter (buat di passwordsgenerator.net) |
| `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` | Nama GitHub App dari langkah 3 (huruf kecil, pakai tanda hubung) |

Setelah itu buka tab **Deployments**, klik titik tiga pada deployment teratas, lalu pilih **Redeploy**.

### 5. Coba login
Buka `https://website-yoga.vercel.app/keystatic`, klik **Log in with GitHub**, lalu izinkan aksesnya. Selesai.

> Kalau nanti Anda membeli domain sendiri (misalnya `yogarendy.com`), sambungkan di Vercel → Settings → Domains. Setelah itu ganti juga Homepage URL dan Callback URL di GitHub App ke domain baru, dan ubah baris `site:` di `astro.config.mjs`.

---

## Bagian B. Rutinitas harian

### Menulis artikel
1. Buka `domainanda/keystatic` (bisa dari HP) → **Tulisan** → **Add**.
2. Isi judul, kategori, ringkasan, dan gambar sampul, lalu tulis isinya. Foto bisa diseret ke tengah tulisan.
3. Klik **Create** (atau **Save** untuk mengedit). Website diperbarui otomatis dalam ±1–2 menit.
4. Kalau tulisan belum siap tayang, centang **Simpan sebagai draft**.

### Menambah dokumentasi kegiatan
**Kegiatan** → **Add** → isi nama, tanggal, lokasi, dan cerita singkat → di **Foto kegiatan** klik **Add** untuk setiap foto, beri keterangan → **Create**.

### Mengubah profil, foto, atau bio
**Profil & Beranda** → edit → **Save**.

### Menghapus konten contoh
Hapus "Selamat datang di tulisan pertama" dan "Contoh — Pelatihan Kecerdasan Emosi untuk Guru" setelah konten asli Anda masuk. Ganti juga foto profil contoh.

---

## Tips foto
- Kecilkan foto sebelum diunggah, idealnya lebar maksimal ±1600 px dan ukuran di bawah 1 MB. Di HP bisa memakai fitur "kirim ke diri sendiri" di WhatsApp, yang otomatis mengompres foto.
- Website sudah mengubah foto ke format WebP dan beberapa ukuran secara otomatis, jadi tetap ringan dibuka di HP.
- Karena semua foto tersimpan di GitHub, perhatikan ukuran repo. Jika sudah mendekati 1 GB, saatnya memindahkan foto ke layanan khusus seperti Cloudinary.

---

## Struktur file (untuk referensi)
```
keystatic.config.ts      ← skema form admin (field tulisan, kegiatan, profil)
src/content/tulisan/     ← file tulisan (.mdoc)
src/content/kegiatan/    ← file kegiatan (.yaml)
src/content/profil/      ← data profil
src/assets/              ← semua foto
src/pages/               ← halaman website
src/styles/global.css    ← warna dan huruf (ubah --accent untuk ganti warna aksen)
```
