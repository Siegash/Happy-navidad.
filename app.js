(function () {
  'use strict';

  var VIDEO_ID = '57n4dZAPxNY';
  var START_SECONDS = 148; // 2:28

  var MESSAGE = {
    title: 'FELIZ NATAL E UM PRÓSPERO ANO NOVO!',
    body: 'Se eu te mandei essa mensagem é pq você é especial para mim🎁🎄✨',
    signature: 'Com amor e carinho,Liz💖',
    sender: 'Liz',
    dateLabel: '25 de Dezembro',
    songTitle: 'Christmas EveL',
    songArtist: 'Stray Kids',
  };

  var ARTWORKS = [
    {
      id: 'frieren-trio',
      src: './images/frieren-trio.jpg',
      title: 'Frieren, Stark & Fern de Natal',
      alt: 'Frieren, Stark e Fern em trajes natalinos dentro de uma guirlanda',
      focusX: 0.5,
      focusY: 0.28,
      slot: 'top-left',
    },
    {
      id: 'columbina-santa',
      src: './images/columbina-santa.jpeg',
      title: 'Noite de Natal com Sinos',
      alt: 'Personagem de anime vestindo roupa vermelha de Natal em frente a árvores iluminadas',
      focusX: 0.5,
      focusY: 0.22,
      slot: 'top-center',
    },
    {
      id: 'tsubakino-tasuku',
      src: './images/tsubakino-tasuku.jpeg',
      title: 'Tsubakino Tasuku',
      alt: 'Ilustração fofa de Tsubakino Tasuku sorrindo com morangos, laço rosa e detalhes natalinos vermelhos',
      focusX: 0.5,
      focusY: 0.42,
      slot: 'top-right',
    },
    {
      id: 'frieren-chibi',
      src: './images/frieren-chibi.jpeg',
      title: 'Frieren Chibi Natalina',
      alt: 'Frieren versão chibi usando gorro de Papai Noel com sorriso tranquilo',
      focusX: 0.5,
      focusY: 0.34,
      slot: 'mid-left',
    },
    {
      id: 'star-girl',
      src: './images/star-girl.jpeg',
      title: 'Brilho Estelar',
      alt: 'Garota de anime com cabelos escuros e estrelas cintilantes ao redor',
      focusX: 0.5,
      focusY: 0.22,
      slot: 'mid-right',
    },
    {
      id: 'robin-stage',
      src: './images/robin-stage.jpg',
      title: 'Melodia sob o Céu Azul',
      alt: 'Robin segurando microfone sob nuvens brilhantes com passarinhos musicais',
      focusX: 0.45,
      focusY: 0.25,
      slot: 'bottom-left',
    },
    {
      id: 'card-queen',
      src: './images/card-queen.jpg',
      title: 'Rainha das Cartas',
      alt: 'Personagem de anime de cabelos prateados segurando uma carta vermelha com corações',
      focusX: 0.5,
      focusY: 0.24,
      slot: 'bottom-right',
    },
  ];

  var BY_SLOT = {};
  for (var i = 0; i < ARTWORKS.length; i++) {
    BY_SLOT[ARTWORKS[i].slot] = ARTWORKS[i];
  }

  // DOM refs
  var envBgLayer = document.getElementById('envelopeBgLayer');
  var envelopeScreen = document.getElementById('envelopeScreen');
  var collageScreen = document.getElementById('collageScreen');
  var envelopeBtn = document.getElementById('envelopeBtn');
  var openCtaBtn = document.getElementById('openCtaBtn');
  var openCtaLabel = document.getElementById('openCtaLabel');
  var closeCardBtn = document.getElementById('closeCardBtn');
  var snowToggleBtn = document.getElementById('snowToggleBtn');
  var snowToggleLabel = document.getElementById('snowToggleLabel');
  var downloadBtn = document.getElementById('downloadBtn');
  var downloadLabel = document.getElementById('downloadLabel');

  var ytHolder = document.getElementById('ytHolder');
  var musicDock = document.getElementById('musicDock');
  var vinylBadge = document.getElementById('vinylBadge');
  var musicArtistLabel = document.getElementById('musicArtistLabel');
  var playPauseBtn = document.getElementById('playPauseBtn');
  var iconPlay = document.getElementById('iconPlay');
  var iconPause = document.getElementById('iconPause');
  var restartBtn = document.getElementById('restartBtn');
  var muteBtn = document.getElementById('muteBtn');
  var iconVolOn = document.getElementById('iconVolOn');
  var iconVolOff = document.getElementById('iconVolOff');
  var volumeSlider = document.getElementById('volumeSlider');
  var videoToggleBtn = document.getElementById('videoToggleBtn');

  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxTitle = document.getElementById('lightboxTitle');
  var lightboxCount = document.getElementById('lightboxCount');
  var lightboxClose = document.getElementById('lightboxClose');
  var lightboxPrev = document.getElementById('lightboxPrev');
  var lightboxNext = document.getElementById('lightboxNext');

  // App state
  var isOpening = false;
  var isOpen = false;
  var snowEnabled = true;
  var currentArtworkIndex = -1;
  var exporting = false;

  // Player state
  var player = null;
  var playerReady = false;
  var pendingPlay = false;
  var isPlaying = false;
  var isMuted = false;
  var volume = 75;
  var showVideo = false;

  // ---------- String lights ----------
  (function buildStringLights() {
    var svg = document.getElementById('stringLightsSvg');
    if (!svg) return;
    var NS = 'http://www.w3.org/2000/svg';
    var colors = ['#f5d896', '#e04f5f', '#7fd4ae', '#f7b267', '#fbf5ea'];

    var wire = document.createElementNS(NS, 'path');
    wire.setAttribute('d', 'M0 10 Q 180 44, 360 12 T 720 14 T 1080 12 T 1440 16');
    wire.setAttribute('fill', 'none');
    wire.setAttribute('stroke', 'rgba(228,182,96,0.35)');
    wire.setAttribute('stroke-width', '1.5');
    svg.appendChild(wire);

    for (var idx = 0; idx < 14; idx++) {
      var x = 48 + idx * 103;
      var y = 16 + Math.sin((x / 360) * Math.PI) * 14;
      var c = colors[idx % colors.length];
      var g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'bulb');
      g.style.animationDelay = (idx * 0.22).toFixed(2) + 's';

      var cap = document.createElementNS(NS, 'rect');
      cap.setAttribute('x', String(x - 2.5));
      cap.setAttribute('y', String(y - 3));
      cap.setAttribute('width', '5');
      cap.setAttribute('height', '5');
      cap.setAttribute('rx', '1');
      cap.setAttribute('fill', '#2d3b38');

      var halo = document.createElementNS(NS, 'circle');
      halo.setAttribute('cx', String(x));
      halo.setAttribute('cy', String(y + 6));
      halo.setAttribute('r', '10');
      halo.setAttribute('fill', c);
      halo.setAttribute('opacity', '0.18');

      var bulb = document.createElementNS(NS, 'circle');
      bulb.setAttribute('cx', String(x));
      bulb.setAttribute('cy', String(y + 6));
      bulb.setAttribute('r', '4');
      bulb.setAttribute('fill', c);

      g.appendChild(cap);
      g.appendChild(halo);
      g.appendChild(bulb);
      svg.appendChild(g);
    }
  })();

  // ---------- Snow Canvas & Sparkle Burst ----------
  var canvas = document.getElementById('snowCanvas');
  var ctx = canvas.getContext('2d');
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var width = (canvas.width = window.innerWidth);
  var height = (canvas.height = window.innerHeight);
  var flakes = [];
  var bursts = [];
  var time = 0;

  function createFlakes() {
    var count = width < 640 ? 44 : 78;
    flakes = [];
    for (var idx = 0; idx < count; idx++) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: idx % 7 === 0 ? 4.2 + Math.random() * 2.6 : 1.1 + Math.random() * 2.3,
        sy: 0.45 + Math.random() * 1.1,
        sx: (Math.random() - 0.5) * 0.35,
        op: 0.25 + Math.random() * 0.55,
        star: idx % 9 === 0,
        rot: Math.random() * Math.PI * 2,
        rotS: (Math.random() - 0.5) * 0.015,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function drawStar(c, x, y, outerR, rot) {
    var innerR = outerR * 0.26;
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.beginPath();
    for (var k = 0; k < 8; k++) {
      var ang = (k * Math.PI) / 4;
      var rad = k % 2 === 0 ? outerR : innerR;
      var px = Math.cos(ang) * rad;
      var py = Math.sin(ang) * rad;
      if (k === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
    c.restore();
  }

  function triggerBurst() {
    if (prefersReduced) return;
    var cx = window.innerWidth * 0.5;
    var cy = window.innerHeight * 0.46;
    var pal = ['#f5d896', '#fbf5ea', '#e4b660', '#ff8b98', '#c8f0df'];
    for (var k = 0; k < 38; k++) {
      var ang = (Math.PI * 2 * k) / 38 + (Math.random() - 0.5) * 0.25;
      var spd = 2.4 + Math.random() * 5.6;
      bursts.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.5,
        size: 5 + Math.random() * 9,
        life: 0,
        maxLife: 48 + Math.random() * 34,
        color: pal[Math.floor(Math.random() * pal.length)],
        rot: Math.random() * Math.PI,
      });
    }
  }

  function tickSnow() {
    ctx.clearRect(0, 0, width, height);
    time += 0.012;

    if (snowEnabled && !prefersReduced) {
      for (var k = 0; k < flakes.length; k++) {
        var f = flakes[k];
        f.y += f.sy;
        f.x += f.sx + Math.sin(time + f.phase) * 0.28;
        f.rot += f.rotS;
        if (f.y > height + 16) {
          f.y = -12;
          f.x = Math.random() * width;
        }
        if (f.x > width + 16) f.x = -12;
        if (f.x < -16) f.x = width + 12;

        ctx.fillStyle = f.star
          ? 'rgba(245,216,150,' + (f.op * 0.85).toFixed(2) + ')'
          : 'rgba(251,245,234,' + f.op.toFixed(2) + ')';
        if (f.star) drawStar(ctx, f.x, f.y, f.r, f.rot);
        else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    if (bursts.length > 0) {
      var alive = [];
      for (var b = 0; b < bursts.length; b++) {
        var s = bursts[b];
        s.life += 1;
        if (s.life >= s.maxLife) continue;
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.08;
        s.vx *= 0.985;
        s.rot += 0.04;
        ctx.save();
        ctx.globalAlpha = 1 - s.life / s.maxLife;
        ctx.fillStyle = s.color;
        drawStar(ctx, s.x, s.y, s.size, s.rot);
        ctx.restore();
        alive.push(s);
      }
      bursts = alive;
    }

    window.requestAnimationFrame(tickSnow);
  }

  window.addEventListener('resize', function () {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  createFlakes();
  tickSnow();

  // ---------- YouTube IFrame API (Christmas EveL starting at 2:28) ----------
  function syncPlayerUI() {
    if (isPlaying) {
      vinylBadge.classList.add('is-playing');
      iconPlay.classList.add('hidden');
      iconPause.classList.remove('hidden');
      playPauseBtn.setAttribute('aria-label', 'Pausar música');
    } else {
      vinylBadge.classList.remove('is-playing');
      iconPlay.classList.remove('hidden');
      iconPause.classList.add('hidden');
      playPauseBtn.setAttribute('aria-label', 'Tocar música');
    }

    if (isMuted || volume === 0) {
      iconVolOn.classList.add('hidden');
      iconVolOff.classList.remove('hidden');
    } else {
      iconVolOn.classList.remove('hidden');
      iconVolOff.classList.add('hidden');
    }
  }

  function initYouTubePlayer() {
    if (!window.YT || !window.YT.Player || player) return;
    player = new window.YT.Player('ytPlayerMount', {
      width: '100%',
      height: '100%',
      videoId: VIDEO_ID,
      playerVars: {
        autoplay: 0,
        start: START_SECONDS,
        controls: 1,
        loop: 0,
        modestbranding: 1,
        rel: 0,
        playsinline: 1,
      },
      events: {
        onReady: function (event) {
          player = event.target;
          playerReady = true;
          try {
            player.setVolume(volume);
          } catch (e) {}
          if (pendingPlay) {
            pendingPlay = false;
            try {
              player.unMute();
              player.setVolume(volume);
              player.seekTo(START_SECONDS, true);
              player.playVideo();
            } catch (e) {}
          }
        },
        onStateChange: function (event) {
          if (!window.YT) return;
          if (event.data === window.YT.PlayerState.PLAYING) {
            isPlaying = true;
            musicArtistLabel.textContent = MESSAGE.songArtist;
          } else if (event.data === window.YT.PlayerState.PAUSED) {
            isPlaying = false;
          } else if (event.data === window.YT.PlayerState.ENDED) {
            try {
              player.seekTo(START_SECONDS, true);
              player.playVideo();
            } catch (e) {}
          }
          syncPlayerUI();
        },
        onError: function () {
          isPlaying = false;
          musicArtistLabel.textContent = 'Abra no YouTube para ouvir';
          syncPlayerUI();
        },
      },
    });
  }

  window.onYouTubeIframeAPIReady = initYouTubePlayer;
  if (window.YT && window.YT.Player) {
    initYouTubePlayer();
  } else {
    var ytScript = document.createElement('script');
    ytScript.src = 'https://www.youtube.com/iframe_api';
    ytScript.async = true;
    document.head.appendChild(ytScript);
  }

  function playFromGesture() {
    if (player && playerReady && typeof player.playVideo === 'function') {
      try {
        player.unMute();
        player.setVolume(volume);
        player.seekTo(START_SECONDS, true);
        player.playVideo();
        isMuted = false;
        isPlaying = true;
        syncPlayerUI();
      } catch (e) {
        pendingPlay = true;
      }
    } else {
      pendingPlay = true;
    }
  }

  // ---------- Open / Close Card ----------
  function openCard() {
    if (isOpening || isOpen) return;
    isOpening = true;
    playFromGesture();
    triggerBurst();
    envelopeBtn.classList.add('is-opening');
    envelopeBtn.disabled = true;
    openCtaBtn.disabled = true;
    openCtaLabel.textContent = 'Abrindo carta...';

    window.setTimeout(function () {
      isOpen = true;
      isOpening = false;
      envelopeScreen.classList.add('hidden');
      envBgLayer.classList.add('hidden');
      collageScreen.classList.remove('hidden');
      musicDock.classList.remove('hidden');
      if (showVideo) ytHolder.classList.add('is-visible');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 680);
  }

  function closeCard() {
    isOpen = false;
    isOpening = false;
    showVideo = false;
    ytHolder.classList.remove('is-visible');
    videoToggleBtn.classList.remove('is-active');
    musicDock.classList.add('hidden');
    collageScreen.classList.add('hidden');
    envBgLayer.classList.remove('hidden');
    envelopeScreen.classList.remove('hidden');
    envelopeBtn.classList.remove('is-opening');
    envelopeBtn.disabled = false;
    openCtaBtn.disabled = false;
    openCtaLabel.textContent = 'Clique na carta para abrir';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  envelopeBtn.addEventListener('click', openCard);
  openCtaBtn.addEventListener('click', openCard);
  closeCardBtn.addEventListener('click', closeCard);

  snowToggleBtn.addEventListener('click', function () {
    snowEnabled = !snowEnabled;
    snowToggleBtn.classList.toggle('is-active', snowEnabled);
    snowToggleLabel.textContent = snowEnabled ? 'Neve ligada' : 'Neve desligada';
  });

  // ---------- Music Controls ----------
  playPauseBtn.addEventListener('click', function () {
    if (!player || !playerReady) {
      pendingPlay = true;
      return;
    }
    if (isPlaying) {
      player.pauseVideo();
    } else {
      player.unMute();
      isMuted = false;
      player.playVideo();
      isPlaying = true;
      syncPlayerUI();
    }
  });

  restartBtn.addEventListener('click', function () {
    if (!player || !playerReady) return;
    player.seekTo(START_SECONDS, true);
    player.unMute();
    isMuted = false;
    player.playVideo();
    isPlaying = true;
    syncPlayerUI();
  });

  muteBtn.addEventListener('click', function () {
    if (!player || !playerReady) return;
    if (isMuted) {
      player.unMute();
      isMuted = false;
    } else {
      player.mute();
      isMuted = true;
    }
    syncPlayerUI();
  });

  volumeSlider.addEventListener('input', function (e) {
    volume = Number(e.target.value);
    if (!player || !playerReady) return;
    player.setVolume(volume);
    if (volume === 0) {
      player.mute();
      isMuted = true;
    } else if (isMuted) {
      player.unMute();
      isMuted = false;
    }
    syncPlayerUI();
  });

  videoToggleBtn.addEventListener('click', function () {
    showVideo = !showVideo;
    ytHolder.classList.toggle('is-visible', showVideo && isOpen);
    videoToggleBtn.classList.toggle('is-active', showVideo);
  });

  // ---------- Lightbox ----------
  function showLightbox(index) {
    currentArtworkIndex = (index + ARTWORKS.length) % ARTWORKS.length;
    var art = ARTWORKS[currentArtworkIndex];
    lightboxImg.src = art.src;
    lightboxImg.alt = art.alt;
    lightboxTitle.textContent = art.title;
    lightboxCount.textContent = currentArtworkIndex + 1 + ' / ' + ARTWORKS.length;
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function hideLightbox() {
    lightbox.classList.add('hidden');
    currentArtworkIndex = -1;
    document.body.style.overflow = '';
  }

  var tiles = document.querySelectorAll('[data-artwork-id]');
  for (var t = 0; t < tiles.length; t++) {
    tiles[t].addEventListener('click', function () {
      var id = this.getAttribute('data-artwork-id');
      for (var j = 0; j < ARTWORKS.length; j++) {
        if (ARTWORKS[j].id === id) {
          showLightbox(j);
          break;
        }
      }
    });
  }

  lightboxClose.addEventListener('click', hideLightbox);
  lightboxPrev.addEventListener('click', function () {
    if (currentArtworkIndex >= 0) showLightbox(currentArtworkIndex - 1);
  });
  lightboxNext.addEventListener('click', function () {
    if (currentArtworkIndex >= 0) showLightbox(currentArtworkIndex + 1);
  });
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) hideLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (currentArtworkIndex < 0) return;
    if (e.key === 'Escape') hideLightbox();
    else if (e.key === 'ArrowRight') showLightbox(currentArtworkIndex + 1);
    else if (e.key === 'ArrowLeft') showLightbox(currentArtworkIndex - 1);
  });

  // ---------- Single PNG Poster Export ----------
  function loadImg(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () {
        resolve(img);
      };
      img.onerror = function () {
        reject(new Error('Erro ao carregar ' + src));
      };
      img.src = src;
    });
  }

  function roundRect(c, x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rad, y);
    c.arcTo(x + w, y, x + w, y + h, rad);
    c.arcTo(x + w, y + h, x, y + h, rad);
    c.arcTo(x, y + h, x, y, rad);
    c.arcTo(x, y, x + w, y, rad);
    c.closePath();
  }

  function drawCover(c, img, x, y, w, h, r, fx, fy) {
    var ir = img.naturalWidth / img.naturalHeight;
    var br = w / h;
    var sx = 0,
      sy = 0,
      sw = img.naturalWidth,
      sh = img.naturalHeight;
    if (ir > br) {
      sw = img.naturalHeight * br;
      sx = (img.naturalWidth - sw) * fx;
    } else {
      sh = img.naturalWidth / br;
      sy = (img.naturalHeight - sh) * fy;
    }
    c.save();
    roundRect(c, x, y, w, h, r);
    c.clip();
    c.drawImage(img, sx, sy, sw, sh, x, y, w, h);
    c.restore();

    c.save();
    roundRect(c, x, y, w, h, r);
    c.strokeStyle = 'rgba(228,182,96,0.65)';
    c.lineWidth = 3;
    c.stroke();
    c.restore();
  }

  function drawHollyCanvas(c, cx, cy, sc) {
    c.save();
    c.translate(cx, cy);
    c.scale(sc, sc);
    c.fillStyle = '#1f5b42';
    c.strokeStyle = '#0f3525';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-4, 4);
    c.quadraticCurveTo(-18, -14, -42, -2);
    c.quadraticCurveTo(-30, 8, -26, 16);
    c.quadraticCurveTo(-12, 14, -4, 4);
    c.fill();
    c.stroke();

    c.fillStyle = '#276c4f';
    c.beginPath();
    c.moveTo(4, 4);
    c.quadraticCurveTo(18, -14, 42, -2);
    c.quadraticCurveTo(30, 8, 26, 16);
    c.quadraticCurveTo(12, 14, 4, 4);
    c.fill();
    c.stroke();

    var berries = [
      [0, -2, 7],
      [-6, 7, 6.2],
      [6, 7, 6.2],
    ];
    for (var b = 0; b < berries.length; b++) {
      c.fillStyle = '#c92436';
      c.beginPath();
      c.arc(berries[b][0], berries[b][1], berries[b][2], 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = '#6e0f1c';
      c.lineWidth = 1.4;
      c.stroke();
      c.fillStyle = '#ffd1d6';
      c.beginPath();
      c.arc(berries[b][0] - 2, berries[b][1] - 2, 1.8, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  function wrapLines(c, text, maxW) {
    var words = text.split(' ');
    var lines = [];
    var cur = '';
    for (var w = 0; w < words.length; w++) {
      var test = cur ? cur + ' ' + words[w] : words[w];
      if (c.measureText(test).width > maxW && cur) {
        lines.push(cur);
        cur = words[w];
      } else cur = test;
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function exportPoster() {
    if (exporting) return;
    exporting = true;
    downloadBtn.disabled = true;
    downloadLabel.textContent = 'Gerando imagem...';

    var readyFonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    var slotOrder = [
      'top-left',
      'top-center',
      'top-right',
      'mid-left',
      'mid-right',
      'bottom-left',
      'bottom-right',
    ];

    readyFonts
      .then(function () {
        return Promise.all(
          slotOrder.map(function (s) {
            return loadImg(BY_SLOT[s].src);
          })
        );
      })
      .then(function (imgs) {
        var imgMap = {};
        for (var idx = 0; idx < slotOrder.length; idx++) {
          imgMap[slotOrder[idx]] = imgs[idx];
        }

        var W = 1800,
          H = 1980;
        var off = document.createElement('canvas');
        off.width = W;
        off.height = H;
        var c = off.getContext('2d');

        var bg = c.createLinearGradient(0, 0, W, H);
        bg.addColorStop(0, '#6e1220');
        bg.addColorStop(0.5, '#19372e');
        bg.addColorStop(1, '#5a0f1a');
        c.fillStyle = bg;
        c.fillRect(0, 0, W, H);

        roundRect(c, 42, 42, W - 84, H - 84, 34);
        c.fillStyle = '#10181d';
        c.fill();
        c.strokeStyle = 'rgba(245,216,150,0.55)';
        c.lineWidth = 4;
        c.stroke();

        c.fillStyle = '#f5d896';
        drawStar(c, 96, 94, 16, 0);
        drawStar(c, W - 96, 94, 14, 0);
        drawStar(c, 94, H - 92, 12, 0);
        drawStar(c, W - 94, H - 92, 15, 0);

        c.font = 'italic 600 34px "Playfair Display", Georgia, serif';
        c.textBaseline = 'middle';
        c.textAlign = 'left';
        c.fillText('Edição Especial de Natal', 128, 96);

        c.fillStyle = 'rgba(251,245,234,0.78)';
        c.font = '500 26px "Plus Jakarta Sans", system-ui, sans-serif';
        c.textAlign = 'right';
        c.fillText(MESSAGE.dateLabel + ' · Com carinho, ' + MESSAGE.sender, W - 128, 96);

        var ix = 80,
          iw = W - 160,
          gap = 24;
        var row1Y = 148,
          row1H = 590,
          c3 = (iw - gap * 2) / 3;
        ['top-left', 'top-center', 'top-right'].forEach(function (s, idx) {
          drawCover(c, imgMap[s], ix + idx * (c3 + gap), row1Y, c3, row1H, 20, BY_SLOT[s].focusX, BY_SLOT[s].focusY);
        });

        var row2Y = row1Y + row1H + gap,
          row2H = 560,
          sideW = 476;
        var centerW = iw - sideW * 2 - gap * 2;
        var centerX = ix + sideW + gap;
        drawCover(c, imgMap['mid-left'], ix, row2Y, sideW, row2H, 20, BY_SLOT['mid-left'].focusX, BY_SLOT['mid-left'].focusY);

        roundRect(c, centerX, row2Y, centerW, row2H, 22);
        c.fillStyle = '#fbf5ea';
        c.fill();
        c.strokeStyle = '#e4b660';
        c.lineWidth = 6;
        c.stroke();

        roundRect(c, centerX + 16, row2Y + 16, centerW - 32, row2H - 32, 14);
        c.strokeStyle = 'rgba(181,31,48,0.38)';
        c.lineWidth = 2;
        c.stroke();

        c.fillStyle = 'rgba(181,31,48,0.72)';
        drawStar(c, centerX + 42, row2Y + 42, 11, 0);
        drawStar(c, centerX + centerW - 42, row2Y + 42, 11, 0);
        c.fillStyle = 'rgba(156,114,40,0.72)';
        drawStar(c, centerX + 42, row2Y + row2H - 42, 11, 0);
        drawStar(c, centerX + centerW - 42, row2Y + row2H - 42, 11, 0);

        var mcx = centerX + centerW / 2;
        drawHollyCanvas(c, mcx, row2Y + 88, 1.18);

        c.fillStyle = '#7f1220';
        c.textAlign = 'center';
        c.textBaseline = 'top';
        c.font = '800 36px "Playfair Display", Georgia, serif';
        var tLines = wrapLines(c, MESSAGE.title.toUpperCase(), centerW - 88);
        var cy = row2Y + 132;
        for (var tl = 0; tl < tLines.length; tl++) {
          c.fillText(tLines[tl], mcx, cy);
          cy += 46;
        }

        cy += 16;
        c.strokeStyle = 'rgba(181,31,48,0.4)';
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(mcx - 96, cy);
        c.lineTo(mcx - 24, cy);
        c.moveTo(mcx + 24, cy);
        c.lineTo(mcx + 96, cy);
        c.stroke();
        c.fillStyle = '#c79333';
        drawStar(c, mcx, cy, 9, 0);

        cy += 34;
        c.fillStyle = '#3b2322';
        c.font = '500 28px "Plus Jakarta Sans", system-ui, sans-serif';
        var bLines = wrapLines(c, MESSAGE.body, centerW - 94);
        for (var bl = 0; bl < bLines.length; bl++) {
          c.fillText(bLines[bl], mcx, cy);
          cy += 42;
        }

        cy += 22;
        c.fillStyle = '#b51f30';
        c.font = 'italic 600 34px "Playfair Display", Georgia, serif';
        c.fillText(MESSAGE.signature, mcx, cy);

        drawCover(c, imgMap['mid-right'], centerX + centerW + gap, row2Y, sideW, row2H, 20, BY_SLOT['mid-right'].focusX, BY_SLOT['mid-right'].focusY);

        var row3Y = row2Y + row2H + gap,
          row3H = 492,
          c2 = (iw - gap) / 2;
        ['bottom-left', 'bottom-right'].forEach(function (s, idx) {
          drawCover(c, imgMap[s], ix + idx * (c2 + gap), row3Y, c2, row3H, 20, BY_SLOT[s].focusX, BY_SLOT[s].focusY);
        });

        c.fillStyle = 'rgba(251,245,234,0.58)';
        c.font = '500 22px "Plus Jakarta Sans", system-ui, sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('Trilha sonora: ' + MESSAGE.songTitle + ' · ' + MESSAGE.songArtist, W / 2, H - 92);

        return new Promise(function (resolve, reject) {
          off.toBlob(
            function (blob) {
              if (!blob) {
                reject(new Error('Falha ao gerar PNG'));
                return;
              }
              var url = URL.createObjectURL(blob);
              var a = document.createElement('a');
              a.href = url;
              a.download = 'cartao-de-natal-liz.png';
              document.body.appendChild(a);
              a.click();
              a.remove();
              window.setTimeout(function () {
                URL.revokeObjectURL(url);
              }, 1500);
              resolve();
            },
            'image/png',
            0.95
          );
        });
      })
      .then(function () {
        downloadLabel.textContent = 'Imagem salva';
        window.setTimeout(function () {
          downloadLabel.textContent = 'Baixar imagem única';
        }, 2600);
      })
      .catch(function () {
        downloadLabel.textContent = 'Tentar novamente';
        window.setTimeout(function () {
          downloadLabel.textContent = 'Baixar imagem única';
        }, 3000);
      })
      .finally(function () {
        exporting = false;
        downloadBtn.disabled = false;
      });
  }

  downloadBtn.addEventListener('click', exportPoster);
})();
