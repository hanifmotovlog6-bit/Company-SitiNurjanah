-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 13 Apr 2026 pada 18.08
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `company_profile_db`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `abouts`
--

CREATE TABLE `abouts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `description` text DEFAULT NULL,
  `vision` text DEFAULT NULL,
  `mission` text DEFAULT NULL,
  `values` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`values`)),
  `hero_title` varchar(255) DEFAULT NULL,
  `hero_subtitle` varchar(255) DEFAULT NULL,
  `hero_image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `abouts`
--

INSERT INTO `abouts` (`id`, `description`, `vision`, `mission`, `values`, `hero_title`, `hero_subtitle`, `hero_image`, `created_at`, `updated_at`) VALUES
(1, 'CyanBites lahir dari kecintaan pada kuliner yang lezat, cepat, dan menyehatkan. Kami percaya bahwa makanan cepat saji tidak harus identik dengan bahan rendah kualitas. Setiap menu kami dibuat dari bahan-bahan segar, dipilih langsung dari petani dan peternak lokal terpercaya. Didirikan pada tahun 2024, CyanBites telah menjadi favorit di kalangan pekerja kantoran, mahasiswa, dan keluarga yang menginginkan makanan enak tanpa antre panjang. Dengan konsep \"Fast & Fresh\", kami siap menyajikan hidangan dalam waktu kurang dari 15 menit tanpa mengurangi cita rasa.', 'Menjadi jaringan restoran cepat saji premium terbesar di Indonesia yang dikenal dengan kecepatan layanan, kualitas rasa, dan kepedulian terhadap bahan baku lokal yang berkelanjutan.', 'Menyajikan menu dengan waktu tunggu maksimal 15 menit tanpa mengurangi kualitas.\nBermitra dengan petani lokal untuk bahan baku segar setiap hari.\nMengembangkan menu inovatif yang menggabungkan cita rasa internasional dengan sentuhan lokal.\nMenciptakan pengalaman pelanggan yang ramah, cepat, dan berkesan melalui teknologi digital.', '\"\\\"[{\\\\\\\"title\\\\\\\":\\\\\\\"Kecepatan Tanpa Kompromi\\\\\\\",\\\\\\\"description\\\\\\\":\\\\\\\"Setiap pesanan diproses dengan sistem efisien sehingga Anda tidak perlu menunggu lama, namun rasa tetap terjaga.\\\\\\\",\\\\\\\"icon\\\\\\\":\\\\\\\"\\u23f1\\ufe0f\\\\\\\"},{\\\\\\\"title\\\\\\\":\\\\\\\"Kualitas Bahan Baku\\\\\\\",\\\\\\\"description\\\\\\\":\\\\\\\"Hanya bahan segar, tanpa pengawet. Daging sapi pilihan, ayam kampung, sayuran organik, dan rempah asli.\\\\\\\",\\\\\\\"icon\\\\\\\":\\\\\\\"\\ud83e\\udd69\\\\\\\"},{\\\\\\\"title\\\\\\\":\\\\\\\"Komunitas Foodie\\\\\\\",\\\\\\\"description\\\\\\\":\\\\\\\"Kami membangun ruang bagi pecinta kuliner untuk berbagi pengalaman, review, dan eksplorasi rasa bersama.\\\\\\\",\\\\\\\"icon\\\\\\\":\\\\\\\"\\ud83d\\udc65\\\\\\\"}]\\\"\"', 'Tentang WSE ituan', 'Rasa premium, bahan segar, dan layanan cepat. Dari dapur kami ke meja Anda.', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80', '2026-04-13 06:37:48', '2026-04-13 06:56:50');

-- --------------------------------------------------------

--
-- Struktur dari tabel `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `contact_messages`
--

CREATE TABLE `contact_messages` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_04_11_094747_create_personal_access_tokens_table', 1),
(5, '2026_04_11_095011_create_pages_table', 1),
(6, '2026_04_11_095012_create_portfolios_table', 1),
(7, '2026_04_11_095013_create_services_table', 1),
(8, '2026_04_11_095014_create_contact_messages_table', 1),
(9, '2026_04_13_133004_create_abouts_table', 2);

-- --------------------------------------------------------

--
-- Struktur dari tabel `pages`
--

CREATE TABLE `pages` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `content` text NOT NULL,
  `featured_image` varchar(255) DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `pages`
--

INSERT INTO `pages` (`id`, `title`, `slug`, `content`, `featured_image`, `status`, `created_at`, `updated_at`) VALUES
(1, 'About Us', 'about-us', '<p>Kami adalah perusahaan yang bergerak di bidang teknologi.</p>', NULL, 1, '2026-04-13 05:32:26', '2026-04-13 05:32:26'),
(2, 'Contact Us', 'contact-us', '<p>Alamat: Jl. Contoh No. 123, Jakarta</p><p>Email: info@company.com</p>', NULL, 1, '2026-04-13 05:32:26', '2026-04-13 05:32:26');

-- --------------------------------------------------------

--
-- Struktur dari tabel `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` text NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'App\\Models\\User', 1, 'auth_token', '0d898065c57620c6f0a9cedfcb615b0e542664fee72c2fc68099769aee8d6c93', '[\"*\"]', '2026-04-13 09:03:52', NULL, '2026-04-13 05:34:07', '2026-04-13 09:03:52'),
(2, 'App\\Models\\User', 3, 'auth_token', '68d31bb1e6773ce1e18458f97157584817eeddb3d9cbb0d9496deddaa64eddf8', '[\"*\"]', '2026-04-13 09:02:40', NULL, '2026-04-13 08:57:09', '2026-04-13 09:02:40');

-- --------------------------------------------------------

--
-- Struktur dari tabel `portfolios`
--

CREATE TABLE `portfolios` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `full_description` longtext NOT NULL,
  `image` varchar(255) NOT NULL,
  `project_date` date NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `portfolios`
--

INSERT INTO `portfolios` (`id`, `title`, `description`, `full_description`, `image`, `project_date`, `created_at`, `updated_at`) VALUES
(1, 'Company Profile ABC', 'Website company profile untuk PT ABC.', 'Proyek ini mengerjakan website company profile dengan fitur dinamis...', 'portfolios/vATWLzJXCu1RQ54ORG504NFaXAeNeU0DVv05l2x3.jpg', '2025-01-15', '2026-04-13 05:32:26', '2026-04-13 08:18:49'),
(3, 'Company Profile ABC', 'Website company profile untuk PT ABC.', 'Proyek ini mengerjakan website company profile dengan fitur dinamis...', 'portfolios/5Yx7rOAFqY8DnrhI89QpxPMdqHG8SR6eyXtTinxE.jpg', '2025-01-15', '2026-04-13 05:32:40', '2026-04-13 08:18:08'),
(4, 'E-commerce XYZ', 'Platform belanja online dengan payment gateway.', 'Membangun e-commerce dari nol dengan Laravel dan Vue.js.', 'portfolios/JB2PnWHip6h3opc4hqLiwJrov0sLg6yyMIfOYkfu.jpg', '2025-02-20', '2026-04-13 05:32:40', '2026-04-13 08:18:30'),
(5, 'Jasa Pembongkaran', 'Bekerja sama dengan PT kecap', 'Bekerja sama dengan PT kecap', 'portfolios/67pK7JZShk6bobqo7VvbM07gcipYff8Rz7faKVPk.jpg', '2026-02-12', '2026-04-13 08:20:14', '2026-04-13 08:20:14'),
(6, 'Elektro Light car', 'Sistematis perlistrikan lampu mobil', 'Sistematis perlistrikan lampu mobil', 'portfolios/U1MUVTzTYCm49UojXrbomtkkOVFqonmSnP6aAKQF.jpg', '2026-04-14', '2026-04-13 08:21:09', '2026-04-13 08:21:09'),
(7, 'worker instanly', 'Worker active intraday', 'Worker active intraday', 'portfolios/6TBqCwcSnVrzUMOHUPk3EE6DB3IvTZsIi3SprZVp.jpg', '2026-04-14', '2026-04-13 08:22:18', '2026-04-13 08:22:18'),
(8, 'All Type Lamp', 'Can resolve or handled all type of lamp car', 'Can resolve or handled all type of lamp car', 'portfolios/7bWcODPf1KAqL1oyWbBxB4X77NpJCb3I8Sw7Mu8v.jpg', '2026-04-12', '2026-04-13 08:23:26', '2026-04-13 08:23:26');

-- --------------------------------------------------------

--
-- Struktur dari tabel `services`
--

CREATE TABLE `services` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `icon` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `services`
--

INSERT INTO `services` (`id`, `title`, `description`, `icon`, `created_at`, `updated_at`) VALUES
(1, 'Pergantian Lampu', 'Kami menyediakan jasa pergantian segala kelistrikan', '🔧', '2026-04-13 05:32:26', '2026-04-13 08:24:11'),
(2, 'Dyno test', 'Kami juga menyediakan dyno test', '🚀', '2026-04-13 05:32:26', '2026-04-13 08:24:28');

-- --------------------------------------------------------

--
-- Struktur dari tabel `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('A2MWmBYqpfCrIeB6nQORdwNcLmfqUVNUbMmAcHaX', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36', 'eyJfdG9rZW4iOiJBSUZtdjk5OHlKd2s5TFA5NEFUU084a2ZkZDBKSjZseGYyTmJFa1JXIiwiX3ByZXZpb3VzIjp7InVybCI6Imh0dHA6XC9cL2xvY2FsaG9zdDo4MDAwIiwicm91dGUiOm51bGx9LCJfZmxhc2giOnsib2xkIjpbXSwibmV3IjpbXX19', 1776083307);

-- --------------------------------------------------------

--
-- Struktur dari tabel `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Admin', 'admin@example.com', NULL, '$2y$12$ARrtqZRRWkkK6lI9ce5NUeAHqFFFKA7aeKi56D233/rBTGj0EDTxu', NULL, '2026-04-13 05:32:26', '2026-04-13 08:57:06'),
(3, 'Hanif Rizqullah', 'hanif@gmail.com', NULL, '$2y$12$nqP64fyhwtejTWSguQdEQ.T./aFnb.TXkqCENfDTmxog84F1/UHWq', NULL, '2026-04-13 08:57:06', '2026-04-13 08:57:06');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `abouts`
--
ALTER TABLE `abouts`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indeks untuk tabel `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indeks untuk tabel `contact_messages`
--
ALTER TABLE `contact_messages`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indeks untuk tabel `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indeks untuk tabel `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `pages`
--
ALTER TABLE `pages`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `pages_slug_unique` (`slug`);

--
-- Indeks untuk tabel `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indeks untuk tabel `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  ADD KEY `personal_access_tokens_expires_at_index` (`expires_at`);

--
-- Indeks untuk tabel `portfolios`
--
ALTER TABLE `portfolios`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `services`
--
ALTER TABLE `services`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indeks untuk tabel `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `abouts`
--
ALTER TABLE `abouts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT untuk tabel `contact_messages`
--
ALTER TABLE `contact_messages`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT untuk tabel `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT untuk tabel `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT untuk tabel `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT untuk tabel `pages`
--
ALTER TABLE `pages`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT untuk tabel `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT untuk tabel `portfolios`
--
ALTER TABLE `portfolios`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT untuk tabel `services`
--
ALTER TABLE `services`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT untuk tabel `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
