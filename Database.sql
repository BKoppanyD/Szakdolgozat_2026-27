CREATE DATABASE IF NOT EXISTS personal_trainers_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_hungarian_ci;

USE personal_trainers_db;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS services;
DROP TABLE IF EXISTS trainers_categories;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS trainers;
SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE trainers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    headline VARCHAR(100) NOT NULL,
    location VARCHAR(100) NOT NULL,
    gym_name VARCHAR(140) NOT NULL,
    experience_years TINYINT UNSIGNED NOT NULL,
    hourly_rate INT UNSIGNED NOT NULL,
    trainering_mode ENUM('szemelyes', 'online', 'hibrid') NOT NULL DEFAULT 'szemelyes',
    certification TEXT NOT NULL,
    rating DECIMAL(2,1) UNSIGNED NOT NULL DEFAULT 4.8,
    description TEXT NOT NULL,
    img_url VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_trainers_name (location),
    INDEX idx_trainers_mode (trainering_mode),
    INDEX idx_trainers_rate (hourly_rate),
    Index idx_trainers_rating (rating)
) ENGINE=InnoDB;

CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(80) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE trainers_categories (
    trainer_id INT NOT NULL,
    category_id INT NOT NULL,
    PRIMARY KEY (trainer_id, category_id),
    CONSTRAINT fk_tc_trainer FOREIGN KEY (trainer_id) REFERENCES trainers(id) ON DELETE CASCADE,
    CONSTRAINT fk_tc_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
) ENGINE=InnoDB;

cREATE TABLE services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    trainer_id INT NOT NULL,
    name VARCHAR(140) NOT NULL,
    description TEXT NOT NULL,
    duration_minutes SMALLINT UNSIGNED NOT NULL default 60,
    price INT UNSIGNED NOT NULL,
    CONSTRAINT fk_services_trainer FOREIGN KEY (trainer_id) REFERENCES trainers(id) ON DELETE CASCADE
) ENGINE=InnoDB;

iNSERT INTO categories (name) VALUES
('Erőnléti edzés'),
('Funkcionális tréning'),
('Testépítés'),
('Fogyés és életmód váltás'),
('Rehabilitácios és gerinctréning'),
('Állóképesség és futás'),
('CrossFit és HIIT'),
('Mobilitás és jóga'),
('Sportág-specifiikus felkészítés'),
('Kismama és szülés utáni edzés');

INSERT INTO trainers (name, headline, location, gym_name, experience_years, hourly_rate, trainering_mode, certification, rating, description, img_url) VALUES
('Kovács Péter', 'Erőnléti edző és erőemelő specialista', 'Budapest', 'IronForge Gym - XIII. kerület', 9, 13500, 'hibrid', 'IWI Személyi Edző', 4.9, 'Kilenc éve foglalkozom erőnléti felkészítéssel és testkompozíció-átalakítással Budapesten. Munkámban a mérhető erőfejlődés és tiszta technikai végrehajjtást ötvözöm.', 'https://randomuser.me/api/portraits/men/11.jpg'),
('Szabó Eszter', 'Funkcionális tréner és gerinc-rehabilitációs szakember', 'Győr', 'Balance Mozgásstúdió Győr', 7, 11000, 'hibrid', 'TF Humánkineziológus, Almásy Mozgásakadémia Gerinctréner, FMS Level 2', 5.0, 'Győrben segítek ülőmunkát végzőknek és sportsérülésből felépülőknek visszanyerni a fájdalommentes mozgást.', 'https://randomuser.me/api/portraits/women/12.jpg'),
('Nagy Bence', 'Testépítő edző és táplálkozási tanácsadó', 'Debrecen', 'Peak Fitness Debrecen', 8, 10500, 'hibrid', 'Fitness Akadémia Testépítés-Fitness Edző, Sporttáplálkozási Szaktanácsadó', 4.8, 'Kezdő és haladó vendégeimet támogatom tudatos izomtömeg-növelésben és fenntartható szálkásításban.', 'https://randomuser.me/api/portraits/men/14.jpg'),
('Tóth Anna', 'Állóképességi edző, HIIT és futófelkészítő', 'Budapest', 'Pulse Athletic Club – XI. kerület', 6, 12500, 'szemelyes', 'IWI Funkcionális Tréner, Atlétika Szakedző, TRX STC', 4.9, 'Dinamikus köredzésekkel és tudatos futófelkészítéssel fejlesztem vendégeim állóképességét és zsírégető kapacitását.', 'https://randomuser.me/api/portraits/women/16.jpg');

INSERT INTO trainer_categories (trainer_id, category_id) VALUES
(1, 1), (1, 3),
(2, 2), (2, 5),
(3, 3), (3, 4),
(4, 2), (4, 4), (4,6);

INSERT INTO services (trainer_id, name, description, duration_minutes, price) VALUES
(1, 'Egyéni erőnléti személyi edzés', 'Személyre szabott szabad súlyos edzésprogram és pontos technikai felügyelet.', 60, 13500),
(1, 'Erőemelő alapozás (SBD blokk)', 'Guggolás, fekvenyomás és felhúzás biomechanikai elemzése és periodizálása.', 75, 17000),
(2, 'Funkcionális egyéni tréning', 'Kettlebell, TRX és saját testsúlyos gyakorlatok a mindennapi teljesítményért.', 60, 11000),
(2, 'FMS mozgásminta-szűrés és korrekció', 'Ízületi stabilitás és mobilitás felmérése, célzott korrekciós protokollal.', 60, 12500),
(3, 'Hipertrófia személyi edzés', 'Célzott izomtömeg-növelő és arányfejlesztő edzés gép- és szabad súlyokkal.', 60, 10500),
(3, 'Testkompozíció- és makrótervezés', 'Testösszetétel-mérés és fenntartható fehérje-/kalóriakeret kialakítása.', 60, 13500),
(4, 'Futótechnika-elemzés és erősítés', 'Lépésfrekvencia-optimalizálás és futóspecifikus izomegyensúly-fejlesztés.', 60, 12500),
(4, 'Magas intenzitású HIIT edzés', 'Dinamikus, teljes testet átmozgató metabolikus kondicionáló óra.', 60, 12500);