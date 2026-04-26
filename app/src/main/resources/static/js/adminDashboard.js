// adminDashboard.js
import { getDoctors, filterDoctors, saveDoctor } from "./services/doctorServices.js";
import { createDoctorCard } from "./components/doctorCard.js";
import { openModal } from "./components/modals.js";

// ── Bind "Add Doctor" button ──────────────────────────────────
const addDoctorBtn = document.getElementById("addDoctorBtn");
if (addDoctorBtn) {
  addDoctorBtn.addEventListener("click", () => openModal("addDoctor"));
}

// ── Initial Load ──────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  loadDoctorCards();
  attachFilterListeners();
});

// ── Load all doctors ──────────────────────────────────────────
async function loadDoctorCards() {
  try {
    const doctors = await getDoctors();
    renderDoctorCards(doctors);
  } catch (error) {
    console.error("Failed to load doctors:", error);
  }
}

// ── Render helpers ────────────────────────────────────────────
function renderDoctorCards(doctors) {
  const contentDiv = document.getElementById("content");
  contentDiv.innerHTML = "";

  if (!doctors || doctors.length === 0) {
    contentDiv.innerHTML = `
      <div class="empty-state">
        <span>🏥</span>
        No doctors found. Use the <strong>Add Doctor</strong> button to get started.
      </div>`;
    return;
  }

  doctors.forEach(doctor => {
    const card = createDoctorCard(doctor);
    contentDiv.appendChild(card);
  });
}

// ── Filter listeners ──────────────────────────────────────────
function attachFilterListeners() {
  const searchBar       = document.getElementById("searchBar");
  const timeFilter      = document.getElementById("timeFilter");
  const specialityFilter = document.getElementById("specialityFilter");

  if (searchBar)        searchBar.addEventListener("input",  filterDoctorsOnChange);
  if (timeFilter)       timeFilter.addEventListener("change", filterDoctorsOnChange);
  if (specialityFilter) specialityFilter.addEventListener("change", filterDoctorsOnChange);
}

async function filterDoctorsOnChange() {
  const name      = document.getElementById("searchBar")?.value.trim()       || null;
  const time      = document.getElementById("timeFilter")?.value             || null;
  const specialty = document.getElementById("specialityFilter")?.value       || null;

  try {
    const response = await filterDoctors(
      name      || "null",
      time      || "null",
      specialty || "null"
    );
    const doctors = response.doctors || [];

    if (doctors.length > 0) {
      renderDoctorCards(doctors);
    } else {
      const contentDiv = document.getElementById("content");
      contentDiv.innerHTML = `
        <div class="empty-state">
          <span>🔍</span>
          No doctors found with the given filters.
        </div>`;
    }
  } catch (error) {
    console.error("Filter error:", error);
    alert("❌ An error occurred while filtering doctors.");
  }
}

// ── Add Doctor form handler (called from modals.js) ───────────
window.adminAddDoctor = async function () {
  const name      = document.getElementById("doctorName")?.value.trim();
  const email     = document.getElementById("doctorEmail")?.value.trim();
  const phone     = document.getElementById("doctorPhone")?.value.trim();
  const password  = document.getElementById("doctorPassword")?.value;
  const specialty = document.getElementById("specialization")?.value;
  const checkboxes = document.querySelectorAll("input[name='availability']:checked");
  const availableTimes = Array.from(checkboxes).map(cb => cb.value);

  if (!name || !email || !phone || !password || !specialty) {
    alert("Please fill in all required fields.");
    return;
  }

  const token = localStorage.getItem("token");
  if (!token) {
    alert("You must be logged in as admin to add a doctor.");
    return;
  }

  const doctor = { name, email, phone, password, specialty, availableTimes };

  const { success, message } = await saveDoctor(doctor, token);

  if (success) {
    alert("✅ Doctor added successfully!");
    document.getElementById("modal").style.display = "none";
    window.location.reload();
  } else {
    alert("❌ Failed to add doctor: " + message);
  }
};
