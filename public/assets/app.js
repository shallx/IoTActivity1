const form = document.getElementById("loginForm");
const message = document.getElementById("loginMessage");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "Authenticating...";
  message.className = "form-message neutral";

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  try {
    const response = await fetch("/api/login", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      message.textContent = result.message || "Invalid username or password.";
      message.className = "form-message error";
      return;
    }

    message.textContent = "Access granted. Loading console...";
    message.className = "form-message success";
    window.setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 450);
  } catch (error) {
    message.textContent = "Connection error. Try again.";
    message.className = "form-message error";
  }
});
