// Fungsi membuka tampilan detail konten
function openContent(id) {
    const overlay = document.getElementById(id);
    overlay.classList.add('active');
}

// Fungsi menutup detail konten
function closeContent(id) {
    const overlay = document.getElementById(id);
    overlay.classList.remove('active');
}

// Fungsi untuk menavigasi/berpindah file halaman HTML
function navigateTo(pageUrl) {
    window.location.href = pageUrl;
}

// Menutup jendela pop-up secara otomatis jika pengguna mengklik area luar kotak putih
window.addEventListener('click', function(e) {
    const overlays = document.querySelectorAll('.content-overlay');
    overlays.forEach(overlay => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
        }
    });
});

// ==========================================================
// KONTROL AUDIO GLOBAL BERSAMA (ANTI-RESTART SAAT PINDAH PAGE)
// ==========================================================

// 1. Inisialisasi Audio murni lewat JavaScript
const audio = new Audio('musik.mp3');
audio.loop = true;       // Lagu otomatis mengulang dari awal jika habis
audio.volume = 0.05;      // Mengatur volume agar pas di telinga (50%)

// 2. Cek apakah ada memori detik lagu terakhir dari halaman sebelumnya
const savedTime = localStorage.getItem('globalMusicTime');
if (savedTime) {
    audio.currentTime = parseFloat(savedTime);
}

// 3. Fungsi untuk mencoba memutar musik
function playGlobalMusic() {
    audio.play().catch(() => {
        // Browser modern memblokir musik otomatis sebelum ada klik/sentuhan layar.
        // Jika diblokir, musik langsung menyala begitu pacarmu mengetuk area mana saja di layar.
        document.addEventListener('click', () => {
            audio.play();
        }, { once: true });
    });
}

// Jalankan fungsi putar musik begitu struktur halaman selesai dimuat
window.addEventListener('DOMContentLoaded', playGlobalMusic);

// 4. Catat detik lagu berjalan secara real-time (setiap 0.2 detik) ke memori browser
setInterval(() => {
    if (audio && !audio.paused) {
        localStorage.setItem('globalMusicTime', audio.currentTime);
    }
}, 200);

// Fungsi pendukung untuk menyimpan detik musik saat membuka link eksternal (YouTube)
function saveMusicTimeBeforeLeave() {
    if (typeof audio !== 'undefined' && audio && !audio.paused) {
        localStorage.setItem('globalMusicTime', audio.currentTime);
        localStorage.setItem('globalMusicPlaying', 'true');
    }
}

// ==========================================================
// EFEK PARTIKEL GLOBAL (TEMA SALJU LEBAT & BERKILAU)
// ==========================================================

function createParticles() {
    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.top = '0';
    container.style.left = '0';
    container.style.width = '100vw';
    container.style.height = '100vh';
    container.style.overflow = 'hidden';
    container.style.pointerEvents = 'none';
    container.style.zIndex = '1';
    document.body.appendChild(container);

    const particleTypes = ['❄️', '✧', '•', '❄️']; 

    function spawnParticle() {
        const particle = document.createElement('div');
        particle.innerText = particleTypes[Math.floor(Math.random() * particleTypes.length)];
        
        particle.style.position = 'absolute';
        particle.style.top = '-20px';
        particle.style.left = Math.random() * 100 + 'vw';
        
        // Warna putih bersih
        particle.style.color = '#ffffff';
        
        // 🎯 LEBIH CERAH: Efek glow (text-shadow) agar kepingan salju terlihat bersinar di malam hari
        particle.style.textShadow = '0 0 8px rgba(255, 255, 255, 0.9), 0 0 15px rgba(255, 255, 255, 0.5)';
        
        // Ukuran diatur sedikit lebih variatif agar terasa lebat
        const size = Math.random() * 12 + 6; // 6px - 18px
        particle.style.fontSize = size + 'px';
        
        // 🎯 LEBIH NYATA: Batas transparansi dinaikkan (0.5 sampai 0.9) agar salju tidak terlalu pudar
        particle.style.opacity = Math.random() * 0.4 + 0.5;
        
        // Kecepatan jatuh (4 sampai 8 detik)
        const duration = Math.random() * 4 + 4;
        
        particle.style.transition = `transform ${duration}s linear, opacity ${duration}s linear`;
        container.appendChild(particle);

        setTimeout(() => {
            const drift = (Math.random() * 120) - 60; 
            const rotation = (Math.random() * 360); 
            
            particle.style.transform = `translateY(105vh) translateX(${drift}px) rotate(${rotation}deg)`;
            particle.style.opacity = '0';
        }, 50);

        setTimeout(() => {
            particle.remove();
        }, duration * 1000);
    }

    // 🎯 LEBIH RAMAI: Interval dipangkas dari 350ms menjadi 120ms (salju turun jauh lebih lebat!)
    setInterval(spawnParticle, 120);
}

window.addEventListener('DOMContentLoaded', createParticles);