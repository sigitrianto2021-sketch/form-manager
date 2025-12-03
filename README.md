## 🚀 Form Manager App
🛠️ Tech Stack

### Backend (API)
- **Framework:** Laravel 12
- **Language:** PHP 8.2+
- **Database:** MySQL
- **Fitur:** RESTful API, Eloquent ORM, Database Migrations.

### Frontend (UI)
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Components:** Shadcn/ui (Radix UI)
- **Theme:** Dark Mode Support (Zinc & Violet Palette)
- **HTTP Client:** Axios

## ⚙️ Panduan Instalasi (Cara Menjalankan)

Pastikan di komputer Anda sudah terinstall:
- PHP & Composer
- Node.js & NPM
- MySQL (XAMPP/Laragon)

### 1. Clone Repository
Download project ini ke komputer Anda:
```bash
git clone https://github.com/sigitrianto2021-sketch/form-manager
cd form-manager
cd backend
composer install
cp .env.example .env
php artisan key:generate

```
PENTING: Buka file .env di folder backend, lalu sesuaikan koneksi database Anda:

Cuplikan kode
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=db_form_manager  # <-- Pastikan database ini sudah dibuat di phpMyAdmin
DB_USERNAME=root
DB_PASSWORD=
```
Jalankan Migrasi (Membuat Tabel ke Database):
```bash
php artisan migrate
php artisan serve
```
3. Setup Frontend (Next.js)
Buka terminal baru (jangan matikan terminal backend), masuk ke folder frontend:
```
cd frontend
npm install
npm run dev
```

<img width="1919" height="999" alt="image" src="https://github.com/user-attachments/assets/3c1cbe36-5440-4146-a555-3a03674a9b93" />


🎮 Cara Penggunaan
Buka browser dan akses http://localhost:3000.

Buat Form: Klik tombol "Form Baru" di pojok kanan atas.

Edit Form: Tambahkan pertanyaan sesuai kebutuhan, lalu klik "Simpan".

Share Link: Klik tombol "Lihat Form Public" untuk mendapatkan link survei.

Lihat Hasil: Klik tombol "Responden" di dashboard untuk melihat data yang masuk.

Hapus Form: Klik ikon sampah di pojok kartu jika form sudah tidak digunakan.
