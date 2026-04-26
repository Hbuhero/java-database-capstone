// config.js — API base URL for all fetch calls
// api.path=/ in application.properties, so routes are at root: /doctor, /appointment, etc.
export const API_BASE_URL = "http://localhost:8080";

// Individual endpoint constants
export const DOCTOR_ENDPOINT      = `${API_BASE_URL}/doctor`;
export const PATIENT_ENDPOINT     = `${API_BASE_URL}/patient`;
export const APPOINTMENT_ENDPOINT = `${API_BASE_URL}/appointment`;
export const PRESCRIPTION_ENDPOINT = `${API_BASE_URL}/prescription`;
export const ADMIN_ENDPOINT       = `${API_BASE_URL}/admin`;
