// header.js

function renderHeader() {
  const headerDiv = document.getElementById("header");
  if (!headerDiv) return;

  // On root page — just show logo, clear session role
  if (window.location.pathname === "/" || window.location.pathname.endsWith("/index.html")) {
    localStorage.removeItem("userRole");
    headerDiv.innerHTML = `
      <header class="header">
        <div class="logo-section">
          <img src="assets/images/logo/logo.png" alt="Smart Clinic Logo" class="logo-img">
          <span class="logo-title">Smart Clinic</span>
        </div>
      </header>`;
    return;
  }

  const role  = localStorage.getItem("userRole");
  const token = localStorage.getItem("token");

  // Guard: require token for privileged roles
  if ((role === "loggedPatient" || role === "admin" || role === "doctor") && !token) {
    localStorage.removeItem("userRole");
    alert("Session expired or invalid login. Please log in again.");
    window.location.href = "/";
    return;
  }

  const logoSrc = window.location.pathname.includes("/pages/")
    ? "../assets/images/logo/logo.png"
    : "assets/images/logo/logo.png";

  let headerContent = `
    <header class="header">
      <div class="logo-section">
        <img src="${logoSrc}" alt="Smart Clinic Logo" class="logo-img">
        <span class="logo-title">Smart Clinic</span>
      </div>
      <nav>`;

  if (role === "admin") {
    headerContent += `
      <button id="addDocBtn" class="adminBtn" onclick="openModal('addDoctor')">➕ Add Doctor</button>
      <a href="#" onclick="logout()">Logout</a>`;
  } else if (role === "doctor") {
    headerContent += `
      <button class="adminBtn" onclick="selectRole('doctor')">🏠 Home</button>
      <a href="#" onclick="logout()">Logout</a>`;
  } else if (role === "patient") {
    headerContent += `
      <button id="patientLogin"  class="adminBtn">Login</button>
      <button id="patientSignup" class="adminBtn">Sign Up</button>`;
  } else if (role === "loggedPatient") {
    headerContent += `
      <button id="home" class="adminBtn" onclick="window.location.href='/pages/loggedPatientDashboard.html'">🏠 Home</button>
      <button id="patientAppointments" class="adminBtn" onclick="window.location.href='/pages/patientAppointments.html'">📅 Appointments</button>
      <a href="#" onclick="logoutPatient()">Logout</a>`;
  }

  headerContent += `</nav></header>`;
  headerDiv.innerHTML = headerContent;
  attachHeaderButtonListeners();
}

function attachHeaderButtonListeners() {
  const loginBtn  = document.getElementById("patientLogin");
  const signupBtn = document.getElementById("patientSignup");
  if (loginBtn)  loginBtn.addEventListener("click",  () => openModal("patientLogin"));
  if (signupBtn) signupBtn.addEventListener("click", () => openModal("patientSignup"));
}

function logout() {
  localStorage.removeItem("userRole");
  localStorage.removeItem("token");
  window.location.href = "/";
}

function logoutPatient() {
  localStorage.removeItem("token");
  localStorage.removeItem("userRole");
  window.location.href = "/pages/patientDashboard.html";
}

function closeModal() {
  const modal = document.getElementById("modal");
  if (modal) modal.style.display = "none";
}

renderHeader();
