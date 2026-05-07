const overlay = document.getElementById("authOverlay");

async function checkSession() {
  try {
    const response = await fetch("/api/verify", { credentials: "include" });
    if (!response.ok) {
      window.location.href = "index.html";
      return;
    }
    overlay.style.display = "none";
  } catch (error) {
    window.location.href = "index.html";
  }
}

function updateClock() {
  const now = new Date();
  const full = now.toLocaleString();
  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  document.getElementById("clock").textContent = full;
  document.getElementById("syncTime").textContent = time;
}

async function connectCamera() {
  const video = document.getElementById("cameraFeed");
  const placeholder = document.getElementById("cameraPlaceholder");

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    video.srcObject = stream;
    placeholder.style.display = "none";
  } catch (error) {
    alert("Camera access was denied or is unavailable on this device.");
  }
}

async function logout() {
  const video = document.getElementById("cameraFeed");
  if (video && video.srcObject) {
    video.srcObject.getTracks().forEach((track) => track.stop());
  }
  await fetch("/api/logout", { method: "POST", credentials: "include" });
  window.location.href = "index.html";
}

document.getElementById("connectCameraBtn").addEventListener("click", connectCamera);
document.getElementById("logoutBtn").addEventListener("click", logout);
setInterval(updateClock, 1000);
updateClock();
checkSession();
