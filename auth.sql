-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 09, 2026 at 03:50 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `auth`
--

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` text NOT NULL,
  `role` varchar(50) DEFAULT 'user',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `refresh_token` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `password`, `role`, `created_at`, `refresh_token`) VALUES
(1, 'test@mail.com', '$2b$10$yJWgKcEaBOIfXoaKIvMbi.Mnm27BYByOPZuzExbw5eaWlvuM/9Sdm', 'user', '2026-04-19 07:18:47', NULL),
(2, 'dias@mail.com', '$2b$10$QhhBaiueeTgGq54sgaiYNulKzU1GU.3YEMdMbcULmBbiuz./3szxS', 'admin', '2026-04-19 07:22:32', NULL),
(3, 'Rizky@gmail.com', '$2b$10$Qe4dkfHa52.eqF31Hi93jOn.aRPykmBFchKbZVnRhhBqE1Caut6zW', 'admin', '2026-04-19 07:48:26', NULL),
(4, 'kilua@gmail.com', '$2b$10$W8QWRZUXxaST95VPT3n8iucBb7B9Clr1e2/gIf16djYwlAoEIAC2i', 'admin', '2026-04-21 11:33:31', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NCwiZW1haWwiOiJraWx1YUBnbWFpbC5jb20iLCJpYXQiOjE3NzgxNTUzNzQsImV4cCI6MTc3ODc2MDE3NH0.47YM-RN4X8YWmXBuu_pX7FJJILm4NKFl8HlP1_nW04E');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
