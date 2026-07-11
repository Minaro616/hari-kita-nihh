// ==========================================
// 1. PENGATURAN TIMER HITUNG MUNDUR (COUNTDOWN)
// ==========================================
const targetDate = new Date("July 12, 2026 19:40:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    const openPopupBtn = document.getElementById('openPopupBtn');

    // JIKA TIMER HABIS
    if (difference < 0) {
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
        
        // Mengubah teks judul saat hari H tiba
        document.querySelector(".glass-card h1").innerText = "Hari Kita 💙";
        
        // Mengaktifkan tombol secara otomatis
        openPopupBtn.innerText = "Happy Aniversary❤️";
        openPopupBtn.removeAttribute("disabled");
        
        return;
    }

    // JIKA TIMER MASIH BERJALAN
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
    
    // Memastikan tombol tetap terkunci selama countdown berjalan
    openPopupBtn.innerText = "Terkunci 🔒";
    openPopupBtn.setAttribute("disabled", "true");
}

setInterval(updateCountdown, 1000);
updateCountdown();


// ==========================================
// 2. LOGIKA ANIMASI JENDELA POP-UP
// ==========================================
const closePopupBtn = document.getElementById('closePopupBtn');
const popupOverlay = document.getElementById('popupOverlay');
const openPopupBtn = document.getElementById('openPopupBtn');

openPopupBtn.addEventListener('click', () => {
    // Tambahan proteksi agar tidak bisa di-bypass lewat console browser sebelum waktunya
    if (!openPopupBtn.hasAttribute('disabled')) {
        window.location.href = "dashboard.html";
        popupOverlay.classList.add('active');
    }
});

closePopupBtn.addEventListener('click', () => {
    popupOverlay.classList.remove('active');
});

popupOverlay.addEventListener('click', (e) => {
    if(e.target === popupOverlay) {
        popupOverlay.classList.remove('active');
    }
});
