lucide.createIcons();

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyUe41orbFWKxxp6MmslDspZwYxd4oUvVPD61AaFWmJGwIN2NN8qQitz1Fr-0E0a1gz0Q/exec";

const urlParams = new URLSearchParams(window.location.search);
const guest = urlParams.get('to');
if (guest) {
  const guestNameEl = document.getElementById('guestName');
  const wishNameEl = document.getElementById('wishName');
  if (guestNameEl) guestNameEl.textContent = guest;
  if (wishNameEl) wishNameEl.value = guest;
}

const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicIcon = document.getElementById('musicIcon');
let isPlaying = false;

function setMusicPlaying(playing) {
  isPlaying = playing;
  if (!musicIcon) return;
  if (playing) {
    musicIcon.classList.add('animate-spin-slow');
  } else {
    musicIcon.classList.remove('animate-spin-slow');
  }
}

function playLocalAudio() {
  if (!bgMusic) return;
  if (bgMusic.readyState === 0) {
    bgMusic.load();
  }
  bgMusic.play().then(() => {
    setMusicPlaying(true);
  }).catch(() => {
    setMusicPlaying(false);
  });
}

function openInvitation() {
  const cover = document.getElementById('coverModal');
  if (cover) {
    cover.style.transform = 'translateY(-100%)';
    cover.style.opacity = '0';
  }
  document.getElementById('bottomNav')?.classList.remove('hidden');

  setTimeout(() => {
    if (cover) cover.classList.add('hidden');
    document.getElementById('mainContent')?.classList.remove('hidden');
    if (musicToggle) musicToggle.classList.remove('hidden');
    if (typeof AOS !== 'undefined') {
      AOS.init({ once: true, duration: 750, disableMutationObserver: false });
      AOS.refresh();
    }
  }, 600);

  playLocalAudio();
}

function toggleMusic() {
  if (!bgMusic) return;
  if (isPlaying || !bgMusic.paused) {
    bgMusic.pause();
    setMusicPlaying(false);
  } else {
    playLocalAudio();
  }
}

const targetDate = new Date("2026-12-27T08:00:00+07:00").getTime();
setInterval(() => {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance > 0) {
    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    if (daysEl) daysEl.innerText = String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, '0');
    if (hoursEl) hoursEl.innerText = String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
    if (minutesEl) minutesEl.innerText = String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
    if (secondsEl) secondsEl.innerText = String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, '0');
  }
}, 1000);

function copyText(text, btn) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
  const originalHTML = btn.innerHTML;
  btn.innerHTML = '✓ Berhasil Disalin!';
  setTimeout(() => {
    btn.innerHTML = originalHTML;
  }, 2000);
}

let stream = null;
const video = document.getElementById('videoPreview');
const canvas = document.getElementById('photoCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;

async function startCamera() {
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: 'user' } },
      audio: false
    });
    video.srcObject = stream;

    document.getElementById('cameraPlaceholder').classList.add('hidden');
    canvas.classList.add('hidden');
    video.classList.remove('hidden');
    document.getElementById('liveFrameOverlay').classList.remove('hidden');

    document.getElementById('btnStartCam').classList.add('hidden');
    document.getElementById('btnSnap').classList.remove('hidden');
    document.getElementById('btnRetake').classList.add('hidden');
    document.getElementById('btnDownload').classList.add('hidden');
  } catch (err) {
    alert("Kamera tidak dapat diakses. Pastikan izin kamera diizinkan dan halaman dibuka lewat HTTPS atau localhost.");
  }
}

function takePhoto() {
  if (!ctx || !video) return;
  canvas.width = 600;
  canvas.height = 800;

  ctx.save();
  ctx.translate(canvas.width, 0);
  ctx.scale(-1, 1);

  const videoRatio = (video.videoWidth || 3) / (video.videoHeight || 4);
  const canvasRatio = canvas.width / canvas.height;
  let drawWidth, drawHeight, offsetX, offsetY;

  if (videoRatio > canvasRatio) {
    drawHeight = canvas.height;
    drawWidth = video.videoWidth * (canvas.height / video.videoHeight);
    offsetX = (canvas.width - drawWidth) / 2;
    offsetY = 0;
  } else {
    drawWidth = canvas.width;
    drawHeight = video.videoHeight * (canvas.width / video.videoWidth);
    offsetX = 0;
    offsetY = (canvas.height - drawHeight) / 2;
  }
  ctx.drawImage(video, offsetX, offsetY, drawWidth, drawHeight);
  ctx.restore();

  ctx.strokeStyle = '#FAF8F6';
  ctx.lineWidth = 26;
  ctx.strokeRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = 'rgba(250, 248, 246, 0.92)';
  ctx.beginPath();
  ctx.roundRect(180, 30, 240, 32, 16);
  ctx.fill();
  ctx.fillStyle = '#3E3935';
  ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE WEDDING OF', canvas.width / 2, 50);

  ctx.fillStyle = 'rgba(250, 248, 246, 0.95)';
  ctx.beginPath();
  ctx.roundRect(110, canvas.height - 120, 380, 82, 18);
  ctx.fill();

  ctx.fillStyle = '#262320';
  ctx.font = 'bold 34px "Cormorant Garamond", serif';
  ctx.fillText('Syifa & Yudi', canvas.width / 2, canvas.height - 76);

  ctx.fillStyle = '#6E665F';
  ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('27 . 12 . 26 • Sukaraja', canvas.width / 2, canvas.height - 52);

  video.classList.add('hidden');
  document.getElementById('liveFrameOverlay').classList.add('hidden');
  canvas.classList.remove('hidden');

  document.getElementById('btnDownload').href = canvas.toDataURL('image/png');

  document.getElementById('btnSnap').classList.add('hidden');
  document.getElementById('btnRetake').classList.remove('hidden');
  document.getElementById('btnDownload').classList.remove('hidden');
}

function retakePhoto() {
  canvas.classList.add('hidden');
  video.classList.remove('hidden');
  document.getElementById('liveFrameOverlay').classList.remove('hidden');

  document.getElementById('btnSnap').classList.remove('hidden');
  document.getElementById('btnRetake').classList.add('hidden');
  document.getElementById('btnDownload').classList.add('hidden');
}

function openWishPopup(name, status) {
  const popup = document.getElementById('wishPopup');
  const titleEl = document.getElementById('wishPopupTitle');
  const badgeEl = document.getElementById('wishPopupBadge');
  const descEl = document.getElementById('wishPopupDesc');
  const btnEl = document.getElementById('wishPopupBtn');
  const iconEl = document.getElementById('wishPopupIcon');
  if (!popup) return;

  const isAttending = status === 'Hadir';

  if (badgeEl) {
    badgeEl.textContent = isAttending ? 'Kehadiran Tercatat' : 'Doa Diterima';
  }

  if (titleEl) {
    titleEl.textContent = `Terima Kasih, ${name}`;
  }

  if (descEl) {
    descEl.textContent = isAttending
      ? 'Konfirmasi hadir dan doa restu Anda untuk Syifa & Yudi sudah tercatat. Ditunggu kehadirannya dan semoga lancar di perjalanan.'
      : 'Terima kasih atas doa restunya untuk Syifa & Yudi. Meski belum sempat hadir langsung, doa Anda sangat berarti bagi kami.';
  }

  if (btnEl) {
    btnEl.textContent = 'Tutup';
  }

  if (iconEl) {
    iconEl.setAttribute('data-lucide', isAttending ? 'check-circle-2' : 'heart');
  }

  popup.classList.remove('hidden');
  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }
}

function closeWishPopup() {
  const popup = document.getElementById('wishPopup');
  if (popup) {
    popup.classList.add('hidden');
  }
}

document.getElementById('wishPopup')?.addEventListener('click', closeWishPopup);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeWishPopup();
  }
});

async function submitWish(e) {
  e.preventDefault();

  const nameInput = document.getElementById('wishName');
  const statusSelect = document.getElementById('wishStatus');
  const msgInput = document.getElementById('wishMessage');
  const feedbackEl = document.getElementById('wishFeedback');
  const submitBtn = e.target.querySelector('button[type="submit"]');

  const name = nameInput ? nameInput.value.trim() : '';
  const status = statusSelect ? statusSelect.value : '';
  const msg = msgInput ? msgInput.value.trim() : '';

  if (!name || !msg) return;

  const originalText = submitBtn ? submitBtn.innerText : '';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerText = 'Mengirim...';
  }
  if (feedbackEl) feedbackEl.classList.add('hidden');

  try {
    if (APPS_SCRIPT_URL && !APPS_SCRIPT_URL.includes("TEMPEL_URL_WEB_APP")) {
      await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ name, status, message: msg })
      });
    }

    if (msgInput) msgInput.value = '';
    if (feedbackEl) {
      feedbackEl.textContent = `Terima kasih, ${name}. Konfirmasi (${status}) dan doa Anda sudah terekap.`;
      feedbackEl.classList.remove('hidden');
    }
    openWishPopup(name, status);
  } catch (err) {
    alert('Gagal mengirim konfirmasi. Silakan coba lagi.');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerText = originalText;
    }
  }
}