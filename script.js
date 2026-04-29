// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Navigation handling
    const navBeranda = document.getElementById('nav-beranda');
    const navOrder = document.getElementById('nav-order');
    const berandaSection = document.getElementById('beranda-section');
    const orderSection = document.getElementById('order-section');

    function showBeranda() {
        berandaSection.style.display = 'block';
        orderSection.style.display = 'none';
        navBeranda.classList.add('active');
        navOrder.classList.remove('active');
        window.scrollTo(0, 0);
    }

    function showOrder(game = '') {
        berandaSection.style.display = 'none';
        orderSection.style.display = 'block';
        navOrder.classList.add('active');
        navBeranda.classList.remove('active');
        
        if (game === 'genshin') {
            document.getElementById('game-select').value = 'Genshin Impact';
        } else if (game === 'arknights') {
            document.getElementById('game-select').value = 'Arknights Endfield';
        }
        filterLayanan();
        updateHarga();
        generateCaptcha();
        window.scrollTo(0, 0);
    }

    // Attach navigation events
    navBeranda.addEventListener('click', function(e) {
        e.preventDefault();
        showBeranda();
    });

    navOrder.addEventListener('click', function(e) {
        e.preventDefault();
        showOrder();
    });

    document.getElementById('btn-order-now').addEventListener('click', function(e) {
        e.preventDefault();
        showOrder();
    });

    document.getElementById('btn-order-genshin').addEventListener('click', function(e) {
        e.preventDefault();
        showOrder('genshin');
    });

    document.getElementById('btn-order-arknights').addEventListener('click', function(e) {
        e.preventDefault();
        showOrder('arknights');
    });

    // Form handling
    const gameSelect = document.getElementById('game-select');
    const layananSelect = document.getElementById('layanan-select');
    const hargaDisplay = document.getElementById('harga_display');
    const hargaInput = document.getElementById('harga_input');

    function filterLayanan() {
        const selectedGame = gameSelect.value;
        const optgroups = layananSelect.querySelectorAll('optgroup');
        
        optgroups.forEach(group => {
            group.style.display = 'none';
            if (selectedGame === 'Genshin Impact' && group.label === 'Genshin Impact') {
                group.style.display = '';
            } else if (selectedGame === 'Arknights Endfield' && group.label === 'Arknights Endfield') {
                group.style.display = '';
            }
        });
        
        if (!selectedGame) {
            optgroups.forEach(group => group.style.display = '');
        }
        
        if (layananSelect.selectedIndex > 0) {
            const selectedOption = layananSelect.options[layananSelect.selectedIndex];
            const parentGroup = selectedOption.closest('optgroup');
            if (parentGroup && parentGroup.style.display === 'none') {
                layananSelect.selectedIndex = 0;
                updateHarga();
            }
        }
    }

    function updateHarga() {
        const selectedOption = layananSelect.options[layananSelect.selectedIndex];
        const harga = selectedOption.getAttribute('data-harga');
        
        if(harga) {
            hargaInput.value = harga;
            hargaDisplay.value = new Intl.NumberFormat('id-ID').format(harga);
        } else {
            hargaInput.value = 0;
            hargaDisplay.value = 0;
        }
    }

    layananSelect.addEventListener('change', updateHarga);
    gameSelect.addEventListener('change', filterLayanan);

    // Captcha Logic
    let currentCaptchaAnswer = 0;
    const captchaText = document.getElementById('captcha-text');
    const captchaInput = document.getElementById('captcha-input');

    function generateCaptcha() {
        const num1 = Math.floor(Math.random() * 9) + 1;
        const num2 = Math.floor(Math.random() * 9) + 1;
        currentCaptchaAnswer = num1 + num2;
        captchaText.innerText = `Berapa hasil dari ${num1} + ${num2}?`;
        captchaInput.value = '';
    }

    // Submit Logic
    document.getElementById('order-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nama = document.getElementById('nama-input').value;
        const wa = document.getElementById('wa-input').value;
        const game = gameSelect.value;
        const server = document.getElementById('server-input').value;
        const uid = document.getElementById('uid-input').value;
        const layanan = layananSelect.options[layananSelect.selectedIndex].text;
        const harga = hargaInput.value;
        const answer = parseInt(captchaInput.value);

        if (answer !== currentCaptchaAnswer) {
            alert('Jawaban captcha salah! Silakan coba lagi.');
            generateCaptcha();
            return;
        }

        // Generate Random Kode Order
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        const kodeOrder = "ORD-" + randomNum;

        const admin_wa = "6281234567890"; // Ganti dengan nomor WA Anda
        let text = `Halo Admin, saya ingin order Joki.%0A%0A`;
        text += `Kode Order: ${kodeOrder}%0A`;
        text += `Nama: ${nama}%0A`;
        text += `Game: ${game} (${server})%0A`;
        text += `UID: ${uid}%0A`;
        text += `Layanan: ${layanan}%0A`;
        text += `Total Harga: Rp ${new Intl.NumberFormat('id-ID').format(harga)}%0A%0A`;
        text += `Mohon segera diproses.`;

        const wa_link = `https://api.whatsapp.com/send?phone=${admin_wa}&text=${text}`;
        
        alert(`Order berhasil disiapkan!\nKode Order Anda: ${kodeOrder}\nAnda akan diarahkan ke WhatsApp untuk konfirmasi pesanan.`);
        window.open(wa_link, '_blank');
        
        // Reset form
        this.reset();
        updateHarga();
        generateCaptcha();
    });

    // Initialize
    showBeranda();
    filterLayanan();
    updateHarga();
});
