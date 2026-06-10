# Product Requirements Document
**CMS Blog Pribadi**
*Versi 1.1 — Juni 2026*

---

## 1. Overview

Sebuah platform blog pribadi dengan CMS built-in yang dibangun menggunakan Next.js dan Supabase. Produk ini terdiri dari dua bagian: tampilan publik yang bisa diakses siapa saja, dan panel admin yang hanya bisa diakses oleh pemilik blog untuk mengelola konten.

**Tujuan utama:** Pemilik bisa menulis dan mempublikasikan artikel dalam format Markdown, sementara pembaca mendapat pengalaman membaca yang bersih, cepat, dan nyaman di semua perangkat.

---

## 2. Pengguna

**Pemilik blog (admin)** — satu orang, penulis sekaligus pengelola konten. Mengakses via panel admin yang diproteksi login. Perlu bisa membuat, mengedit, dan mempublikasikan artikel dengan mudah tanpa hambatan teknis.

**Pembaca** — publik umum, tidak perlu akun. Datang dari search engine, media sosial, atau link langsung. Perlu halaman yang cepat, mudah dibaca, dan bisa ditemukan lewat Google.

---

## 3. Goals & Non-Goals

**Goals:**
- Pembaca bisa menemukan dan membaca artikel dengan nyaman di desktop maupun mobile
- Admin bisa membuat dan mempublikasikan artikel tanpa menyentuh kode
- Artikel terindeks dengan baik di mesin pencari
- Arsitektur yang cukup fleksibel untuk tumbuh tanpa perlu dibangun ulang

**Non-Goals (sengaja di-skip di v1):**
- Sistem komentar
- Newsletter / email subscription
- Multi-author
- Monetisasi
- Social login (Google, GitHub, dsb)

---

## 4. Fitur

### 4.1 Tampilan Publik *(Prioritas Tinggi)*

**Halaman Home (`/`)**
- Daftar artikel terbaru dengan urutan kronologis terbaru di atas
- Setiap artikel menampilkan: judul, excerpt, kategori, dan tanggal publish
- Pagination (lebih sederhana dibanding infinite scroll)
- Tidak ada artikel draft yang muncul

**Halaman Artikel (`/[slug]`)**
- Judul artikel, tanggal publish, estimasi reading time
- Kategori dan tag sebagai link yang bisa diklik
- Konten Markdown dirender menjadi HTML dengan styling yang bersih
- Syntax highlighting untuk blok kode
- Cover image (opsional, ditampilkan di atas konten jika ada)
- Navigasi ke artikel sebelumnya / berikutnya

**Halaman Kategori (`/category/[slug]`)**
- Daftar artikel yang masuk ke kategori tersebut
- Judul halaman menampilkan nama kategori

**Halaman Tag (`/tag/[slug]`)**
- Daftar artikel dengan tag tersebut

**Halaman About (`/about`)**
- Konten statis, bisa di-hardcode atau diambil dari CMS

**Sitemap (`/sitemap.xml`)**
- Dibuat otomatis secara dinamis dari semua artikel yang berstatus published

> Tampilan publik **tidak menggunakan shadcn/ui** — dibangun dengan Tailwind CSS murni agar tampilan terasa custom dan tidak seperti template admin.

---

### 4.2 Panel Admin *(Prioritas Sedang)*

**Autentikasi**
- Login via email + password menggunakan Supabase Auth
- Satu akun admin saja
- Session persisten, logout manual
- Semua route `/admin/*` diproteksi via middleware — redirect ke login jika belum autentikasi

> Komponen shadcn yang dipakai: `Card` untuk form login, `Input`, `Button`, `Label`.

**Dashboard (`/admin/dashboard`)**
- Ringkasan: total artikel published, total draft
- Shortcut ke "Buat artikel baru"

> Komponen shadcn yang dipakai: `Card` untuk statistik, `Button` untuk shortcut.

**Manajemen Artikel (`/admin/posts`)**
- Tabel daftar semua artikel (published + draft)
- Kolom: judul, kategori, status, tanggal dibuat, tanggal publish
- Aksi per baris: edit, hapus, toggle publish/draft
- Filter berdasarkan status

> Komponen shadcn yang dipakai: `DataTable` untuk tabel artikel, `Badge` untuk status draft/published, `DropdownMenu` untuk aksi per baris, `Select` untuk filter status, `Dialog` untuk konfirmasi hapus.

**Form Artikel (`/admin/posts/new` dan `/admin/posts/[id]/edit`)**
- Field: judul, slug (auto-generate dari judul, bisa diedit manual), excerpt, kategori, tag, cover image, status
- Editor Markdown dengan split-screen preview secara real-time
- Upload cover image ke Supabase Storage
- Tombol "Simpan Draft" dan "Publish"
- Konfirmasi sebelum hapus artikel

> Komponen shadcn yang dipakai: `Input`, `Textarea`, `Label`, `Select` untuk kategori, `Button`, `Separator`, `Toast` untuk notifikasi sukses/gagal, `Dialog` untuk konfirmasi hapus. Editor Markdown tetap menggunakan `@uiw/react-md-editor` karena shadcn tidak menyediakan komponen ini.

**Manajemen Kategori (`/admin/categories`)**
- CRUD kategori: nama + slug
- Tidak bisa hapus kategori yang masih dipakai artikel

> Komponen shadcn yang dipakai: `DataTable`, `Dialog` untuk form tambah/edit, `Input`, `Button`, `AlertDialog` untuk konfirmasi hapus.

**Manajemen Tag (`/admin/tags`)**
- CRUD tag: nama + slug

> Komponen shadcn yang dipakai: sama seperti manajemen kategori.

**Layout Admin**
- Sidebar navigasi dengan link ke Dashboard, Artikel, Kategori, Tag, dan tombol Logout

> Komponen shadcn yang dipakai: `Sidebar` (shadcn/ui sudah menyediakan komponen sidebar yang siap pakai).

---

### 4.3 SEO & Performa

- `generateMetadata` dinamis per halaman: title, description, Open Graph
- URL menggunakan slug yang human-readable dan SEO-friendly
- Halaman artikel dirender dengan SSG atau ISR
- Gambar dioptimasi via `next/image`
- Sitemap XML dinamis
- `robots.txt` yang mengizinkan semua crawler

---

## 5. Skema Database

### `categories`
`id`, `name`, `slug`

### `tags`
`id`, `name`, `slug`

### `posts`
`id`, `title`, `slug`, `content` (markdown raw), `excerpt`, `cover_image` (URL), `status` (draft/published), `published_at`, `created_at`, `updated_at`, `category_id`

### `post_tags`
`post_id`, `tag_id` — relasi many-to-many antara posts dan tags

**Row Level Security (RLS):** aktif di semua tabel. Pembaca hanya bisa SELECT posts dengan status published. Admin bisa melakukan semua operasi setelah autentikasi.

---

## 6. Tech Stack

| Layer | Teknologi |
|---|---|
| Framework | Next.js (App Router) |
| Database & Auth | Supabase (PostgreSQL + Supabase Auth) |
| Storage | Supabase Storage |
| Styling | Tailwind CSS + `@tailwindcss/typography` |
| Komponen UI admin | shadcn/ui |
| Markdown render | `react-markdown` + `remark-gfm` + `rehype-highlight` |
| Markdown editor | `@uiw/react-md-editor` |
| Deployment | Vercel |

**Prinsip penggunaan shadcn/ui:**
- Dipakai **hanya di area admin** untuk semua komponen fungsional (tabel, form, dialog, sidebar, badge, toast)
- Tampilan publik dibangun dengan **Tailwind CSS murni** tanpa shadcn, agar terasa personal dan tidak seperti template
- Karena shadcn meng-copy komponen ke dalam project, semua komponen tetap bisa dikustomisasi penuh jika diperlukan

---

## 7. Struktur Halaman & Navigasi

**Navigasi publik:** Logo/nama blog → Home, About. Bisa ditambah link ke kategori utama bila perlu.

**Navigasi admin:** Sidebar (shadcn `Sidebar`) dengan link ke Dashboard, Artikel, Kategori, Tag, dan tombol Logout.

---

## 8. Kriteria Selesai (Definition of Done)

Fase 1 (Foundation) dianggap selesai jika admin bisa login dan route `/admin` tidak bisa diakses oleh publik.

Fase 2 (Tampilan Publik) dianggap selesai jika artikel yang berstatus published bisa dibaca di halaman publik, tampil dengan benar di mobile, dan metadata SEO-nya terisi.

Fase 3 (Admin Panel) dianggap selesai jika admin bisa membuat artikel baru dari nol sampai published tanpa menyentuh kode, termasuk upload gambar, dengan seluruh komponen shadcn terpasang dan berfungsi.

---

## 9. Catatan untuk Vibe Coding di Antigravity IDE

- Selalu gunakan **App Router**, bukan Pages Router
- **Server Components by default** — tambahkan `"use client"` hanya jika komponen butuh interaktivitas (form, editor, shadcn interactive components)
- Gunakan **`@supabase/ssr`** untuk handling auth berbasis cookie, bukan `@supabase/supabase-js` langsung
- Saat generate komponen shadcn, sebutkan nama komponen secara eksplisit, misalnya *"gunakan `DataTable` dari shadcn untuk list artikel"* — ini mencegah IDE menebak-nebak
- Komponen shadcn yang perlu di-install di awal: `button`, `input`, `label`, `card`, `badge`, `dialog`, `alert-dialog`, `select`, `separator`, `toast`, `sidebar`, `dropdown-menu`, `table`
- Slug auto-generate dari judul menggunakan `slugify`, tapi tetap bisa diedit manual
- Simpan URL gambar sebagai string di kolom `cover_image`, file fisiknya di Supabase Storage bucket `post-images`

---

## 10. Asumsi & Risiko

**Asumsi:**
- Hanya satu admin, tidak perlu manajemen user yang kompleks
- Volume artikel tidak akan mencapai ribuan dalam waktu dekat, sehingga ISR sederhana sudah cukup tanpa caching tambahan
- Pemilik nyaman menulis dalam format Markdown

**Risiko yang perlu diperhatikan:**
- Supabase free tier ada batas storage dan bandwidth — perlu dimonitor jika traffic mulai tinggi
- Slug yang sudah dipublish sebaiknya tidak diubah agar tidak merusak link yang sudah tersebar
- Beberapa komponen shadcn yang interaktif memerlukan `"use client"` — perlu diperhatikan agar tidak merusak Server Component di area publik

---

*PRD ini bersifat living document dan akan diupdate seiring keputusan yang berkembang saat development.*