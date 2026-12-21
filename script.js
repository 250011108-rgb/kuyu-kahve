// 1) Karanlık/Aydınlık tema geçişi (tercih tarayıcıda saklanır)
const kok = document.documentElement;
const temaBtn = document.getElementById('temaBtn');
try { const k = localStorage.getItem('tema'); if (k) kok.dataset.tema = k; } catch (e) {}
function temaYaz() {
  const koyu = kok.dataset.tema === 'koyu';
  temaBtn.textContent = koyu ? 'Açık tema' : 'Koyu tema';
}
temaYaz();
temaBtn.addEventListener('click', () => {
  kok.dataset.tema = kok.dataset.tema === 'koyu' ? 'acik' : 'koyu';
  try { localStorage.setItem('tema', kok.dataset.tema); } catch (e) {}
  temaYaz();
});

// 2) Mobil menü aç/kapat
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const acik = nav.classList.toggle('acik');
  menuBtn.setAttribute('aria-expanded', acik);
});
nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('acik'); menuBtn.setAttribute('aria-expanded', false); } });

// 3) Kategori filtreleme
const filtreBtnler = document.querySelectorAll('.filtre button');
const kartlar = document.querySelectorAll('.kart');
filtreBtnler.forEach(btn => btn.addEventListener('click', () => {
  filtreBtnler.forEach(b => b.classList.remove('aktif'));
  btn.classList.add('aktif');
  kartlar.forEach(k => { k.hidden = btn.dataset.kat !== 'hepsi' && k.dataset.kat !== btn.dataset.kat; });
}));

// 4) SSS akordeon
document.querySelectorAll('.sss-oge button').forEach(btn => btn.addEventListener('click', () => {
  const cevap = btn.nextElementSibling;
  const acik = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', !acik);
  cevap.hidden = acik;
}));

// 5) Canlı karakter sayacı
const mesaj = document.getElementById('mesaj');
const sayac = document.getElementById('sayac');
mesaj.addEventListener('input', () => { sayac.textContent = mesaj.value.length + ' / 500'; });

// 6) Form doğrulama (sayfa yenilenmeden, DOM tabanlı hata mesajları)
const form = document.getElementById('form');
function hataYaz(id, metin) {
  document.querySelector('.hata[data-for="' + id + '"]').textContent = metin;
  document.getElementById(id).classList.toggle('gecersiz', metin !== '');
}
form.addEventListener('submit', e => {
  e.preventDefault();
  let gecerli = true;
  const ad = form.ad.value.trim();
  const email = form.email.value.trim();
  const msj = form.mesaj.value.trim();
  const emailDeseni = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  hataYaz('ad', ad === '' ? 'Adınızı yazın.' : '');
  hataYaz('email', email === '' ? 'E-posta adresinizi yazın.' : !emailDeseni.test(email) ? 'Geçerli bir e-posta yazın, örneğin ad@site.com.' : '');
  hataYaz('konu', form.konu.value === '' ? 'Lütfen bir konu seçin.' : '');
  hataYaz('mesaj', msj.length < 10 ? 'Mesajınız en az 10 karakter olmalı.' : '');
  if (form.querySelector('.gecersiz')) { form.querySelector('.gecersiz').focus(); return; }
  form.submit(); // doğrulama geçti: veriler POST ile islem.php'ye gider
});
