# Smart Clinic System - Schema Design

## MySQL Database Design

### Table: patients

-   id: BIGINT, Primary Key, Auto Increment
-   email: VARCHAR(255), NOT NULL, UNIQUE
-   password: VARCHAR(255), NOT NULL
-   full_name: VARCHAR(255), NOT NULL
-   phone: VARCHAR(20), UNIQUE
-   date_of_birth: DATE, NOT NULL
-   created_at: TIMESTAMP, DEFAULT CURRENT_TIMESTAMP

-- Email uniqueness prevents duplicate accounts. -- Phone is optional
but unique if provided.

------------------------------------------------------------------------

### Table: doctors

-   id: BIGINT, Primary Key, Auto Increment
-   full_name: VARCHAR(255), NOT NULL
-   specialization: VARCHAR(255), NOT NULL
-   contact_email: VARCHAR(255), UNIQUE
-   is_active: BOOLEAN, DEFAULT TRUE

-- is_active supports soft deletion instead of hard delete.

------------------------------------------------------------------------

### Table: appointments

-   id: BIGINT, Primary Key, Auto Increment
-   doctor_id: BIGINT, Foreign Key → doctors(id), NOT NULL
-   patient_id: BIGINT, Foreign Key → patients(id), NOT NULL
-   appointment_time: DATETIME, NOT NULL
-   status: ENUM('SCHEDULED','COMPLETED','CANCELLED'), DEFAULT
    'SCHEDULED'
-   created_at: TIMESTAMP, DEFAULT CURRENT_TIMESTAMP

-- Prevent overlapping appointments should be enforced at application
level or via unique composite index (doctor_id + appointment_time). --
ON DELETE RESTRICT ensures history is preserved (patients/doctors cannot
be deleted if appointments exist).

------------------------------------------------------------------------

### Table: admin

-   id: BIGINT, Primary Key, Auto Increment
-   username: VARCHAR(100), NOT NULL, UNIQUE
-   password: VARCHAR(255), NOT NULL
-   role: VARCHAR(50), DEFAULT 'ADMIN'

-- Admin authentication table.

------------------------------------------------------------------------

### Table: payments

-   id: BIGINT, Primary Key, Auto Increment
-   appointment_id: BIGINT, Foreign Key → appointments(id), NOT NULL
-   amount: DECIMAL(10,2), NOT NULL
-   status: ENUM('PENDING','PAID','FAILED'), DEFAULT 'PENDING'
-   paid_at: DATETIME

-- Payment tied strictly to appointment to maintain traceability.

------------------------------------------------------------------------

## MongoDB Collection Design

### Collection: prescriptions

``` json
{
  "_id": "ObjectId('64abc123456')",
  "appointmentId": 101,
  "patient": {
    "id": 1,
    "name": "John Doe",
    "age": 30
  },
  "doctor": {
    "id": 2,
    "name": "Dr. Smith",
    "specialization": "Cardiology"
  },
  "medications": [
    {
      "name": "Drug A",
      "dosage": "2x daily",
      "duration_days": 5,
      "instructions": "After meals"
    },
    {
      "name": "Drug B",
      "dosage": "1x daily",
      "duration_days": 10
    }
  ],
  "notes": "Patient should rest and avoid stress.",
  "tags": ["cardiology", "follow-up"],
  "metadata": {
    "createdBy": "doctor",
    "version": 1
  },
  "createdAt": "2026-04-24T10:00:00Z"
}
```

-- Embedded patient and doctor snapshots avoid expensive joins and
preserve historical accuracy even if relational data changes. --
medications array supports flexible and varying prescription sizes. --
metadata allows schema evolution without breaking structure.

### Design Considerations:

-   MongoDB stores flexible, evolving medical data such as prescriptions
    and notes.
-   Full patient/doctor embedding is chosen for read efficiency and
    historical consistency.
-   Schema evolution is supported via metadata and optional fields.
-   If chat/messages were added, a similar document could include
    sender, receiver, timestamps, and message content.
