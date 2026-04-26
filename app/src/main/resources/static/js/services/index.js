// services/index.js — Admin & Doctor login handlers
import { openModal } from "../components/modals.js";
import { ADMIN_ENDPOINT, DOCTOR_ENDPOINT } from "../config/config.js";

function initLoginButtons() {
    console.log("initLoginButtons executing");
    const adminLoginBtn  = document.getElementById("adminLogin");
    const adminCard      = document.getElementById("adminCard");
    const doctorLoginBtn = document.getElementById("doctorLogin");
    const doctorCard     = document.getElementById("doctorCard");
    const patientBtn     = document.getElementById("patientBtn");
    const patientCard    = document.getElementById("patientCard");

    // Admin Handlers
    const handleAdminClick = () => {
        console.log("Admin clicked");
        openModal("adminLogin");
    };
    if (adminLoginBtn) adminLoginBtn.addEventListener("click", handleAdminClick);
    if (adminCard) adminCard.addEventListener("click", handleAdminClick);

    // Doctor Handlers
    const handleDoctorClick = () => {
        console.log("Doctor clicked");
        openModal("doctorLogin");
    };
    if (doctorLoginBtn) doctorLoginBtn.addEventListener("click", handleDoctorClick);
    if (doctorCard) doctorCard.addEventListener("click", handleDoctorClick);

    // Patient Handlers
    const handlePatientClick = (e) => {
        // Prevent inline onclick from firing if it exists
        e.preventDefault();
        e.stopPropagation();
        console.log("Patient clicked");
        setRole("patient");
        window.location.href = "/pages/patientDashboard.html";
    };
    if (patientBtn) patientBtn.addEventListener("click", handlePatientClick);
    if (patientCard) patientCard.addEventListener("click", handlePatientClick);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLoginButtons);
} else {
    initLoginButtons();
}

// ── Admin Login ──────────────────────────────────────────────
window.adminLoginHandler = async function () {
  try {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    if (!username || !password) { alert("Please enter username and password."); return; }

    const response = await fetch(`${ADMIN_ENDPOINT}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    if (response.ok) {
      const result = await response.json();
      localStorage.setItem("token", result.token);
      setRole("admin");
      window.location.href = `/adminDashboard/${result.token}`;
    } else {
      alert("❌ Invalid admin credentials. Please try again.");
    }
  } catch (error) {
    console.error("Error :: adminLoginHandler ::", error);
    alert("❌ An error occurred during login. Please try again.");
  }
};

// ── Doctor Login ─────────────────────────────────────────────
window.doctorLoginHandler = async function () {
  try {
    const email    = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    if (!email || !password) { alert("Please enter email and password."); return; }

    const response = await fetch(`${DOCTOR_ENDPOINT}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    if (response.ok) {
      const result = await response.json();
      localStorage.setItem("token",    result.token);
      localStorage.setItem("doctorId", result.doctorId);
      setRole("doctor");
      window.location.href = `/doctorDashboard/${result.token}`;
    } else {
      alert("❌ Invalid doctor credentials. Please try again.");
    }
  } catch (error) {
    console.error("Error :: doctorLoginHandler ::", error);
    alert("❌ An error occurred during login. Please try again.");
  }
};
