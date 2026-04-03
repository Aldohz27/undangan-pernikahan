// ========================
// HITUNG MUNDUR
// ========================
function updateCountdown() {
  const weddingDate = new Date("April 12, 2026 08:00:00").getTime();
  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance < 0) {
    document.getElementById("days").innerText = "00";
    document.getElementById("hours").innerText = "00";
    document.getElementById("minutes").innerText = "00";
    document.getElementById("seconds").innerText = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);

  document.getElementById("days").innerText = days < 10 ? "0" + days : days;
  document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
  document.getElementById("minutes").innerText =
    minutes < 10 ? "0" + minutes : minutes;
  document.getElementById("seconds").innerText =
    seconds < 10 ? "0" + seconds : seconds;
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ========================
// BUKA UNDANGAN (Cover to Main)
// ========================
const cover = document.getElementById("cover");
const mainContent = document.getElementById("mainContent");
const openBtn = document.getElementById("openInvitation");

openBtn.addEventListener("click", () => {
  cover.style.display = "none";
  mainContent.style.display = "block";
  document.body.style.overflow = "auto";
  // Mulai musik otomatis setelah interaksi user
  const music = document.getElementById("bgMusic");
  music.play().catch((e) => console.log("Autoplay prevented: ", e));
});

// ========================
// BACKGROUND MUSIK OTOMATIS & KONTROL
// ========================
const music = document.getElementById("bgMusic");
const musicControl = document.getElementById("musicControl");
let isMusicPlaying = false;

// Coba putar musik setelah user klik tombol buka (sudah di atas)
// Untuk kontrol manual
musicControl.addEventListener("click", () => {
  if (isMusicPlaying) {
    music.pause();
    musicControl.innerHTML = '<i class="fas fa-music"></i>';
    isMusicPlaying = false;
  } else {
    music
      .play()
      .then(() => {
        musicControl.innerHTML = '<i class="fas fa-pause"></i>';
        isMusicPlaying = true;
      })
      .catch((err) => console.log("Error playing music: ", err));
  }
});

// Saat halaman dimuat, set status musik belum jalan (karena autoplay diblokir)
window.addEventListener("load", () => {
  // Sembunyikan main content dulu, tampilkan cover
  mainContent.style.display = "none";
  cover.style.display = "flex";
  isMusicPlaying = false;
  musicControl.innerHTML = '<i class="fas fa-music"></i>';
});

// Jika ingin musik terus berjalan saat user membuka, sudah ditangani di openInvitation.
// Tambahan: update ikon setelah musik mulai dari tombol buka
openBtn.addEventListener("click", () => {
  setTimeout(() => {
    if (!music.paused) {
      musicControl.innerHTML = '<i class="fas fa-pause"></i>';
      isMusicPlaying = true;
    }
  }, 100);
});

// ========================
// FORM RSVP (Simulasi)
// ========================
const rsvpForm = document.getElementById("rsvpForm");
const rsvpMessageDiv = document.getElementById("rsvpMessage");

rsvpForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const attendance = document.getElementById("attendance").value;
  const guests = document.getElementById("guests").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !attendance) {
    rsvpMessageDiv.innerHTML =
      '<span style="color:#c0392b;">Harap lengkapi data yang wajib!</span>';
    return;
  }

  // Simulasi simpan data (bisa dikirim ke server via fetch jika perlu)
  console.log("RSVP Data:", { name, email, attendance, guests, message });

  rsvpMessageDiv.innerHTML = `<span style="color:#2e7d32;">Terima kasih ${name}, konfirmasi Anda telah kami terima. Doa terbaik untuk kami ya :)</span>`;
  rsvpForm.reset();

  // Hapus pesan setelah 5 detik
  setTimeout(() => {
    rsvpMessageDiv.innerHTML = "";
  }, 5000);
});

// ========================
// EFEK HALUS SCROLL (Opsional)
// ========================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

// ========================
// GALERI INTERAKTIF (modal sederhana - opsional)
// ========================
const galleryItems = document.querySelectorAll(".gallery-item img");
galleryItems.forEach((img) => {
  img.addEventListener("click", () => {
    const modal = document.createElement("div");
    modal.style.position = "fixed";
    modal.style.top = "0";
    modal.style.left = "0";
    modal.style.width = "100%";
    modal.style.height = "100%";
    modal.style.backgroundColor = "rgba(0,0,0,0.8)";
    modal.style.display = "flex";
    modal.style.alignItems = "center";
    modal.style.justifyContent = "center";
    modal.style.zIndex = "2000";
    modal.style.cursor = "pointer";
    const bigImg = document.createElement("img");
    bigImg.src = img.src;
    bigImg.style.maxWidth = "90%";
    bigImg.style.maxHeight = "90%";
    bigImg.style.borderRadius = "12px";
    modal.appendChild(bigImg);
    document.body.appendChild(modal);
    modal.addEventListener("click", () => modal.remove());
  });
});
