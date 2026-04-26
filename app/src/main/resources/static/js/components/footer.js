// footer.js

function renderFooter() {
  const footerDiv = document.getElementById("footer");
  if (!footerDiv) return;

  footerDiv.innerHTML = `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-logo">
          <img src="assets/images/logo/logo.png" alt="Smart Clinic Logo" onerror="this.style.display='none'">
          <span class="logo-title" style="font-size:18px;">Smart Clinic</span>
          <p>© ${new Date().getFullYear()} Smart Clinic CMS. All Rights Reserved.</p>
        </div>
        <div class="footer-links">
          <div class="footer-column">
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
          </div>
          <div class="footer-column">
            <h4>Support</h4>
            <a href="#">Account</a>
            <a href="#">Help Center</a>
            <a href="#">Contact Us</a>
          </div>
          <div class="footer-column">
            <h4>Legal</h4>
            <a href="#">Terms &amp; Conditions</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Licensing</a>
          </div>
        </div>
      </div>
    </footer>`;
}

renderFooter();
