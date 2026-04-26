// prescriptionServices.js
import { PRESCRIPTION_ENDPOINT } from '../config/config.js';

// POST /prescription/{token}
export async function savePrescription(prescription, token) {
  try {
    const response = await fetch(`${PRESCRIPTION_ENDPOINT}/${token}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(prescription)
    });
    const result = await response.json();
    return { success: response.ok, message: result.message };
  } catch (error) {
    console.error("Error :: savePrescription ::", error);
    return { success: false, message: error.message || "Network error" };
  }
}

// GET /prescription/{appointmentId}/{token}
export async function getPrescription(appointmentId, token) {
  try {
    const response = await fetch(`${PRESCRIPTION_ENDPOINT}/${appointmentId}/${token}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" }
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Unable to fetch prescription");
    }
    return await response.json();
  } catch (error) {
    console.error("Error :: getPrescription ::", error);
    throw error;
  }
}
