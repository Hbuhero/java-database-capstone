-- Smart Clinic Management System - Database Init Script
-- Run this against MySQL to set up the `cms` database

CREATE DATABASE IF NOT EXISTS cms;
USE cms;

-- Admin table
CREATE TABLE IF NOT EXISTS admin (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'ADMIN'
);

-- Doctors table
CREATE TABLE IF NOT EXISTS doctors (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    specialty VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL
);

-- Doctor available times (ElementCollection)
CREATE TABLE IF NOT EXISTS doctor_available_times (
    doctor_id BIGINT NOT NULL,
    available_time VARCHAR(20) NOT NULL,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE
);

-- Patients table
CREATE TABLE IF NOT EXISTS patients (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address VARCHAR(255) NOT NULL
);

-- Appointments table
CREATE TABLE IF NOT EXISTS appointments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    doctor_id BIGINT NOT NULL,
    patient_id BIGINT NOT NULL,
    appointment_time DATETIME NOT NULL,
    status INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id),
    FOREIGN KEY (patient_id) REFERENCES patients(id)
);

-- =============================================
-- SEED DATA
-- =============================================

-- Admin user (password: admin123)
INSERT IGNORE INTO admin (username, password) VALUES ('admin', 'admin123');

-- Doctors
INSERT IGNORE INTO doctors (id, name, specialty, email, password, phone) VALUES
(1, 'Dr. James Carter',    'Cardiologist',     'james.carter@clinic.com',    'doctor123', '0712345678'),
(2, 'Dr. Sarah Nguyen',    'Dermatologist',    'sarah.nguyen@clinic.com',    'doctor123', '0723456789'),
(3, 'Dr. Michael Osei',    'Neurologist',      'michael.osei@clinic.com',    'doctor123', '0734567890'),
(4, 'Dr. Amina Yusuf',     'Pediatrician',     'amina.yusuf@clinic.com',     'doctor123', '0745678901'),
(5, 'Dr. David Njoroge',   'General Physician','david.njoroge@clinic.com',   'doctor123', '0756789012');

-- Doctor time slots
INSERT IGNORE INTO doctor_available_times (doctor_id, available_time) VALUES
(1,'08:00-09:00'),(1,'09:00-10:00'),(1,'10:00-11:00'),(1,'14:00-15:00'),
(2,'08:00-09:00'),(2,'11:00-12:00'),(2,'15:00-16:00'),
(3,'09:00-10:00'),(3,'10:00-11:00'),(3,'16:00-17:00'),
(4,'08:00-09:00'),(4,'09:00-10:00'),(4,'13:00-14:00'),(4,'14:00-15:00'),
(5,'08:00-09:00'),(5,'10:00-11:00'),(5,'14:00-15:00'),(5,'16:00-17:00');

-- Patients (5 sample records)
INSERT IGNORE INTO patients (id, name, email, password, phone, address) VALUES
(1, 'Alice Mwangi',    'alice@patient.com',   'pass1234', '0700000001', '123 Nairobi Lane'),
(2, 'Brian Kamau',     'brian@patient.com',   'pass1234', '0700000002', '456 Mombasa Rd'),
(3, 'Catherine Weru',  'cathy@patient.com',   'pass1234', '0700000003', '789 Thika Way'),
(4, 'Daniel Achieng',  'daniel@patient.com',  'pass1234', '0700000004', '321 Kisumu Ave'),
(5, 'Eva Njoki',       'eva@patient.com',     'pass1234', '0700000005', '654 Nakuru St');

-- Appointments (sample data)
INSERT IGNORE INTO appointments (id, doctor_id, patient_id, appointment_time, status) VALUES
(1, 1, 1, '2026-05-01 08:00:00', 0),
(2, 2, 2, '2026-05-01 11:00:00', 0),
(3, 3, 3, '2026-05-02 09:00:00', 1),
(4, 1, 4, '2026-05-02 09:00:00', 0),
(5, 4, 5, '2026-05-03 08:00:00', 0);

-- =============================================
-- STORED PROCEDURES
-- =============================================

DELIMITER //

DROP PROCEDURE IF EXISTS GetDailyAppointmentReportByDoctor //
CREATE PROCEDURE GetDailyAppointmentReportByDoctor()
BEGIN
    SELECT
        d.name AS doctor_name,
        DATE(a.appointment_time) AS appointment_date,
        COUNT(a.id) AS total_appointments
    FROM appointments a
    JOIN doctors d ON a.doctor_id = d.id
    GROUP BY d.id, appointment_date
    ORDER BY appointment_date DESC, total_appointments DESC;
END //

DROP PROCEDURE IF EXISTS GetDoctorWithMostPatientsByMonth //
CREATE PROCEDURE GetDoctorWithMostPatientsByMonth()
BEGIN
    SELECT
        d.name AS doctor_name,
        YEAR(a.appointment_time) AS year,
        MONTH(a.appointment_time) AS month,
        COUNT(DISTINCT a.patient_id) AS total_patients
    FROM appointments a
    JOIN doctors d ON a.doctor_id = d.id
    GROUP BY d.id, year, month
    ORDER BY year DESC, month DESC, total_patients DESC
    LIMIT 1;
END //

DROP PROCEDURE IF EXISTS GetDoctorWithMostPatientsByYear //
CREATE PROCEDURE GetDoctorWithMostPatientsByYear()
BEGIN
    SELECT
        d.name AS doctor_name,
        YEAR(a.appointment_time) AS year,
        COUNT(DISTINCT a.patient_id) AS total_patients
    FROM appointments a
    JOIN doctors d ON a.doctor_id = d.id
    GROUP BY d.id, year
    ORDER BY year DESC, total_patients DESC
    LIMIT 1;
END //

DELIMITER ;
