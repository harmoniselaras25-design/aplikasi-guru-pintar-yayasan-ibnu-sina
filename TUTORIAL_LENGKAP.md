
# 🎓 Panduan Mengulang Deployment (Mulai Dari Nol)
**Khusus untuk Bapak/Ibu yang mengalami kendala saat unggah ulang**

Jika Bapak/Ibu baru saja menghapus repositori dan ingin mengunggahnya kembali, ikuti langkah-langkah presisi ini:

---

## 🛠 Tahap 1: Persiapan di GitHub (Memulai Fresh)
1. Buka profil GitHub Bapak/Ibu.
2. Klik tombol hijau **"New"** (atau ikon **"+"** > **New repository**).
3. **PENTING**: Berikan nama yang sedikit berbeda dari sebelumnya untuk menghindari bentrok sistem. 
   - Contoh: `generator-modul-merdeka-v2` atau `aplikasi-guru-pintar`.
4. Pilih **Public**, lalu klik **Create repository**.
5. Di halaman yang muncul, cari tulisan: *"uploading an existing file"*. Klik tulisan tersebut.

---

## 📁 Tahap 2: Cara Mengunggah File Tanpa Error
1. Pastikan semua file di komputer Bapak/Ibu sudah siap (App.tsx, index.tsx, dll).
2. **⚠️ PERINGATAN KERAS**: JANGAN masukkan folder `node_modules`. Jika folder ini ikut terbawa, tombol "Commit/Simpan" di GitHub akan **MACET TOTAL** karena ribuan file di dalamnya.
3. Pilih semua file yang ada di folder proyek Bapak/Ibu (Ctrl+A).
4. Tarik (Drag) semua file tersebut ke kotak abu-abu di halaman GitHub tadi.
5. Tunggu sampai semua baris file berubah menjadi hijau.
6. Klik tombol hijau **"Commit changes"**.

---

## 🆘 Solusi Jika Tombol "Commit changes" (Simpan) Macet:
Jika tombolnya abu-abu dan tidak bisa diklik:
1. **Periksa Daftar File**: Lihat apakah ada file yang namanya aneh atau sangat panjang.
2. **Cek Folder node_modules**: Jika ada folder ini di daftar unggahan, silakan klik tanda silang (x) di sampingnya untuk menghapusnya dari daftar.
3. **Ketik Pesan**: Bapak/Ibu **WAJIB** mengisi kotak teks kecil di bawah daftar file (biasanya bertuliskan "Add files via upload"). Jika kotak ini kosong, terkadang tombol Simpan tidak mau aktif.
4. **Refresh & Ulang**: Jika masih macet, tutup tab browser, buka lagi repositori baru tadi, dan coba tarik file maksimal 10-10 (jangan langsung semua) untuk memastikan koneksi stabil.

---

## ☁️ Tahap 3: Menyambungkan ke Vercel (Ulang)
1. Buka [Dashboard Vercel](https://vercel.com/dashboard).
2. Klik tombol **"Add New..."** lalu pilih **"Project"**.
3. Di daftar repositori, Bapak/Ibu akan melihat nama baru yang tadi dibuat.
4. Klik tombol **"Import"**.
5. Di bagian **Environment Variables**, biarkan **KOSONG**.
6. Klik **"Deploy"**.

---
**PT LANGSUNGKLIK DIGITAL MEDIA**
*Bapak/Ibu adalah pahlawan pendidikan, kami di sini membantu administrasinya.*
