// 1. Generar mariposas animadas
const butterfliesContainer = document.getElementById('butterflies-container');

function createButterfly() {
  if (!butterfliesContainer) return;
  const butterfly = document.createElement('div');
  butterfly.classList.add('butterfly');
  butterfly.innerHTML = '🦋';
  
  butterfly.style.left = Math.random() * 100 + 'vw';
  butterfly.style.animationDuration = (Math.random() * 5 + 6) + 's';
  butterfly.style.fontSize = (Math.random() * 14 + 18) + 'px';
  
  butterfliesContainer.appendChild(butterfly);

  setTimeout(() => {
    butterfly.remove();
  }, 11000);
}

setInterval(createButterfly, 700);

// 2. Música automática y botón de bocina SVG
window.addEventListener('DOMContentLoaded', () => {
  const bgMusic = document.getElementById('bg-music');
  const musicToggle = document.getElementById('music-toggle');

  const iconSoundOn = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
    </svg>`;

  const iconSoundOff = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <line x1="23" y1="9" x2="17" y2="15"></line>
      <line x1="17" y1="9" x2="23" y2="15"></line>
    </svg>`;

  let wasMusicPlayingBeforeVideo = false;

  if (bgMusic && musicToggle) {
    bgMusic.volume = 0.6;

    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        musicToggle.innerHTML = iconSoundOn;
        musicToggle.classList.remove('muted');
      }).catch(() => {
        musicToggle.innerHTML = iconSoundOff;
        musicToggle.classList.add('muted');
        document.body.addEventListener('click', () => {
          bgMusic.play();
          musicToggle.innerHTML = iconSoundOn;
          musicToggle.classList.remove('muted');
        }, { once: true });
      });
    }

    musicToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (bgMusic.paused) {
        bgMusic.play();
        musicToggle.innerHTML = iconSoundOn;
        musicToggle.classList.remove('muted');
      } else {
        bgMusic.pause();
        musicToggle.innerHTML = iconSoundOff;
        musicToggle.classList.add('muted');
      }
    });
  }

  // 3. Control del video (inicia estático y pausa la música al reproducirse)
  const memoryVideo = document.getElementById('memory-video');
  const videoToggle = document.getElementById('video-toggle');

  if (memoryVideo && videoToggle) {
    videoToggle.addEventListener('click', () => {
      if (memoryVideo.paused) {
        // Pausar música de fondo si estaba sonando
        if (bgMusic && !bgMusic.paused) {
          wasMusicPlayingBeforeVideo = true;
          bgMusic.pause();
          if (musicToggle) {
            musicToggle.innerHTML = iconSoundOff;
            musicToggle.classList.add('muted');
          }
        } else {
          wasMusicPlayingBeforeVideo = false;
        }

        memoryVideo.play();
        videoToggle.textContent = '⏸️ Pausar video';
      } else {
        memoryVideo.pause();
        videoToggle.textContent = '▶️ Reproducir video';

        // Reanudar música de fondo si estaba sonando antes
        if (bgMusic && wasMusicPlayingBeforeVideo) {
          bgMusic.play();
          if (musicToggle) {
            musicToggle.innerHTML = iconSoundOn;
            musicToggle.classList.remove('muted');
          }
        }
      }
    });
  }
});

// 4. Apagar velitas y bajar el mensaje final
let candlesOut = 0;
const candles = document.querySelectorAll('.candle');
const totalCandles = candles.length;
const finalWish = document.getElementById('final-wish');

function blowCandle(candleElement) {
  const flame = candleElement.querySelector('.flame');
  
  if (!flame.classList.contains('out')) {
    flame.classList.add('out');
    candlesOut++;

    if (candlesOut === totalCandles && finalWish) {
      setTimeout(() => {
        finalWish.classList.add('show');
      }, 400);
    }
  }
}
