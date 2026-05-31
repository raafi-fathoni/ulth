const bgMusic = document.getElementById('bg-music');
const floatingMusicBtn = document.getElementById('music-control-floating');
const navMenu = document.getElementById('nav-menu');

// Fungsi untuk memulai seluruh perjalanan web pas klik tombol di Hal 1
function startExperience() {
    // Putar Musik
    bgMusic.play().then(() => {
        floatingMusicBtn.classList.add('visible');
    }).catch((err) => {
        console.log("Autoplay dilarang browser, musik akan aktif setelah interaksi penuh.");
        floatingMusicBtn.classList.add('visible');
    });

    // Tampilkan navigasi menu atas setelah masuk halaman dalam
    navMenu.style.display = 'flex';

    // Pindah langsung ke Halaman Surat
    navigateTo('heart');
}

// Fungsi Navigasi Tab antar Halaman/Section (SPA Style)
function navigateTo(sectionId) {
    // Hapus class active dari semua section
    document.querySelectorAll('.section').forEach(sec => {
        sec.classList.remove('active');
    });

    // Aktifkan section yang dituju
    const targetSection = document.getElementById(`section-${sectionId}`);
    if(targetSection) {
        targetSection.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Update status active class di menu link atas
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });
    const activeLink = document.getElementById(`link-${sectionId}`);
    if(activeLink) activeLink.classList.add('active');

    // Set background navbar sesuai halaman
    const navbar = document.getElementById('main-navbar');
    if(sectionId === 'gate') {
        navbar.style.background = 'transparent';
        navMenu.style.display = 'none';
    } else {
        navbar.style.background = 'var(--bg-cream)';
        navMenu.style.display = 'flex';
    }
}

// Fungsi Toggle Play / Pause Musik Latar
function toggleMusic() {
    if (bgMusic.paused) {
        bgMusic.play();
        document.getElementById('music-on-icon').style.opacity = '1';
    } else {
        bgMusic.pause();
        document.getElementById('music-on-icon').style.opacity = '0.5';
    }
}

// Fungsi Interaktif Membuka Kado & Efek Selebrasi Konfeti
function openGift() {
    const giftWrapper = document.getElementById('gift-wrapper');
    const voucher = document.getElementById('voucher-element');
    const instruction = document.getElementById('gift-instruction');

    if(!giftWrapper.classList.contains('opened')) {
        giftWrapper.classList.add('opened');
        voucher.classList.add('reveal');
        instruction.innerHTML = "Yeay! Hadiahmu berhasil dibuka 🎉";
        
        // Trigger letupan selebrasi efek bunga/konfeti kertas kecil
        createConfettiEffect();
    }
}

// Generate Efek Partikel Konfeti Sederhana lewat Pure JS
function createConfettiEffect() {
    const container = document.getElementById('section-surprise');
    const colors = ['#A36262', '#FFAAAA', '#FFD2D2', '#FFFDF0', '#E29595'];
    
    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Posisi random awal letupan dari arah kado berada
        confetti.style.left = (window.innerWidth / 2 + (Math.random() * 200 - 100)) + 'px';
        confetti.style.top = (window.innerHeight / 2 - 100) + 'px';
        
        // Variasi warna & ukuran
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = (Math.random() * 8 + 6) + 'px';
        confetti.style.height = (Math.random() * 12 + 6) + 'px';
        
        // Efek jatuhnya partikel bervariasi panjangnya
        confetti.style.animationDelay = (Math.random() * 0.4) + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
        
        container.appendChild(confetti);
        
        // Bersihkan element dari DOM setelah animasi jatuh selesai
        setTimeout(() => {
            confetti.remove();
        }, 3500);
    }
}
