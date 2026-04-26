// doctorDashboard.js
import { getAllAppointments } from "./services/appointmentRecordService.js";
import { createPatientRow }   from "./components/patientRows.js";

const tableBody = document.getElementById("patientTableBody");

// Format today's date as YYYY-MM-DD
const today = new Date();
let selectedDate = today.toISOString().split("T")[0];

const token     = localStorage.getItem("token");
const doctorId  = localStorage.getItem("doctorId");
let   patientName = "null";

// ── Search by patient name ───────────────────────────────────
const searchBar = document.getElementById("patientSearchBar");
if (searchBar) {
  searchBar.addEventListener("input", () => {
    const val = searchBar.value.trim();
    patientName = val.length > 0 ? val : "null";
    loadAppointments();
  });
}

// ── Date filter ──────────────────────────────────────────────
const dateInput = document.getElementById("dateFilter");
if (dateInput) {
  dateInput.value = selectedDate; // pre-fill with today
  dateInput.addEventListener("change", () => {
    selectedDate = dateInput.value;
    loadAppointments();
  });
}

// ── Load appointments ────────────────────────────────────────
async function loadAppointments() {
  try {
    const data = await getAllAppointments(doctorId, selectedDate, patientName, token);
    const appointments = data.appointments || [];

    tableBody.innerHTML = "";

    if (appointments.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align:center;padding:32px;color:#64748b;">
            📅 No appointments found for this date.
          </td>
        </tr>`;
      return;
    }

    appointments.forEach(appointment => {
      const patient = {
        id:    appointment.patientId,
        name:  appointment.patientName,
        phone: appointment.patientPhone,
        email: appointment.patientEmail
      };
      const row = createPatientRow(patient, appointment.id, doctorId);
      tableBody.appendChild(row);
    });

  } catch (error) {
    console.error("Error loading appointments:", error);
    tableBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align:center;padding:32px;color:#f43f5e;">
          ❌ Error loading appointments. Try again later.
        </td>
      </tr>`;
  }
}

// ── Init ─────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderContent();
  loadAppointments();
});
