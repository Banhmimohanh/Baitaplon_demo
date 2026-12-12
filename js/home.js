(() => {
  'use strict';
  const root = document.documentElement;
  const one = (selector) => document.querySelector(selector);
  const all = (selector) => Array.from(document.querySelectorAll(selector));
  const mobile = matchMedia('(max-width: 1023px)');
  const phone = matchMedia('(max-width: 599px)');

  // Both passes and the menu texture share the same clock.
  const videos = all('video');
  const [master, ...followers] = videos;
  for (const video of followers) video.poster = master.poster;

  function synchronize() {
    if (reducedMotion.matches) return;
    for (const video of followers) {
      if (video.readyState >= 1 && Math.abs(video.currentTime - master.currentTime) > 0.12) {
        video.currentTime = master.currentTime;
      }
    }
  }
  function playback() {
    for (const video of videos) {
      video.muted = true;
      if (reducedMotion.matches) {
        video.removeAttribute('autoplay');
        video.pause();
      } else {
        video.autoplay = true;
        if (video.paused) video.play().catch(() => {});
      }
    }
  }
  master.addEventListener('timeupdate', synchronize);
  playback();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      playback();
      synchronize();
    }
  });
  document.addEventListener('pointerdown', playback, { once: true });

  let offline = false;
  function fallback() {
    if (offline) return;
    offline = true;
    videos.forEach((v) => (v.src = 'assets/media/plate.mp4'));
    playback();
  }
  videos.forEach((v) => v.addEventListener('error', fallback, { once: true }));
  if (!navigator.onLine || videos.some((v) => v.error)) fallback();
  setTimeout(() => {
    if (videos.some((v) => v.readyState < 2)) fallback();
  }, 4000);
  // Each disclosure group has at most one expanded item.
  const navigation = one('nav');
  const burger = one('.burger');
  const menu = one('#menu');
  const menuState = () => document.body.classList.contains('nav-open');
  const desktopButtons = all('.dropdown button');
  const mobileButtons = all('button.mrow');

  function expand(buttons, selected = null) {
    for (const button of buttons) {
      const on = button === selected;
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      button.setAttribute('aria-expanded', String(on));
      if (buttons === desktopButtons) panel.hidden = !on;
      else panel.inert = !on;
    }
  }
  for (const buttons of [desktopButtons, mobileButtons]) {
    for (const button of buttons) {
      button.addEventListener('click', () => {
        expand(buttons, button.getAttribute('aria-expanded') === 'true' ? null : button);
      });
    }
  }
  function setMenu(open) {
    if (menuState() === open) return;
    if (!open && menu.contains(document.activeElement)) {
      (mobile.matches ? burger : one('.logo')).focus({ preventScroll: true });
    }
    document.body.classList.toggle('nav-open', open);
    menu.inert = !open;
    menu.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    burger.setAttribute('aria-expanded', String(open));
    one('.hero').inert = open;
    one('.stats').inert = open;
    expand(mobileButtons);
    if (open) {
      playback();
      synchronize();
    }
  }
  burger.addEventListener('click', () => setMenu(!menuState()));
  document.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
    if (!event.target.closest('.dropdown button')) expand(desktopButtons);
  });
  document.addEventListener('focusin', (event) => {
    if (!navigation.contains(event.target)) expand(desktopButtons);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (menuState()) {
        setMenu(false);
        burger.focus({ preventScroll: true });
      }
      const active = one('.dropdown [aria-expanded="true"]');
      if (active) {
        expand(desktopButtons);
        active.focus({ preventScroll: true });
      }
    }
    if (event.key === 'Tab' && menuState()) {
      const first = one('.logo');
      const last = one('.btn-menu');
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  mobile.addEventListener('change', () => {
    setMenu(false);
    expand(desktopButtons);
  });

  // Measure the computed length once, after layout. Animation offsets use
  // the same design units as the stylesheet, including fractional sizes.
  const running = [];
  let started = false;
  let deadline;
  function finishIntro() {
    clearTimeout(deadline);
    root.classList.remove('intro');
    for (const motion of running) motion.cancel();
    running.length = 0;
  }
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) finishIntro();
    playback();
  });
  if (!root.classList.contains('intro')) return;
  deadline = setTimeout(finishIntro, 4000);

  function startIntro() {
    if (started || !root.classList.contains('intro')) return;
    started = true;
    const probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;visibility:hidden;width:calc(100 * var(--s));height:0';
    document.body.append(probe);
    const s = probe.getBoundingClientRect().width / 100;
    probe.remove();

    const ms = phone.matches ? 860 : 1000;
    const EXPO = 'cubic-bezier(.16,1,.3,1)';
    const QUINT = 'cubic-bezier(.22,1,.36,1)';
    const QUART = 'cubic-bezier(.25,1,.5,1)';
    const TYPE = 'cubic-bezier(.22,.85,.24,1)';
    const rise = (amount) => [
      { opacity: 0, transform: 'translateY(' + amount * s + 'px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ];
    const wipe = [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }];

    function cue(selector, frames, time, duration, easing, stagger = 0) {
      all(selector).forEach((element, i) => {
        const motion = element.animate(frames, {
          delay: ms * (time + i * stagger),
          duration: ms * duration,
          easing,
          fill: 'both',
        });
        running.push(motion);
      });
    }
    try {
      cue(
        '.logo',
        [
          { opacity: 0, transform: 'scale(.9)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        0,
        0.7,
        EXPO
      );
      cue('.nav-link', rise(7), 0.12, 0.62, QUINT, 0.055);
      cue('.burger', [{ opacity: 0 }, { opacity: 1 }], 0.18, 0.55, QUART);
      cue('.btn-top', wipe, 0.28, 0.66, EXPO);
      cue(
        'h1 .ln > span',
        [{ transform: 'translateY(120%)' }, { transform: 'translateY(0)' }],
        0.34,
        0.98,
        TYPE,
        0.09
      );
      cue('.sub', rise(14), 0.74, 0.72, QUINT);
      cue('.btn-cta', wipe, 0.9, 0.7, EXPO);
      cue('.rule', [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], 0.98, 0.6, QUART, 0.07);
      cue('.num', rise(12), 1.04, 0.66, QUINT, 0.085);
      cue('.lab', rise(10), 1.1, 0.62, QUINT, 0.085);
      Promise.all(running.map((a) => a.finished)).then(finishIntro, finishIntro);
    } catch {
      finishIntro();
    }
  }
  let scheduled = false;
  function scheduleIntro() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(startIntro);
    setTimeout(startIntro, 1200);
  }
  // Trigger font selection before reading the FontFaceSet's ready promise.
  one('h1').getBoundingClientRect();
  if (document.fonts) document.fonts.ready.then(scheduleIntro, scheduleIntro);
  else scheduleIntro();
  setTimeout(scheduleIntro, 1000);
})();

const base = './';
loadData()
  .then(() => {
    ['chapters', 'attackScenarios', 'awarenessQuestions'].forEach((table, i) => {
      document.querySelectorAll('.num')[i].textContent = String(available(table).length).padStart(
        2,
        '0'
      );
    });
    if (user)
      document.querySelectorAll('.btn-top,.btn-menu').forEach((a) => {
        a.href = 'html/' + user.role + '-dashboard.html';
        a.querySelector('span').textContent = 'Vào hệ thống';
      });
  })
  .catch(() => {
    document.querySelector('.sub').textContent =
      'Không tải được dữ liệu. Kiểm tra bộ nhớ trình duyệt và tải lại trang.';
  });
