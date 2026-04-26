// doctorCard.js
import { showBookingOverlay } from "../loggedPatient.js";
import { deleteDoctor }        from "../services/doctorServices.js";
import { getPatientData }      from "../services/patientServices.js";

/**
 * Creates and returns a styled DOM card element for a single doctor.
 * Behaviour differs per role (admin / patient / loggedPatient).
 */
export function createDoctorCard(doctor) {
  const card = document.createElement("div");
  card.classList.add("doctor-card");

  const role = localStorage.getItem("userRole") || "patient";

  // --- times list ---
  const timesHTML = (doctor.availableTimes || [])
    .map(t => `<span class="time-badge">${t}</span>`)
    .join("");

  // --- info section ---
  const infoDiv = document.createElement("div");
  infoDiv.classList.add("doctor-info");
  infoDiv.innerHTML = `
    <div class="doctor-avatar">👨‍⚕️</div>
    <h3>${doctor.name}</h3>
    <p class="doctor-specialty">🩺 ${doctor.specialty}</p>
    <p class="doctor-email">✉️ ${doctor.email}</p>
    <p class="doctor-phone">📞 ${doctor.phone || ""}</p>
    <div class="times-label">Available Slots:</div>
    <div class="times-container">${timesHTML || "<em>No slots listed</em>"}</div>
  `;

  // --- action button ---
  const actionsDiv = document.createElement("div");
  actionsDiv.classList.add("card-actions");

  if (role === "admin") {
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️ Remove Doctor";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", async () => {
      if (!confirm(`Remove Dr. ${doctor.name}?`)) return;
      const token = localStorage.getItem("token");
      const result = await deleteDoctor(doctor.id, token);
      if (result.ok) {
        card.style.animation = "fadeOut 0.3s ease forwards";
        setTimeout(() => card.remove(), 300);
      } else {
        alert("Failed to remove doctor. Please try again.");
      }
    });
    actionsDiv.appendChild(deleteBtn);
  } else if (role === "loggedPatient") {
    const bookBtn = document.createElement("button");
    bookBtn.textContent = "📅 Book Appointment";
    bookBtn.classList.add("book-btn");
    bookBtn.addEventListener("click", async (e) => {
      const token = localStorage.getItem("token");
      if (!token) {
        window.location.href = "/";
        return;
      }
      const patientData = await getPatientData(token);
      if (!patientData) {
        alert("Could not fetch patient details. Please log in again.");
        return;
      }
      showBookingOverlay(e, doctor, patientData);
    });

    actionsDiv.appendChild(bookBtn);
  } else {
    // patient (not logged in)
    const bookBtn = document.createElement("button");
    bookBtn.textContent = "📅 Book Appointment";
    bookBtn.classList.add("book-btn");
    bookBtn.addEventListener("click", () => {
      alert("Please log in or sign up to book an appointment.");
    });
    actionsDiv.appendChild(bookBtn);
  }

  card.appendChild(infoDiv);
  card.appendChild(actionsDiv);
  return card;
}
