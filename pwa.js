// Cài app lên máy. Chỉ có ở bản đưa lên mạng.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
  navigator.serviceWorker.ready.then(async () => { // tải dần dữ liệu tập viết để dùng khi mất mạng
    if (navigator.connection?.saveData) return;
    await new Promise(r => setTimeout(r, 4000));
    for (const f of [...Array.from({ length: 23 }, (_, i) => `hs/${i + 1}.webp`), ...Array.from({ length: 48 }, (_, i) => `hz/${i}.json`)]) try { await fetch(f); } catch { break; }
  });
}
{
  const b = document.getElementById('inst'), app = matchMedia('(display-mode: standalone)').matches || navigator.standalone, ios = /iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let ask; addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; b.hidden = false; }); addEventListener('appinstalled', () => b.hidden = true);
  if (ios && !app) b.hidden = false;
  b.onclick = async () => { if (ask) { ask.prompt(); await ask.userChoice; ask = null; b.hidden = true; } else { const h = document.getElementById('insth'); h.hidden = !h.hidden; } };
}
