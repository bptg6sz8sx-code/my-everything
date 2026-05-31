// delay possible clicks until page is turned
document.getElementById('book').addEventListener('click', function(e) {
  e = this
  e.style.pointerEvents = "none"
  setTimeout(function(){
    e.style.pointerEvents = ""
  }, 2000)
})

// Delay possible clicks until page is turned
document.getElementById('book').addEventListener('click', function(e) {
  e = this
  e.style.pointerEvents = "none"
  setTimeout(function(){
    e.style.pointerEvents = ""
  }, 2000)
})

// ====== AUDIO ======
const audio = document.getElementById('bg-audio');
audio.volume = 0.5;

const checkboxes = document.querySelectorAll('input[type="checkbox"]');

function cekBuku() {
  // Cek apakah ada halaman yang terbuka
  const adaYangTerbuka = Array.from(checkboxes).some(cb => cb.checked);

  if (adaYangTerbuka) {
    // Buku terbuka → nyalakan musik
    if (audio.paused) {
      audio.play().catch(err => console.log(err));
    }
  } else {
    // Buku tertutup → matikan musik
    audio.pause();
    audio.currentTime = 0; // reset ke awal
  }
}

// Pantau setiap checkbox (setiap halaman buku)
checkboxes.forEach(cb => {
  cb.addEventListener('change', cekBuku);
});