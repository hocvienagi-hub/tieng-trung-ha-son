// Đăng ký, đăng nhập bằng số điện thoại và mã khóa; lưu tiến độ, bài tự tạo, lịch sử học lên tài khoản.
{
const $ = i => document.getElementById(i), get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const C = window.HS_CFG || {}, SES = 'hason-acc', OLD = 'hason-v1';
const uuid = () => [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join('');
const device = get('hason-dev') || (() => { const d = uuid(); put('hason-dev', d); return d; })();
const label = (/iPhone|iPad|Android|Windows|Macintosh|Linux/.exec(navigator.userAgent)?.[0] || 'Máy khác') + (matchMedia('(display-mode: standalone)').matches || navigator.standalone ? ', app đã cài' : ', trình duyệt');
async function rpc(fn, args) {
  const ctl = new AbortController, t = setTimeout(() => ctl.abort(), 25000);
  try {
    const r = await fetch(`${C.url}/rest/v1/rpc/${fn}`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: C.key }, body: JSON.stringify(args), signal: ctl.signal });
    if (!r.ok) throw { net: 1 }; const o = await r.json(); if (o?.err) throw { err: o.err }; return o;
  } catch (e) { throw e?.err ? e : { net: 1 }; } finally { clearTimeout(t); }
}
const ERR = {
  sdt: 'Số điện thoại chưa đúng. Nhập số di động Việt Nam gồm 10 số.', ten: 'Hãy nhập họ tên người học.', mk_ngan: 'Mật khẩu cần từ 6 ký tự.',
  sdt_da_co: 'Số điện thoại này đã có tài khoản. Hãy chọn Đăng nhập.', ma_sai: 'Mã khóa chưa đúng. Hãy kiểm tra lại từng ký tự.', ma_da_dung: 'Mã khóa này đã được dùng cho một tài khoản khác. Hãy liên hệ trung tâm để nhận mã mới.',
  ma_khoa: 'Mã khóa của tài khoản này đang bị khóa. Hãy liên hệ trung tâm.', sai_mk: 'Số điện thoại hoặc mật khẩu chưa đúng.', khong_khop: 'Số điện thoại và mã khóa không khớp nhau.',
  thu_nhieu: 'Đã nhập sai nhiều lần. Hãy chờ 15 phút rồi thử lại.', het_phien: 'Tài khoản đã được đăng nhập ở máy khác hoặc vừa đổi mật khẩu. Hãy đăng nhập lại, kết quả học vẫn còn đủ.',
};
const why = e => ERR[e?.err] || 'Chưa kết nối được máy chủ. Hãy kiểm tra mạng rồi thử lại.';

/* ---------- tài khoản đang mở ---------- */
let ses = get(SES), app = null, busy = null, again = false, timer = 0, state = { last: 0, fail: false }, watch = () => {};
const K = s => `${OLD}-${ses.id}${s || ''}`, Q = () => get(K('-q')) || { p: 0, decks: {}, logs: [] };
const setQ = q => put(K('-q'), q), later = ms => { clearTimeout(timer); timer = setTimeout(sync, ms); };
const pending = () => { const q = Q(); return !!(q.p || q.logs.length || Object.keys(q.decks).length); };

async function sync() {
  if (!ses || !app) return; if (busy) { again = true; return busy; }
  busy = (async () => {
    const q = Q(), me = ses, ids = Object.keys(q.decks).slice(0, 40), logs = q.logs.slice(0, 500), all = app.decks();
    const args = { token: ses.token, progress: q.p ? app.progress() : null, pulled: !!state.last, since: get(K('-cur')), logs, decks: ids.map(id => ({ id, mt: q.decks[id], body: all.find(d => d.id === id) || null })) };
    try {
      const o = await rpc('hs_sync', args); if (ses !== me) return;
      const n = Q(); if (n.p === q.p) n.p = 0; for (const id of ids) if (n.decks[id] === q.decks[id]) delete n.decks[id]; const sent = new Set(logs.map(l => l.id)); n.logs = n.logs.filter(l => !sent.has(l.id)); setQ(n);
      put(K('-cur'), o.now); ses.name = o.name; ses.phone = o.phone; put(SES, ses); put(K('-log'), { total: o.log_total, list: o.logs });
      app.merge(o.progress, !n.p, o.decks.filter(d => !(d.id in n.decks))); state = { last: Date.now(), fail: false }; if (pending()) again = true;
    } catch (e) {
      if (ses !== me) return;
      if (e.err === 'het_phien' || e.err === 'ma_khoa') { localStorage.removeItem(SES); put('hason-msg', ERR[e.err]); location.reload(); return; }
      state.fail = true; again = false; if (pending()) later(30000);
    }
  })();
  await busy; busy = null; watch(); if (again) { again = false; later(300); }
}

window.HSAcc = {
  get key() { return K(); },
  attach(a) { app = a; sync(); addEventListener('online', () => later(500)); document.addEventListener('visibilitychange', () => { if (document.hidden ? pending() : Date.now() - state.last > 60000) sync(); }); setInterval(() => { if (!document.hidden) sync(); }, 300000); },
  saved() { const q = Q(); q.p = Date.now() + Math.random(); setQ(q); later(1500); },
  deck(id) { const q = Q(); q.decks[id] = Date.now(); setQ(q); later(1500); },
  log(unit, title, act, stars) { const q = Q(); q.logs.push({ id: uuid(), at: Date.now(), unit, title, act, stars }); setQ(q); later(1500); },
  history() { const g = get(K('-log')) || { total: 0, list: [] }, q = Q().logs, have = new Set(g.list.map(l => l.id)), n = q.filter(l => !have.has(l.id)); return { total: g.total + n.length, list: [...n, ...g.list].sort((a, b) => b.at - a.at) }; },
  older: before => rpc('hs_history', { token: ses.token, before }).then(o => o.logs),
  get who() { return { name: ses.name, phone: ses.phone }; },
  get status() { return pending() ? state.fail ? 'Chưa có mạng. Kết quả đang giữ trên máy và sẽ tự lưu khi có mạng.' : 'Đang lưu lên tài khoản...' : state.last ? 'Đã lưu lên tài khoản lúc ' + new Date(state.last).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + '.' : state.fail ? 'Đang học ngoại tuyến. Kết quả sẽ tự lưu khi có mạng.' : 'Đang kiểm tra tài khoản...'; },
  onstatus(f) { watch = f; },
  async logout() {
    if (busy) await busy; await sync(); if (pending()) return false; // còn kết quả chưa gửi được thì chưa cho thoát
    try { await rpc('hs_logout', { token: ses.token }); } catch { } localStorage.removeItem(SES); location.reload(); return true;
  },
};

/* ---------- mở app hoặc hiện màn đăng nhập ---------- */
function open() {
  // Kết quả học từ trước khi có tài khoản được chuyển vào tài khoản đầu tiên đăng nhập trên máy này.
  const old = get(OLD), od = get(OLD + '-decks');
  if (old || od) {
    const q = Q(), cur = get(K()) || { stars: {}, weak: {}, days: [] }, decks = get(K('-decks')) || [];
    if (old) { for (const [u, a] of Object.entries(old.stars || {})) for (const [k, n] of Object.entries(a)) (cur.stars[u] ||= {})[k] = Math.max(cur.stars[u][k] || 0, n); cur.weak = { ...old.weak, ...cur.weak }; cur.days = [...new Set([...(old.days || []), ...cur.days])].sort(); q.p = Date.now(); }
    for (const d of od || []) if (!decks.some(x => x.id === d.id)) { decks.push(d); q.decks[d.id] = Date.now(); }
    if (put(K(), cur) && put(K('-decks'), decks) && setQ(q)) { localStorage.removeItem(OLD); localStorage.removeItem(OLD + '-decks'); }
  }
  $('gate').hidden = true; $('main').hidden = false; const s = document.createElement('script'); s.src = 'app.js?v=' + window.HS_V; document.body.append(s);
}
const fmt = c => { c = c.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (c.length > 12 && c.startsWith('HS')) c = c.slice(2); c = c.slice(0, 12); return c ? 'HS-' + c.replace(/(.{4})(?=.)/g, '$1-') : ''; };
function gate(mode, code) {
  const T = { vao: ['Đăng nhập', 'Đăng nhập để học tiếp. Tiến độ và lịch sử học của bạn vẫn còn nguyên.', 'Đăng nhập'], moi: ['Đăng ký', 'Mỗi mã khóa mở một tài khoản và dùng trọn đời.', 'Đăng ký và mở app'], quen: ['Đặt lại mật khẩu', 'Nhập mã khóa đã dùng khi đăng ký để tạo mật khẩu mới.', 'Đổi mật khẩu và đăng nhập'] }[mode];
  $('gate').hidden = false; $('main').hidden = true; const f = $('gf'), keep = f.elements?.phone?.value || '';
  const i = (id, l, x) => `<div><label for="g-${id}">${l}</label><input id="g-${id}" name="${id}" required ${x}></div>`;
  f.innerHTML = `${mode === 'quen' ? '' : `<div class="gt"><button type="button" data-m="vao" aria-pressed="${mode === 'vao'}">Đăng nhập</button><button type="button" data-m="moi" aria-pressed="${mode === 'moi'}">Đăng ký</button></div>`}
  <h2>${T[0]}</h2><p class="mut">${T[1]}</p>
  ${mode === 'moi' ? i('name', 'Họ tên người học', 'type="text" autocomplete="name" maxlength="80"') : ''}
  ${i('phone', 'Số điện thoại', 'type="tel" inputmode="tel" autocomplete="username" placeholder="09xx xxx xxx" maxlength="16"')}
  ${mode === 'vao' ? '' : i('code', 'Mã khóa', 'type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="HS-XXXX-XXXX-XXXX" maxlength="24"')}
  ${i('pw', mode === 'quen' ? 'Mật khẩu mới' : 'Mật khẩu', `type="password" autocomplete="${mode === 'vao' ? 'current' : 'new'}-password" ${mode === 'vao' ? '' : 'minlength="6" placeholder="Từ 6 ký tự"'}`)}
  <label class="ck"><input type="checkbox" id="g-see"> Hiện mật khẩu</label>
  ${mode === 'moi' ? '<label class="ck"><input type="checkbox" id="g-ok" required> <span>Tôi đồng ý để trung tâm lưu họ tên, số điện thoại và kết quả học để vận hành app. Nếu người học dưới 16 tuổi, phụ huynh là người đăng ký.</span></label>' : ''}
  <p id="ge" role="alert"></p><button class="btn red" id="g-go">${T[2]}</button>
  ${mode === 'vao' ? '<button type="button" class="ln" data-m="quen">Quên mật khẩu?</button>' : mode === 'quen' ? '<button type="button" class="ln" data-m="vao">Quay lại đăng nhập</button>' : ''}`;
  if (keep) f.elements.phone.value = keep;
  if (f.elements.code) { const c = f.elements.code; if (code) c.value = fmt(code); c.onblur = () => c.value = fmt(c.value); }
  $('g-see').onchange = e => f.elements.pw.type = e.target.checked ? 'text' : 'password';
  f.onclick = e => { const m = e.target.dataset?.m; if (m) gate(m, f.elements.code?.value || code); };
  f.onsubmit = async e => {
    e.preventDefault(); const v = n => f.elements[n]?.value || '', b = $('g-go'); if (b.disabled) return; b.disabled = true; b.textContent = 'Đang kiểm tra...'; $('ge').textContent = '';
    try {
      const base = { phone: v('phone'), pw: v('pw'), device, label };
      ses = await rpc(...(mode === 'moi' ? ['hs_register', { ...base, name: v('name'), code: v('code') }] : mode === 'quen' ? ['hs_reset', { ...base, code: v('code') }] : ['hs_login', base]));
      if (!put(SES, ses)) throw { err: 'x' }; open();
    } catch (x) { $('ge').textContent = why(x); b.disabled = false; b.textContent = T[2]; }
  };
}
navigator.storage?.persist?.().catch(() => { });
const m = /^#ma=([\w-]+)/.exec(location.hash); if (m) history.replaceState(null, '', location.pathname);
if (ses?.token) open(); else { ses = null; gate(m ? 'moi' : 'vao', m?.[1]); const t = get('hason-msg'); if (t) { $('ge').textContent = t; localStorage.removeItem('hason-msg'); } }
}
