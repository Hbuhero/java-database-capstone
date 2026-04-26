// appointmentRecordService.js
import { APPOINTMENT_ENDPOINT, API_BASE_URL } from "../config/config.js";

// Doctor dashboard: GET /appointment/{doctorId}/{date}/{patientName}/{token}
export async function getAllAppointments(doctorId, date, patientName, token) {
  const name = patientName || "null";
  const response = await fetch(`${APPOINTMENT_ENDPOINT}/${doctorId}/${date}/${name}/${token}`);
  if (!response.ok) throw new Error("Failed to fetch appointments");
  return await response.json();
}

// Patient view their own appointment record
export async function getAppointmentRecord() {
  try {
    const token     = localStorage.getItem("token");
    const patientId = localStorage.getItem("patientId");
    if (!token || !patientId) return [];
    const response = await fetch(`${API_BASE_URL}/patient/appointments/${patientId}/${token}/patient`);
    if (!response.ok) return [];
    const data = await response.json();
    return data.appointments || [];
  } catch (error) {
    console.error("Error :: getAppointmentRecord ::", error);
    return [];
  }
}

// Book appointment — POST /appointment/{token}
export async function bookAppointment(appointment, token) {
  try {
    const response = await fetch(`${APPOINTMENT_ENDPOINT}/${token}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(appointment)
    });
    const data = await response.json();
    return { success: response.ok, message: data.message || "Something went wrong" };
  } catch (error) {
    console.error("Error :: bookAppointment ::", error);
    return { success: false, message: "Network error. Please try again later." };
  }
}

// Update appointment — PUT /appointment/{token}
export async function updateAppointment(appointment, token) {
  try {
    const response = await fetch(`${APPOINTMENT_ENDPOINT}/${token}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(appointment)
    });
    const data = await response.json();
    return { success: response.ok, message: data.message || "Something went wrong" };
  } catch (error) {
    console.error("Error :: updateAppointment ::", error);
    return { success: false, message: "Network error. Please try again later." };
  }
}

// Cancel appointment — DELETE /appointment/{id}/{token}
export async function cancelAppointment(appointmentId, token) {
  try {
    const response = await fetch(`${APPOINTMENT_ENDPOINT}/${appointmentId}/${token}`, {
      method: "DELETE"
    });
    const data = await response.json();
    return { success: response.ok, message: data.message || "Something went wrong" };
  } catch (error) {
    console.error("Error :: cancelAppointment ::", error);
    return { success: false, message: "Network error. Please try again later." };
  }
}
