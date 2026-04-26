// patientServices.js
import { PATIENT_ENDPOINT } from "../config/config.js";

// Register new patient
export async function patientSignup(data) {
  try {
    const response = await fetch(PATIENT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message);
    return { success: true, message: result.message };
  } catch (error) {
    console.error("Error :: patientSignup ::", error);
    return { success: false, message: error.message };
  }
}

// Login patient — returns raw Response so caller can check .ok
export async function patientLogin(data) {
  return await fetch(`${PATIENT_ENDPOINT}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
}

// Get patient profile from token — used before booking
export async function getPatientData(token) {
  try {
    const response = await fetch(`${PATIENT_ENDPOINT}/${token}`);
    if (!response.ok) return null;
    const data = await response.json();
    return data.patient || null;
  } catch (error) {
    console.error("Error :: getPatientData ::", error);
    return null;
  }
}

// Get patient's appointments  — backend: GET /patient/appointments/{patientId}/{token}/{role}
export async function getPatientAppointments(patientId, token, role) {
  try {
    const response = await fetch(`${PATIENT_ENDPOINT}/appointments/${patientId}/${token}/${role}`);
    if (!response.ok) return null;
    const data = await response.json();
    return data.appointments || [];
  } catch (error) {
    console.error("Error :: getPatientAppointments ::", error);
    return null;
  }
}

// Filter patient appointments — backend: GET /patient/filter/{patientId}/{condition}/{name}/{token}
export async function filterAppointments(condition, name, token) {
  try {
    // Retrieve patientId stored at login time
    const patientId = localStorage.getItem("patientId");
    if (!patientId) return { appointments: [] };

    const c = condition || "null";
    const n = name      || "null";

    const response = await fetch(`${PATIENT_ENDPOINT}/filter/${patientId}/${c}/${n}/${token}`);
    if (response.ok) return await response.json();
    console.error("filterAppointments failed:", response.statusText);
    return { appointments: [] };
  } catch (error) {
    console.error("Error :: filterAppointments ::", error);
    return { appointments: [] };
  }
}

export const patientServices = {
  patientSignup,
  patientLogin,
  getPatientData,
  getPatientAppointments,
  filterAppointments
}