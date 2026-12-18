document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const loginMessage = document.getElementById("loginMessage");

  if (!loginForm) return;

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (loginMessage) {
      loginMessage.textContent =
        "Sistem login sedang disiapkan. Silakan tunggu konfigurasi keamanan selesai.";
    }
  });
});
