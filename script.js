// Tombol Dark Mode
const btn = document.getElementById('darkModeBtn');
const body = document.body;

// Cek mode sebelumnya dari localStorage
if (localStorage.getItem('mode') === 'dark') {
    body.classList.add('dark');
    btn.textContent = '☀️ Mode Terang';
}

btn.addEventListener('click', () => {
    body.classList.toggle('dark');
    if (body.classList.contains('dark')) {
        btn.textContent = '☀️ Mode Terang';
        localStorage.setItem('mode', 'dark');
    } else {
        btn.textContent = '🌙 Mode Gelap';
        localStorage.setItem('mode', 'light');
    }
});