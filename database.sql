-- Database Setup for University Summaries Platform
-- PHPMyAdmin or MySQL CLI compatible

CREATE DATABASE IF NOT EXISTS qbook_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE qbook_db;

-- 1. Users Table (Admin & Publishers)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'publisher') DEFAULT 'publisher',
    status ENUM('active', 'frozen') DEFAULT 'active',
    require_approval BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Years Table (e.g., First Year, Second Year)
CREATE TABLE IF NOT EXISTS years (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Semesters Table
CREATE TABLE IF NOT EXISTS semesters (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Courses Table
CREATE TABLE IF NOT EXISTS courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    year_id INT NOT NULL,
    semester_id INT NOT NULL,
    description TEXT,
    status ENUM('pending', 'approved') DEFAULT 'approved',
    publisher_id INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (year_id) REFERENCES years(id) ON DELETE CASCADE,
    FOREIGN KEY (semester_id) REFERENCES semesters(id) ON DELETE CASCADE,
    FOREIGN KEY (publisher_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 5. Chapters Table (الشباتر)
CREATE TABLE IF NOT EXISTS chapters (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    name VARCHAR(150) NOT NULL,
    status ENUM('pending', 'approved') DEFAULT 'approved',
    publisher_id INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    FOREIGN KEY (publisher_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 6. Files Table (Summaries and Exams)
CREATE TABLE IF NOT EXISTS files (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    chapter_id INT NULL, -- Nullable because exams might not belong to a specific chapter
    type ENUM('summary', 'exam') NOT NULL DEFAULT 'summary',
    title VARCHAR(200) NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    original_filename VARCHAR(255) NULL,  -- Human-readable name restored on download
    publisher_id INT NOT NULL,
    downloads INT DEFAULT 0,
    status ENUM('pending', 'approved') DEFAULT 'approved',
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE SET NULL,
    FOREIGN KEY (publisher_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 7. Analytics Table (For Admin Dashboard)
CREATE TABLE IF NOT EXISTS analytics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    action VARCHAR(50) NOT NULL, -- e.g., 'page_view', 'file_download'
    entity_id INT NULL, -- e.g., course_id or file_id
    visitor_ip VARCHAR(45) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. Honors Table (Hall of Fame)
CREATE TABLE IF NOT EXISTS honors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    major VARCHAR(150) NOT NULL,
    rank_value INT NOT NULL DEFAULT 3, -- 1=Gold, 2=Silver, 3=Bronze
    image_path VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- 9. Lectures Table (Video / Drive links — separate from files)
CREATE TABLE IF NOT EXISTS lectures (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    lecture_name VARCHAR(200) NOT NULL,
    doctor_name VARCHAR(150) NOT NULL DEFAULT '',
    link VARCHAR(500) NOT NULL,
    status ENUM('pending', 'approved') DEFAULT 'approved',
    publisher_id INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    FOREIGN KEY (publisher_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 10. Academic Calendar Events Table
CREATE TABLE IF NOT EXISTS calendar_events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_name VARCHAR(200) NOT NULL,
    event_date DATE NOT NULL,
    is_countdown BOOLEAN DEFAULT TRUE,
    file_path VARCHAR(255) NULL,
    original_filename VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 11. Sessions Table (for serverless / Vercel deployment)
CREATE TABLE IF NOT EXISTS sessions (
    id VARCHAR(64) PRIMARY KEY,
    data LONGTEXT NOT NULL,
    expires DATETIME NOT NULL,
    INDEX idx_expires (expires)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Migration helper (run once on existing installs):
-- ALTER TABLE files ADD COLUMN original_filename VARCHAR(255) NULL AFTER file_path;

