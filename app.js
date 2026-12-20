let input = document.querySelector('.input');
let button = document.querySelector('.btn');
let image = document.querySelector('img');

button.addEventListener('click', function (e) {
    e.preventDefault(`none`);

    if (!input.value.trim()) return;

    image.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(input.value)}`;
    input.value = '';
});

let modeBox = document.querySelector('.mode');
let sun = document.querySelector('.sun');
let dark = document.querySelector('.dark');
let body = document.body;

if (modeBox && sun && dark) {
    modeBox.addEventListener('click', function () {
        let isDark = body.classList.toggle('dark_active');
        sun.classList.toggle('active', isDark);
        dark.classList.toggle('active', isDark);
    });
}