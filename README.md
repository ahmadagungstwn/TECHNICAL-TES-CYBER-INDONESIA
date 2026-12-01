# Ruang Post

Aplikasi technical test PT Garuda Cyber Indonesia untuk membaca dan mengelola post. Pengguna dapat mendaftar dan masuk, membaca semua post, serta membuat, mengedit, dan menghapus post. Perubahan dan penghapusan dibatasi ke pemilik post.

## Struktur

| Direktori | Isi |
| --- | --- |
| `laravel/` | Laravel 13 REST API, Sanctum, migration MySQL, dan tes API |
| `nextjs/` | Next.js 16 App Router dengan TypeScript, Tailwind CSS 4, dan DaisyUI 5 |
| `compose.yaml` | Konfigurasi menjalankan kedua aplikasi dan MySQL 8.4 |

## Instalasi lokal

Siapkan PHP 8.4 dengan ekstensi `pdo_mysql`, Composer 2, Node.js 24, npm, dan MySQL 8.4. Di Windows, `npm.cmd` dapat digunakan untuk menjalankan perintah npm dari PowerShell.

### 1. MySQL

Jalankan SQL berikut dengan akun admin MySQL. Ganti kata sandi contoh, lalu gunakan nilai yang sama di `laravel/.env`.

~~~sql
CREATE DATABASE gci_posts CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE gci_posts_test CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'ruang_post'@'127.0.0.1' IDENTIFIED BY 'ganti-kata-sandi-ini';
GRANT ALL PRIVILEGES ON gci_posts.* TO 'ruang_post'@'127.0.0.1';
GRANT ALL PRIVILEGES ON gci_posts_test.* TO 'ruang_post'@'127.0.0.1';
~~~

### 2. Laravel API

Jalankan dari root repo.

~~~sh
cd laravel
composer install
cp .env.example .env
~~~

Isi pengaturan `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, dan `DB_PASSWORD` sesuai MySQL lokal. Setelah itu jalankan migration dan server.

~~~sh
php artisan key:generate
php artisan migrate
php artisan serve --host=127.0.0.1 --port=8000
~~~

### 3. Next.js

Buka terminal kedua dari root repo. Alamat Laravel di `nextjs/.env.local` mengikuti port backend.

~~~sh
cd nextjs
cp .env.example .env.local
npm ci
npm run dev
~~~

Buka [Ruang Post](http://127.0.0.1:3000) dan buat akun melalui halaman daftar.

## Docker Compose

Dengan Docker Engine dan Compose v2 aktif, jalankan perintah berikut dari root repo.

~~~sh
cp .env.example .env
~~~

Isi `DB_PASSWORD` dengan kata sandi lokal pilihan Anda. Buat kunci Laravel melalui container.

~~~sh
docker compose run --build --rm --no-deps --entrypoint php laravel artisan key:generate --show
~~~

Salin hasil lengkap yang diawali `base64:` ke `APP_KEY` di `.env` root. Jalankan seluruh stack.

~~~sh
docker compose up --build -d
docker compose ps
~~~

Frontend tersedia pada port 3000 dan Laravel API pada port 8000. Laravel menjalankan migration saat startup setelah MySQL siap. Jalankan `docker compose down` untuk menghentikan layanan. Data MySQL disimpan dalam volume dan tersedia lagi pada startup berikutnya. [Frontend lokal](http://127.0.0.1:3000) · [Status Laravel API](http://127.0.0.1:8000/up)

## REST API

Kirim header `Accept: application/json`. Kirim body JSON untuk permintaan registrasi, login, dan penyimpanan post. Gunakan `Authorization: Bearer TOKEN` untuk endpoint privat.

| Metode | Endpoint | Data permintaan | Akses | Sukses |
| --- | --- | --- | --- | --- |
| POST | /api/register | name, email, password, password_confirmation | Publik | 201 |
| POST | /api/login | email, password | Publik | 200 |
| POST | /api/logout | | Privat | 200 |
| GET | /api/user | | Privat | 200 |
| GET | /api/posts | page, default 1 | Privat | 200 |
| GET | /api/posts/{id} | | Privat | 200 |
| POST | /api/posts | title, content | Privat | 201 |
| PUT | /api/posts/{id} | title, content | Pemilik | 200 |
| DELETE | /api/posts/{id} | | Pemilik | 200 |

Respons kesalahan menggunakan 401 untuk autentikasi gagal, 403 untuk perubahan oleh pengguna lain, 404 untuk post yang tidak ditemukan, 422 untuk masukan tidak valid, dan 429 ketika batas permintaan tercapai.

Laravel mengurutkan daftar dari post terbaru dan mengirim maksimal 10 post per halaman. Respons daftar mencakup `data`, `links`, dan `meta`. Kepemilikan ditentukan dari pengguna yang masuk saat membuat post dan diperiksa kembali oleh Laravel Policy ketika post diubah atau dihapus.

Login mengembalikan token Sanctum dengan masa berlaku 24 jam. Next.js menyimpan token di cookie `HttpOnly` dan meneruskannya ke Laravel melalui server. Logout mencabut token untuk sesi tersebut. Atur `SESSION_COOKIE_SECURE=true` untuk lingkungan HTTPS.

## Pengujian

Tes API menggunakan database `gci_posts_test` dengan host, port, dan kredensial dari konfigurasi Laravel. Database pengujian disegarkan oleh test runner.

~~~sh
cd laravel
php artisan test
~~~

Dari root repo, jalankan pemeriksaan frontend.

~~~sh
cd nextjs
npm run lint
npm run build
~~~
