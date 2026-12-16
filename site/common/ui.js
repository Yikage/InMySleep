// In My Sleep: shared UI helpers. Simple button blips only (WebAudio), per THEME.md.
(() => {
  let ctx = null, muted = false;
  try { muted = localStorage.getItem('ims-muted') === '1'; } catch (e) {}
  function blip(freq = 660, len = 0.06, type = 'sine', vol = 0.08) {
    if (muted) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len + 0.02);
    } catch (e) {}
  }
  function setMuted(m) { muted = m; try { localStorage.setItem('ims-muted', m ? '1' : '0'); } catch (e) {} }
  // every .btn blips on press; links wait a moment so the blip is heard
  document.addEventListener('click', e => {
    const b = e.target.closest('.btn,[data-blip]');
    if (!b || b.disabled) return;
    blip(b.dataset.freq ? +b.dataset.freq : 660);
    if (b.tagName === 'A' && b.href && !e.metaKey && !e.ctrlKey && b.target !== '_blank') {
      e.preventDefault(); document.body.classList.add('leaving'); setTimeout(() => { location.href = b.href; }, 120);
    }
  });
  // coming back via the browser's back button can restore a faded page from cache
  addEventListener('pageshow', () => document.body && document.body.classList.remove('leaving'));
  window.IMS = { blip, setMuted, isMuted: () => muted,
    best(key, v) { try { const k = 'ims-best-' + key; const o = +(localStorage.getItem(k) || 0); if (v != null && v > o) { localStorage.setItem(k, v); return v; } return o; } catch (e) { return v || 0; } } };
})();
