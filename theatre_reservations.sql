-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Εξυπηρετητής: 127.0.0.1
-- Χρόνος δημιουργίας: 19 Μάη 2026 στις 13:24:28
-- Έκδοση διακομιστή: 10.4.32-MariaDB
-- Έκδοση PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Βάση δεδομένων: `theatre_reservations`
--

-- --------------------------------------------------------

--
-- Δομή πίνακα για τον πίνακα `reservations`
--

CREATE TABLE `reservations` (
  `reservation_id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `show_id` int(11) DEFAULT NULL,
  `show_time_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Άδειασμα δεδομένων του πίνακα `reservations`
--

INSERT INTO `reservations` (`reservation_id`, `user_id`, `show_id`, `show_time_id`) VALUES
(11, 2, 3, 12);

-- --------------------------------------------------------

--
-- Δομή πίνακα για τον πίνακα `shows`
--

CREATE TABLE `shows` (
  `show_id` int(11) NOT NULL,
  `theatre_id` int(11) DEFAULT NULL,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `long_description` text DEFAULT NULL,
  `duration` int(11) DEFAULT NULL,
  `age_rating` varchar(10) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Άδειασμα δεδομένων του πίνακα `shows`
--

INSERT INTO `shows` (`show_id`, `theatre_id`, `title`, `description`, `long_description`, `duration`, `age_rating`) VALUES
(1, 1, 'Άμλετ', 'Το κλασικό έργο του Σαίξπηρ', 'Μια επική αναμέτρηση στους σκοτεινούς δρόμους της Γκόθαμ. Ο ήρωας έρχεται αντιμέτωπος με τα προσωπικά του τραύματα ενώ προσπαθεί να σώσει την πόλη από μια πρωτοφανή απειλή που δοκιμάζει τα όρια της ηθικής του. Η δράση κορυφώνεται σε μια κινηματογραφική εμπειρία που θα σας κρατήσει σε αγωνία μέχρι το τελευταίο λεπτό, συνδυάζοντας εκπληκτικά εφέ και μια βαθιά ανθρώπινη ιστορία αυτοθυσίας.', 180, '12+'),
(2, 2, 'Περιμένοντας τον Γκοντό', 'Θέατρο του παραλόγου', 'Ένα ταξίδι στα άδυτα του ανθρώπινου μυαλού, εκεί όπου τα όνειρα γίνονται πραγματικότητα και η πραγματικότητα θολώνει. Μια ομάδα ειδικών προσπαθεί να εκτελέσει την τέλεια ληστεία πληροφοριών, αλλά οι κίνδυνοι που παραμονεύουν στο υποσυνείδητο είναι πιο θανατηφόροι από κάθε όπλο. Μια ταινία που απαιτεί την πλήρη προσοχή σας και θα συζητάτε για μέρες μετά την προβολή της.', 120, 'All'),
(3, 1, 'Dune: Part Two', 'Η επική συνέχεια της ιστορίας του Paul Atreides στον πλανήτη Arrakis.', 'Σε έναν μακρινό πλανήτη με εξωτική ομορφιά, ένας εξωγήινος πολιτισμός μάχεται για την επιβίωσή του ενάντια στην ανθρώπινη απληστία. Η σύνδεση του πρωταγωνιστή με τη φύση και τους γηγενείς κατοίκους τον οδηγεί σε μια δύσκολη απόφαση που θα αλλάξει το πεπρωμένο δύο κόσμων. Μια οπτική πανδαισία που επαναπροσδιορίζει τα όρια της επιστημονικής φαντασίας και της περιπέτειας.', 166, '12+'),
(4, 1, 'Deadpool & Wolverine', 'Μια ξεκαρδιστική και γεμάτη δράση συνεργασία υπερηρώων.', 'Το μέλλον της ανθρωπότητας κρέμεται από μια κλωστή καθώς οι πόροι της Γης εξαντλούνται. Μια αποστολή πέρα από τα όρια του γαλαξία αναζητά ένα νέο σπίτι ανάμεσα στα άστρα, εξερευνώντας τις έννοιες του χρόνου, της αγάπης και της επιβίωσης. Ένα συγκινητικό δράμα που συνδυάζει την επιστημονική ακρίβεια με την καλλιτεχνική αρτιότητα σε ένα αξέχαστο διαστημικό ταξίδι.', 128, '15+'),
(5, 1, 'Inside Out 2', 'Τα συναισθήματα της Riley επιστρέφουν με νέες ξεκαρδιστικές περιπέτειες.', 'Η άνοδος και η πτώση ενός ανθρώπου που περιθωριοποιήθηκε από την κοινωνία. Μια σκοτεινή και ρεαλιστική ματιά στην ψυχολογία ενός χαρακτήρα που μετατρέπεται σε σύμβολο επανάστασης μέσα από τη βία και το χάος. Μια ερμηνεία που καθηλώνει, σε μια ταινία που προκαλεί ερωτήματα για τη σύγχρονη κοινωνία, την ψυχική υγεία και την ανάγκη για αποδοχή και δικαιοσύνη.', 96, 'All'),
(6, 1, 'Oppenheimer', 'Η συγκλονιστική ιστορία της δημιουργίας της ατομικής βόμβας.', 'Στην αρχαία Ρώμη, ένας ένδοξος στρατηγός προδίδεται και καταλήγει να παλεύει για τη ζωή του ως μονομάχος στην αρένα. Η δίψα του για εκδίκηση ενάντια στον διεφθαρμένο αυτοκράτορα τον οδηγεί σε μια πορεία δόξας που θα εμπνεύσει έναν ολόκληρο λαό. Μια ιστορία θάρρους, τιμής και ανδρείας που ζωντανεύει το μεγαλείο της ρωμαϊκής αυτοκρατορίας με μοναδικό τρόπο.', 180, '12+'),
(7, 1, 'Furiosa: A Mad Max Saga', 'Η ιστορία καταγωγής της Furiosa στον μετα-αποκαλυπτικό κόσμο.', 'Ένας απαγορευμένος έρωτας γεννιέται πάνω στο πιο πολυτελές πλοίο της εποχής του. Καθώς το αβύθιστο όνειρο συγκρούεται με την σκληρή πραγματικότητα του ωκεανού, οι πρωταγωνιστές παλεύουν όχι μόνο για την αγάπη τους αλλά και για την ίδια τους τη ζωή. Ένα διαχρονικό αριστούργημα που συνδυάζει το ιστορικό γεγονός με το δράμα, προκαλώντας δάκρυα και δέος σε κάθε θεατή.', 148, '15+'),
(8, 1, 'Joker: Folie à Deux', 'Η σκοτεινή συνέχεια με τον Arthur Fleck και την Harley Quinn.', 'Τι θα γινόταν αν ο κόσμος που γνωρίζετε ήταν μια ψευδαίσθηση; Ένας προγραμματιστής ανακαλύπτει την τρομακτική αλήθεια και εντάσσεται σε μια ομάδα επαναστατών για να απελευθερώσει την ανθρωπότητα από την ψηφιακή σκλαβιά. Μια ταινία-σταθμός που άλλαξε τον κινηματογράφο δράσης, εισάγοντας φιλοσοφικά ερωτήματα και πρωτοποριακές τεχνικές κινηματογράφησης που παραμένουν αξεπέραστες.', 138, '15+'),
(9, 1, 'Gladiator II', 'Η πολυαναμενόμενη επιστροφή στην αρένα της Ρωμαϊκής Αυτοκρατορίας.', 'Σπονδυλωτές ιστορίες του υποκόσμου διασταυρώνονται με αναπάντεχο τρόπο στους δρόμους του Λος Άντζελες. Επαγγελματίες δολοφόνοι, μποξέρ και γκάνγκστερ μπλέκονται σε μια σειρά από βίαια και ταυτόχρονα χιουμοριστικά περιστατικά. Με πανέξυπνους διαλόγους και μια μη γραμμική αφήγηση, η ταινία αυτή αποτελεί ένα από τα πιο επιδραστικά έργα του σύγχρονου κινηματογράφου.', 148, '15+');

-- --------------------------------------------------------

--
-- Δομή πίνακα για τον πίνακα `showtimes`
--

CREATE TABLE `showtimes` (
  `show_time_id` int(11) NOT NULL,
  `show_id` int(11) DEFAULT NULL,
  `show_date` date NOT NULL,
  `show_time` time NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Άδειασμα δεδομένων του πίνακα `showtimes`
--

INSERT INTO `showtimes` (`show_time_id`, `show_id`, `show_date`, `show_time`) VALUES
(1, 1, '2026-05-15', '18:00:00'),
(2, 1, '2026-05-16', '21:00:00'),
(3, 1, '2026-05-17', '20:00:00'),
(4, 1, '2026-05-18', '19:30:00'),
(5, 1, '2026-05-19', '22:30:00'),
(6, 2, '2026-05-15', '19:00:00'),
(7, 2, '2026-05-16', '22:00:00'),
(8, 2, '2026-05-17', '18:00:00'),
(9, 2, '2026-05-18', '21:15:00'),
(10, 2, '2026-05-20', '20:00:00'),
(11, 3, '2026-05-15', '17:00:00'),
(12, 3, '2026-05-17', '19:30:00'),
(13, 3, '2026-05-18', '21:45:00'),
(14, 3, '2026-05-20', '20:30:00'),
(15, 3, '2026-05-21', '22:45:00'),
(16, 4, '2026-05-16', '18:00:00'),
(17, 4, '2026-05-18', '20:00:00'),
(18, 4, '2026-05-19', '22:00:00'),
(19, 4, '2026-05-21', '19:15:00'),
(20, 4, '2026-05-22', '21:30:00'),
(21, 5, '2026-05-15', '20:15:00'),
(22, 5, '2026-05-17', '17:45:00'),
(23, 5, '2026-05-19', '19:00:00'),
(24, 5, '2026-05-21', '21:30:00'),
(25, 5, '2026-05-23', '22:00:00'),
(26, 6, '2026-05-16', '19:30:00'),
(27, 6, '2026-05-18', '22:30:00'),
(28, 6, '2026-05-20', '18:00:00'),
(29, 6, '2026-05-22', '20:00:00'),
(30, 6, '2026-05-24', '21:00:00'),
(31, 7, '2026-05-15', '22:15:00'),
(32, 7, '2026-05-17', '19:00:00'),
(33, 7, '2026-05-19', '21:15:00'),
(34, 7, '2026-05-21', '18:30:00'),
(35, 7, '2026-05-25', '20:45:00'),
(36, 8, '2026-05-16', '17:30:00'),
(37, 8, '2026-05-18', '19:45:00'),
(38, 8, '2026-05-20', '22:00:00'),
(39, 8, '2026-05-23', '18:00:00'),
(40, 8, '2026-05-26', '21:30:00'),
(41, 9, '2026-05-15', '18:30:00'),
(42, 9, '2026-05-17', '21:00:00'),
(43, 9, '2026-05-20', '19:15:00'),
(44, 9, '2026-05-22', '22:30:00'),
(45, 9, '2026-05-27', '20:00:00');

-- --------------------------------------------------------

--
-- Δομή πίνακα για τον πίνακα `theatres`
--

CREATE TABLE `theatres` (
  `theatre_id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `location` varchar(255) NOT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Άδειασμα δεδομένων του πίνακα `theatres`
--

INSERT INTO `theatres` (`theatre_id`, `name`, `location`, `description`) VALUES
(1, 'Εθνικό Θέατρο', 'Αθήνα', 'Το κεντρικό θέατρο της πόλης'),
(2, 'Θέατρο Τέχνης', 'Πλάκα', 'Ιστορικό θέατρο με κλασικές παραστάσεις');

-- --------------------------------------------------------

--
-- Δομή πίνακα για τον πίνακα `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `external_id` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Άδειασμα δεδομένων του πίνακα `users`
--

INSERT INTO `users` (`user_id`, `name`, `email`, `password`, `external_id`) VALUES
(1, 'Γιάννης', 'giannis@test.com', '$2b$10$EG.zZ2QzRbhYFwopIN7oQeai0QgIWLJ55SR.I9iGYZBTX2AjThMo6', NULL),
(2, 'Giannis', 'giannis@gmail.com', '$2b$10$GwZ6DJiPy4oiVao4FZw7W.DWILVFNl8WDXSUSBiZPdH1gfP5K0TPq', NULL);

--
-- Ευρετήρια για άχρηστους πίνακες
--

--
-- Ευρετήρια για πίνακα `reservations`
--
ALTER TABLE `reservations`
  ADD PRIMARY KEY (`reservation_id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `show_id` (`show_id`),
  ADD KEY `show_time_id` (`show_time_id`);

--
-- Ευρετήρια για πίνακα `shows`
--
ALTER TABLE `shows`
  ADD PRIMARY KEY (`show_id`),
  ADD KEY `theatre_id` (`theatre_id`);

--
-- Ευρετήρια για πίνακα `showtimes`
--
ALTER TABLE `showtimes`
  ADD PRIMARY KEY (`show_time_id`),
  ADD KEY `show_id` (`show_id`);

--
-- Ευρετήρια για πίνακα `theatres`
--
ALTER TABLE `theatres`
  ADD PRIMARY KEY (`theatre_id`);

--
-- Ευρετήρια για πίνακα `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT για άχρηστους πίνακες
--

--
-- AUTO_INCREMENT για πίνακα `reservations`
--
ALTER TABLE `reservations`
  MODIFY `reservation_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT για πίνακα `shows`
--
ALTER TABLE `shows`
  MODIFY `show_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT για πίνακα `showtimes`
--
ALTER TABLE `showtimes`
  MODIFY `show_time_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=46;

--
-- AUTO_INCREMENT για πίνακα `theatres`
--
ALTER TABLE `theatres`
  MODIFY `theatre_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT για πίνακα `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Περιορισμοί για άχρηστους πίνακες
--

--
-- Περιορισμοί για πίνακα `reservations`
--
ALTER TABLE `reservations`
  ADD CONSTRAINT `reservations_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`),
  ADD CONSTRAINT `reservations_ibfk_2` FOREIGN KEY (`show_id`) REFERENCES `shows` (`show_id`),
  ADD CONSTRAINT `reservations_ibfk_3` FOREIGN KEY (`show_time_id`) REFERENCES `showtimes` (`show_time_id`);

--
-- Περιορισμοί για πίνακα `shows`
--
ALTER TABLE `shows`
  ADD CONSTRAINT `shows_ibfk_1` FOREIGN KEY (`theatre_id`) REFERENCES `theatres` (`theatre_id`) ON DELETE CASCADE;

--
-- Περιορισμοί για πίνακα `showtimes`
--
ALTER TABLE `showtimes`
  ADD CONSTRAINT `showtimes_ibfk_1` FOREIGN KEY (`show_id`) REFERENCES `shows` (`show_id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
