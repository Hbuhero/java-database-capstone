// doctorServices.js
import { DOCTOR_ENDPOINT } from "../config/config.js";

export async function getDoctors() {
  try {
    const response = await fetch(DOCTOR_ENDPOINT);
    const data = await response.json();
    return data.doctors || [];
  } catch (error) {
    console.error("Error :: getDoctors ::", error);
    return [];
  }
}

export async function deleteDoctor(doctorId, token) {
  try {
    const response = await fetch(`${DOCTOR_ENDPOINT}/${doctorId}/${token}`, {
      method: "DELETE"
    });
    const data = await response.json();
    return { ok: response.ok, message: data.message || "Something went wrong" };
  } catch (error) {
    console.error("Error :: deleteDoctor ::", error);
    return { ok: false, message: "Network error. Please try again." };
  }
}

export async function saveDoctor(doctor, token) {
  try {
    const response = await fetch(`${DOCTOR_ENDPOINT}/${token}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(doctor)
    });
    const data = await response.json();
    return { success: response.ok, message: data.message || "Something went wrong" };
  } catch (error) {
    console.error("Error :: saveDoctor ::", error);
    return { success: false, message: "Network error. Please try again." };
  }
}

export async function filterDoctors(name, time, specialty) {
  try {
    const n = name || "null";
    const t = time || "null";
    const s = specialty || "null";
    const response = await fetch(`${DOCTOR_ENDPOINT}/filter/${n}/${t}/${s}`);
    if (response.ok) return await response.json();
    console.error("filterDoctors failed:", response.statusText);
    return { doctors: [] };
  } catch (error) {
    console.error("Error :: filterDoctors ::", error);
    return { doctors: [] };
  }
}
