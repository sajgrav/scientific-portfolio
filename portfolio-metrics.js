// Only send fixed public page paths and referring origins. Never load remote code.
(() => {
  'use strict';
  if (location.origin !== 'https://sajgrav.github.io' ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  const url = location.pathname.replace(/\/index\.html$/, '/');
  const pages = [
    "/scientific-portfolio/",
    "/scientific-portfolio/labs/biochem-lab.html",
    "/scientific-portfolio/labs/cell-polarity.html",
    "/scientific-portfolio/labs/lab-maths-tutor.html",
    "/scientific-portfolio/greenhouse/ecosim.html",
    "/scientific-portfolio/fun/wavi.html",
    "/scientific-portfolio/fun/plasma-viewer.html",
    "/scientific-portfolio/fun/fewier-viewer-3d.html",
    "/scientific-portfolio/notebook.html",
    "/scientific-portfolio/pixie-palette.html"
];
  if (!pages.includes(url)) return;
  let referrer = '';
  try {
    const source = new URL(document.referrer);
    if (['http:', 'https:'].includes(source.protocol)) referrer = source.origin;
  } catch { /* direct visit */ }
  const page = { website: '0bbdf741-31ea-4323-94b3-831d4067869d',
    hostname: location.hostname, url, referrer };
  function send(payload) {
    fetch('https://gateway.umami.is/api/send', {
      method: 'POST', credentials: 'omit', redirect: 'error',
      referrerPolicy: 'no-referrer', keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({type: 'event', payload})
    }).catch(() => {}); // Analytics failures must never interrupt a lab.
  }
  let counted = false;
  let start = null;
  function visibility() {
    if (document.visibilityState === 'visible') {
      if (!counted) { send(page); counted = true; }
      if (start === null) start = performance.now();
    } else if (start !== null) {
      const seconds = Math.floor((performance.now() - start) / 1000);
      start = null;
      if (seconds >= 1) send({...page, name: 'Visible time', data: {seconds}});
    }
  }
  document.addEventListener('visibilitychange', visibility);
  visibility();
})();
