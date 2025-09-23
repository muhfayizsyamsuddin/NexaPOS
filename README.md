# NexaPOS
Modern Point of Sales System
# NexaPOS

NexaPOS adalah aplikasi Point of Sale (POS) berbasis web yang dirancang untuk membantu bisnis retail maupun F&B dalam mengelola penjualan, produk, stok, dan laporan secara efisien.  
Project ini dibuat dengan arsitektur **monorepo**: frontend (Next.js) dan backend (NestJS) dalam satu repository.

---

## ✨ Fitur Utama
- 🔐 **Authentication & Role Management** (Admin & Kasir)
- 📦 **Manajemen Produk** (tambah, edit, hapus, kategori)
- 🛒 **Transaksi Penjualan** (kasir dapat membuat transaksi)
- 📊 **Laporan Penjualan** (harian, bulanan, custom range)
- 👥 **User Management** (khusus Admin)
- ⚡ **Real-time Updates** (menggunakan API modern)

---

## 🛠️ Tech Stack
### Frontend
- [Next.js](https://nextjs.org/) – React Framework
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) – UI styling
- [ShadCN/UI](https://ui.shadcn.com/) – UI components

### Backend
- [NestJS](https://nestjs.com/) – Backend framework
- [Prisma](https://www.prisma.io/) – ORM
- [PostgreSQL](https://www.postgresql.org/) – Database
- [JWT](https://jwt.io/) – Authentication

### Tools & Lainnya
- GitHub (Version Control & Collaboration)
- ESLint + Prettier (Code Quality)
- Docker (opsional, untuk deployment)

---

## 📂 Struktur Monorepo


1. Menu Navigasi Utama
Dashboard
Produk
Transaksi
Laporan
User
Pengaturan
Login/Logout
2. Halaman & Konten
1. Dashboard
Ringkasan penjualan hari ini/bulan ini
Grafik penjualan
Info stok produk terendah
Shortcut ke fitur utama
2. Produk
Daftar produk (tabel)
Tambah/Edit/Hapus produk
Manajemen kategori produk
Pencarian & filter produk
3. Transaksi
Form transaksi penjualan (kasir)
Riwayat transaksi
Cetak struk
4. Laporan
Laporan penjualan harian/bulanan/custom range
Export laporan (PDF/Excel)
Grafik penjualan
5. User
Daftar user (Admin/Kasir)
Tambah/Edit/Hapus user
Manajemen role & hak akses
6. Pengaturan
Pengaturan toko (nama, alamat, logo)
Pengaturan sistem (timezone, bahasa)
Integrasi (printer, API, dsb)
7. Login/Logout
Form login (email/password)
Register (jika dibuka untuk umum)
Logout
Catatan:
Setiap halaman sebaiknya memiliki desain responsif dan akses sesuai role (Admin/Kasir).
Jika ingin halaman tambahan:

About: Info tentang NexaPOS
Contact: Form kontak/support
Documentation: Panduan penggunaan