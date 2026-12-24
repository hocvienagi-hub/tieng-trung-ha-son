/* Tách từ vựng từ tài liệu: danh sách, bảng, thẻ từ, nhiều cột. Không cần AI. */
const DOC = (() => {
  // PDF hay dùng "bộ thủ" thay cho chữ thật (⼀ ⻓), nhìn giống hệt nhưng là mã khác
  const RAD = Object.fromEntries('⻓长 ⻋车 ⻢马 ⻅见 ⻄西 ⻚页 ⻛风 ⻜飞 ⻝食 ⻥鱼 ⻦鸟 ⻔门 ⻬齐 ⻰龙 ⻘青 ⻩黄 ⻣骨 ⻙韦 ⻉贝 ⻆角 ⻨麦 ⻤鬼 ⻳龟 ⻁虎 ⻮齿 ⻧卤 ⺟母 ⺠民 ⻒长 ⻑長 ⻎辶 ⻏阝 ⺼月 ⻌辶 ⻍辶 ⺍小'.split(' ').map(s => [[...s][0], [...s][1]]));
  const fix = s => s.replace(/[\u2e80-\u2eff]/g, c => RAD[c] || c.normalize('NFKC')).replace(/[\u2f00-\u2fdf\uf900-\ufaff]/g, c => c.normalize('NFKC')).normalize('NFC').replace(/[\u00a0\u2000-\u200a\u3000]/g, ' ').replace(/[\u200b-\u200f\u00ad\ufeff]/g, '').replace(/[ɡ]/g, 'g').replace(/\r\n?/g, '\n');
  const H = '\\u3400-\\u9fff', isH = /[\u3400-\u9fff]/, RUN = new RegExp(`[${H}](?:[${H}0-9 ，。！？；：、“”‘’《》…·!?,.~～—]*[${H}。！？!?”’》…])?(?:(?: ?(?:OK|KTV|DVD|CD)|[A-Z]{1,3})(?![A-Za-z\\u00c0-\\u1eff])[。！？!?]?)?`, 'g');
  const TONE = /[\u0304\u0301\u030c\u0300]/, VN = /[ăâđêôơư\u0309\u0323]/i;
  const MK = ['\u0304', '\u0301', '\u030c', '\u0300'];
  function mark(s) { const t = +s.slice(-1); let b = s.slice(0, -1).replace('v', 'ü'); if (t === 5 || !t) return b; const i = /[ae]/.test(b) ? b.search(/[ae]/) : b.includes('ou') ? b.indexOf('o') : Math.max(...[...'iouü'].map(c => b.lastIndexOf(c))); return i < 0 ? b : (b.slice(0, i + 1) + MK[t - 1] + b.slice(i + 1)).normalize('NFC'); }
  const autoPy = h => [...h].map(c => PY[c] ? mark(PY[c][0]) : '').join(' ').trim();
  const flat = s => s.normalize('NFD').replace(/ü|u\u0308|v/gi, 'v').replace(/[\u0300-\u036f1-5]/g, '').toLowerCase().replace(/[^a-z]/g, '');
  const SY = /^(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[aeiouv]{1,3}(?:ng|n|r)?/;
  // số chữ Hán (mảng c, từ vị trí i) khớp hết chuỗi chữ cái s; -1 nếu không khớp
  function eat(c, i, s) {
    if (!s) return i; if (i >= c.length) return s === 'r' ? i : -1; const rs = PY[c[i]];
    if (rs) { for (const r of new Set(rs.map(x => x.slice(0, -1).replace('u:', 'v')))) for (const q of r.includes('v') ? [r, r.replace('v', 'u')] : [r]) if (s.startsWith(q)) { const e = eat(c, i + 1, s.slice(q.length)); if (e >= 0) return e; if (c[i + 1] === '儿' && s[q.length] === 'r') { const f = eat(c, i + 2, s.slice(q.length + 1)); if (f >= 0) return f; } } if (c[i] === '儿' && s[0] === 'r') return eat(c, i + 1, s.slice(1)); }
    else { const m = s.match(SY); if (m) for (let n = m[0].length; n > 0; n--) { const e = eat(c, i + 1, s.slice(n)); if (e >= 0) return e; } }
    return -1;
  }
  // đọc pinyin ở đầu chuỗi t cho các chữ h: { p, rest, cut } với cut là vị trí ngắt từ
  function pinyin(h, t) {
    const c = [...h].filter(x => isH.test(x)), ws = [...t.matchAll(/\S+/g)]; let i = 0, cut = [];
    for (const w of ws) {
      const f = flat(w[0]); if (!f) { if (/^[\p{P}\p{S}\d]+$/u.test(w[0]) && i) continue; if (!i && /^[\p{P}\p{S}]+$/u.test(w[0])) continue; return null; }
      if (/đ/i.test(w[0]) || /[ăâđơư\u0309\u0323\u0303]/i.test(w[0].normalize('NFD').replace(/e\u0302|o\u0302/g, 'ă'))) return null;
      const e = eat(c, i, f); if (e < 0) return null; i = e; cut.push(i);
      if (i === c.length) { let end = w.index + w[0].length; return { p: t.slice(0, end), rest: t.slice(end), cut }; }
    }
    return null;
  }
  // pin1 yin1 đổi thành pīn yīn; không có thanh điệu thì để app tự điền
  const numPy = p => /[a-zü:v][1-5]/i.test(p) ? p.replace(/([a-zü:]+)([1-5])/gi, (_, a, n) => mark(a.toLowerCase().replace(/u:|ü/, 'v') + n)) : '!';
  const POLY = Object.fromEntries('漂亮 piàoliang,音乐 yīnyuè,银行 yínháng,觉得 juéde,便宜 piányi,头发 tóufa,校长 xiàozhǎng,长大 zhǎngdà,睡觉 shuìjiào,重要 zhòngyào,还有 háiyǒu,还是 háishi,朋友 péngyou,喜欢 xǐhuan,谢谢 xièxie,东西 dōngxi,知道 zhīdào,快乐 kuàilè,空调 kòngtiáo,干净 gānjìng,自行车 zìxíngchē,教室 jiàoshì,爱好 àihào,数学 shùxué,地方 dìfang,什么 shénme,怎么 zěnme,了解 liǎojiě,为什么 wèishénme,妈妈 māma,爸爸 bàba,哥哥 gēge,姐姐 jiějie,弟弟 dìdi,妹妹 mèimei,爷爷 yéye,奶奶 nǎinai,认识 rènshi,漂流 piāoliú,儿子 érzi,女儿 nǚ\'ér,桌子 zhuōzi,椅子 yǐzi,孩子 háizi,学生 xuésheng,先生 xiānsheng,衣服 yīfu,天气 tiānqì,漂 piào'.split(',').map(x => x.split(' ')));
  const trimP = s => s.replace(/^[\s|\-–—:：=,，.;；/•*+)\]）】、]+/, '').replace(/[\s|\-–—:：=,，;；/•*(\[（【、]+$/, '').trim();
  const cleanPy = s => s.replace(/^[^\p{L}]+|[^\p{L}\d’']+$/gu, '').replace(/\s+/g, ' ');
  function cleanV(s) {
    s = trimP(s.replace(/\s+/g, ' ')).replace(/\s*\|\s*/g, ', ');
    const o = (s.match(/\(/g) || []).length, c = (s.match(/\)/g) || []).length; if (o > c) s = c ? s : s.replace(/\(/g, '').trim(); if (c > o) s = s.replace(/\)/g, '').trim(); if (/^\([^()]+\)$/.test(s)) s = s.slice(1, -1);
    return s.replace(/^["“]|["”]$/g, '').trim();
  }
  const POS = /^\(?(?:danh từ|động từ|tính từ|phó từ|trạng từ|đại từ|số từ|lượng từ|giới từ|liên từ|trợ từ|thán từ|cụm từ|dt|đt|tt|pt|st|lt|n|v|adj|adv|pron|num|mw|prep|conj|part|noun|verb|phrase)\.?\)?\.?$/i, HPOS = /^(?:名|动|形|副|代|数|量|介|连|助|叹|名词|动词|形容词|副词|代词|数词|量词|介词|连词|助词|叹词|短语)$/;
  const HEADW = /^(?:生词|词语|汉字|拼音|意思|词性|越南语|中文|例句|序号|词汇|单词)$/;
  const SRC = /^(?:(?:YCT|HSK|Boya|Hán ngữ|Msutong|Nguồn)\b[^,;]*\d.*|trang \d+|page \d+|\d+(?:\s*\/\s*\d+)?)$/i;
  const dropPos = s => { const cs = s.split('|').map(x => x.trim()).filter(Boolean); while (cs.length > 1 && POS.test(cs[0])) cs.shift(); let v = cs[0] || ''; return v.replace(/^\((?:n|v|adj|adv|dt|đt|tt|pt|danh từ|động từ|tính từ|phó từ)\.?\)\s*/i, ''); };

  function parse(text, dict) {
    const L = fix(text).split('\n').map(s => s.replace(/\t+/g, ' | ').trim()), toks = []; // {h:1,s,l,st} hoặc {s,l}
    L.forEach((s, l) => {
      if (!s) return toks.push({ br: 1, l }); if (SRC.test(s)) return toks.push({ src: 1, l }); let i = 0, cell = '';
      for (const m of s.matchAll(RUN)) { const a = s.slice(i, m.index); if (a.trim()) toks.push({ s: a, l }); toks.push({ h: 1, s: m[0], l, st: !a.trim() && !i || /[|\d.)、•\-–*+]\s*$/.test(a) || /\S\s{2,}$/.test(a) }); i = m.index + m[0].length; }
      if (s.slice(i).trim()) toks.push({ s: s.slice(i), l });
    });
    // câu dài bị xuống dòng: nối lại
    for (let i = 0; i + 1 < toks.length; i++) { const a = toks[i], b = toks[i + 1]; if (a.h && b.h && b.l === a.l + 1 && [...a.s].filter(c => isH.test(c)).length > 6 && !/[。！？!?”]$/.test(a.s) && !(toks[i + 2] && !toks[i + 2].h && toks[i + 2].l === b.l)) { a.s += b.s; a.end = b.l; toks.splice(i + 1, 1); i--; } }
    const solo = l => toks.every(t => t.l !== l || !t.h), N = i => toks[i] && !toks[i].h && !toks[i].br && !toks[i].src ? toks[i] : null;
    const E = [], miss = [], by = new Map; let head = '', cur = null; const used = new Set;
    for (let i = 0; i < toks.length; i++) {
      const t = toks[i];
      if (!t.h) {
        if (N(i) && !used.has(t) && solo(t.l)) { const m = t.s.trim().match(/^(?:((?:bài|unit|lesson|chủ đề|chủ điểm|phần|chương|buổi)\s*(?:số\s*)?\d*)\s*[.:\-–)]?\s*|\d+\s*[.)]\s+)(.{0,60})$/i); if (m && (m[1] || m[2].length > 2) && !/[?!.,;:]$/.test(m[2])) { head = (m[2].replace(/\s*\(?\d+ từ\)?$/i, '').trim() || m[1]).replace(/^./, c => c.toUpperCase()); cur = null; } }
        continue;
      }
      const chars = [...t.s].filter(c => isH.test(c)), word = !/[，。！？；：…,!?;《》“”]/.test(t.s) && !/\d/.test(t.s) && chars.length <= 8, end = t.end ?? t.l;
      if (HPOS.test(t.s) && !t.st0 && cur && cur.l === t.l) continue; const lat = word && t.s.match(/[A-Z]+$/)?.[0] || ''; if (HEADW.test(t.s.replace(/ /g, '')) && !(N(i + 1) && pinyin(t.s, trimP(toks[i + 1].s)))) continue;
      // gom phần chữ không phải Hán đứng sau
      const buf = []; let k = i + 1; const push = x => { buf.push(x.s); used.add(x); };
      let same = N(k) && N(k).l === end; if (same) { push(toks[k]); k++; } while (toks[k]?.h && HPOS.test(toks[k].s) && toks[k].l === end) { k++; if (N(k)?.l === end) { push(toks[k]); k++; } }
      const lines = []; let j = k, ln = end + 1; while (N(j) && toks[j].l === ln && solo(ln) && lines.length < 6) { lines.push(toks[j]); j++; ln++; }
      let after = trimSep(buf.join(' | ')), p = '', v = '', cut = null, n = 0;
      const joined = m => [after, ...lines.slice(0, m).map(x => x.s)].filter(Boolean).join(' ');
      for (let m = 0; m <= Math.min(word ? 1 : 3, lines.length); m++) { const r = joined(m) && pinyin(t.s, joined(m).replace(/^[\s|(\[（【\/:：,，=\-–—]+/, '')); if (r && TONE.test(r.p.normalize('NFD')) || r && flat(r.p).length === flat(joined(m)).length && m <= 1 || r && word && (chars.length > 1 || /[1-5]$/.test(r.p.trim())) || r && word && /\||\s[-–:]\s|[)\]:,]/.test(r.rest.slice(0, 4))) { p = r.p; v = r.rest; cut = r.cut; n = m; if (!TONE.test(p.normalize('NFD'))) p = numPy(p); break; } }
      const prev = toks[i - 1], bef = N(i - 1) && prev.l === t.l && !used.has(prev) ? prev.s : '';
      if (!p) { // pinyin đứng trước, hoặc ở dòng ngay trên
        const b = trimP(bef.replace(/^\s*\d+\s*[.)]?\s*/, '')); let r = b && pinyin(t.s, b); if (r && !trimP(r.rest) && TONE.test(b.normalize('NFD'))) { p = r.p; cut = r.cut; v = after; used.add(prev); }
        else if (b) { const cs = b.split('|').map(x => x.trim()).filter(Boolean), z = cs.at(-1); r = cs.length > 1 && pinyin(t.s, z); if (r && !trimP(r.rest)) { p = r.p; cut = r.cut; v = after || cs.at(-2); used.add(prev); } }
        if (!p && !bef && N(i - 1) && prev.l === t.l - 1 && solo(prev.l) && !used.has(prev)) { r = pinyin(t.s, prev.s.trim()); if (r && !trimP(r.rest) && TONE.test(prev.s.normalize('NFD'))) { p = r.p; cut = r.cut; v = after; used.add(prev); } }
        if (!p) v = after;
      }
      if (lat && p) { v = v.trim(); if (v.startsWith(lat)) { v = v.slice(lat.length); p += ' ' + lat; } } if (p && lines[n] && /^\s*\([^)]*\)\s*$/.test(v)) v = '';
      if (word) v = dropPos(v); let raw = v; v = cleanV(v); let own = !!v;
      // nghĩa ở dòng dưới
      if (!v && (p || word && t.st && !same)) { if (lines[n] && !HEAD(lines[n].s)) { v = lines[n].s; used.add(lines[n]); n++; } if (word) v = dropPos(v); raw = v; v = cleanV(v); }
      const nextPy = m => { const x = toks[toks.indexOf(lines[m]) + 1]; if (!x?.h || lines[m + 1]) return false; const z = pinyin(x.s, lines[m].s.trim()); return z && !trimP(z.rest); };
      if (v) while (lines[n] && !HEAD(lines[n].s) && !nextPy(n) && !/[.!?。]$/.test(v) && (!word ? true : /^[a-zà-ỹđ(]/.test(lines[n].s.trim()) && !own || /[,(/]\s*$/.test(raw)) && v.length < 200) { raw += ' ' + lines[n].s; v = cleanV(raw); used.add(lines[n]); n++; }
      if (!v && bef && word) { const cs = bef.replace(/^\s*\d+\s*[.)]?\s*/, '').split('|').map(x => x.trim()).filter(x => x && !/^\d+$/.test(x)); v = cleanV(cs.at(-1) || ''); if (v) used.add(prev); }
      for (let x = 0; x < n; x++) used.add(lines[x]);
      if (word && !(p && !v && cur && cur.l === t.l)) {
        const h = chars.join('') + lat, d = dict(h); if (v && (flat(v).length < 1 && !/\d/.test(v) || v.length > 120)) v = '';
        const known = !v && d && (t.st || p); if (!v && !known) { if (t.st) miss.push(h); continue; } if (!t.st && !p && !bef) continue;
        if (by.has(h)) { cur = by.get(h); continue; } cur = { h, p: p && p !== '!' ? cleanPy(p) : d?.p || POLY[h] || autoPy(h), v: v || d.v, head, l: end, q: p ? 2 : 1, s: null }; by.set(h, cur); E.push(cur);
      } else if (cut && v && cur && !cur.s && cut.at(-1) === chars.length) { // câu mẫu: tách từ theo cách viết liền của pinyin
        if (/…|\.\.\./.test(t.s)) { if (t.st) miss.push(t.s); continue; } const w = []; let a = 0; for (const c of cut) { if (c > a) w.push(chars.slice(a, c).join('')); a = c; } let o = '', x = 0, z = 0; for (const c of t.s.replace(/ /g, '')) { if (isH.test(c)) { if (z === 0 && x < w.length) { o += ' '; } o += c; if (++z === w[x]?.length) { x++; z = 0; } } else o += ' ' + c; }
        if (w.length > 1 && v.length < 160) cur.s = { h: o.replace(/ +/g, ' ').trim(), p: p.trim(), v };
      }
    }
    return { words: E, miss: (m => m.filter(h => m.length * 20 > E.length || h.length > 1 || !E.some(e => e.h.includes(h))))([...new Set(miss)].filter(h => !by.has(h) && h.length < 9)), score: E.reduce((n, e) => n + e.q, 0) };
  }
  const trimSep = s => s.replace(/^[\s,，、]+/, ''), HEAD = s => /^\s*(?:(?:bài|unit|lesson|chủ đề|phần)\s*\d+|\d+\s*[.)]\s)/i.test(s) || SRC.test(s.trim());
  // tài liệu là bài khóa, không kèm nghĩa: nhặt các từ kho đã có
  function scan(text, dict) { const o = [], seen = new Set; for (const r of fix(text).match(/[\u3400-\u9fff]+/g) || []) for (let i = 0; i < r.length;) { let n = Math.min(5, r.length - i); for (; n > 0; n--) { const h = r.slice(i, i + n), d = dict(h); if (d) { if (!seen.has(h)) { seen.add(h); o.push({ h, p: d.p, v: d.v, head: '', s: null }); } break; } } i += n || 1; } return o; }
  function read(cands, dict) { let b = null; for (const t of cands) { const r = parse(t, dict); if (!b || r.score > b.score) b = { ...r, text: t }; } return b; }
  // chia thành các bài vừa sức
  function decks(ws, name) {
    const g = new Map; for (const w of ws) { const k = w.head || ''; if (!g.has(k)) g.set(k, []); g.get(k).push(w); } const o = [];
    for (const [k, a] of g) { const n = a.length > 20 ? Math.ceil(a.length / 12) : 1, base = k || name || 'Bài ôn mới'; for (let i = 0; i < n; i++) { const x = a.slice(Math.round(i * a.length / n), Math.round((i + 1) * a.length / n)); o.push({ title: base + (n > 1 ? `, phần ${i + 1}` : ''), words: x.map(({ h, p, v }) => ({ h, p, v })), sents: x.map(w => w.s).filter(Boolean).slice(0, 10) }); } }
    return o;
  }
  // tệp Word, PowerPoint: đọc theo đúng thứ tự, giữ dấu tab, xuống dòng và cột bảng
  function office(doc) {
    const o = [], skip = /^(?:Fallback|rt|instrText|delText|rPr|pPr|tblPr|trPr|tcPr)$/;
    const txt = n => { let s = ''; for (const c of n.children) { const k = c.localName; if (skip.test(k)) continue; if (k === 't') s += c.textContent; else if (k === 'tab') s += '\t'; else if (k === 'br' || k === 'cr') s += '\n'; else if (k === 'p') s += (s ? ' ' : '') + txt(c); else s += txt(c); } return s; };
    const walk = n => { for (const c of n.children) { const k = c.localName; if (skip.test(k)) continue; if (k === 'tr') o.push([...c.children].filter(x => x.localName === 'tc').map(x => txt(x).replace(/\s+/g, ' ').trim()).join(' | ')); else if (k === 'p') { const box = [...c.getElementsByTagNameNS('*', 'txbxContent')].filter(b => !b.closest('Fallback') && !up(b, 'Fallback')); if (box.length) box.forEach(walk); else o.push(txt(c)); } else walk(c); } };
    const up = (e, n) => { while (e = e.parentNode) if (e.localName === n) return true; return false; }; walk(doc.documentElement); return o.join('\n');
  }
  // PDF: hai cách ghép dòng, chọn cách ra nhiều từ hơn
  function pdfPage(items) {
    const it = items.filter(t => t.str && t.str.trim()).map(t => ({ s: t.str, x: t.transform[4], y: t.transform[5], w: t.width, h: Math.abs(t.transform[3]) || Math.abs(t.transform[0]) || 10 }));
    // vài phần mềm in dấu tiếng Việt, pinyin bằng phông khác, đè lên chỗ trống của chữ: ghép lại
    const lay = a => { const o = []; for (const t of [...a].sort((x, y) => x.x - y.x || y.w - x.w).map(t => ({ ...t }))) { const p = o.at(-1); if (p && t.x < p.x + p.w - 1 && t.s.length < 4 && / /.test(p.s)) { const at = (t.x - p.x) / p.w * p.s.length; let b = -1; for (let i = 0; i < p.s.length; i++) if (p.s[i] === ' ' && (b < 0 || Math.abs(i - at) < Math.abs(b - at))) b = i; if (Math.abs(b - at) < 2.5) { p.s = p.s.slice(0, b) + '\u0001' + t.s + '\u0001' + p.s.slice(b + 1); continue; } } o.push(t); } o.forEach(t => t.s = t.s.replace(/\u0001/g, '')); return o; };
    const join = a => { a = lay(a); let s = '', p; for (const t of a) { if (p) { const g = t.x - p.x - p.w; s += g > Math.max(12, p.h * 1.3) || g < -p.h * 3 ? ' | ' : g > p.h * .12 || isH.test(p.s.slice(-1)) !== isH.test(t.s[0]) ? ' ' : ''; } s += t.s; p = t; } return s; };
    const A = []; let l = []; for (const t of it) { const p = l.at(-1); if (p && Math.abs(t.y - p.y) > Math.max(3, Math.min(p.h, t.h) * .4)) { A.push(l); l = []; } l.push(t); } if (l.length) A.push(l);
    const B = []; for (const t of [...it].sort((a, b) => b.y - a.y)) { const r = B.find(r => Math.abs(r[0].y - t.y) <= Math.max(3, Math.min(r[0].h, t.h) * .45)); r ? r.push(t) : B.push([t]); } B.forEach(r => r.sort((a, b) => a.x - b.x));
    // cột: các dòng thẳng mép trái
    const cells = B.flatMap(r => { const o = [[r[0]]]; for (let i = 1; i < r.length; i++) { const p = r[i - 1]; r[i].x - p.x - p.w > Math.max(12, p.h * 1.3) ? o.push([r[i]]) : o.at(-1).push(r[i]); } return o; }), C = []; for (const c of cells) { const k = C.find(k => Math.abs(k[0][0].x - c[0].x) < 8); k ? k.push(c) : C.push([c]); }
    // ô cuối của bảng bị xuống dòng: nối vào dòng trên
    const wrap = R => { const o = []; for (const r of R) { const p = o.at(-1), z = [...r].sort((a, b) => a.x - b.x)[0]; if (p) { const q = lay(p.row), st = q.filter((t, i) => i && t.x - q[i - 1].x - q[i - 1].w > Math.max(12, t.h * 1.3)); if (st.length > 1 && Math.abs(st.at(-1).x - z.x) < 3 && p.y > z.y && p.y - z.y < z.h * 1.9 && !r.some(t => isH.test(t.s))) { p.s += ' ' + join(r); p.y = z.y; continue; } } o.push({ row: r, s: join(r), y: z.y }); } return o.map(x => x.s); };
    return [wrap(A), wrap(B), C.sort((a, b) => a[0][0].x - b[0][0].x).flatMap(k => [...k.map(join), ''])];
  }
  function pdfText(pages) { // bỏ đầu trang, chân trang lặp lại
    return [0, 1, 2].map(m => { const ct = new Map, key = s => s.replace(/\d+/g, '#').trim(); if (pages.length > 2) for (const p of pages) for (const k of new Set(p[m].map(key))) ct.set(k, (ct.get(k) || 0) + 1); return pages.map(p => p[m].filter(s => !s || (ct.get(key(s)) || 0) < Math.max(3, pages.length * .5)).join('\n')).join('\n\n'); });
  }
  async function plain(f) { const b = await f.arrayBuffer(), u = new Uint8Array(b); if (u[0] === 255 && u[1] === 254) return new TextDecoder('utf-16le').decode(b); if (u[0] === 254 && u[1] === 255) return new TextDecoder('utf-16be').decode(b); const t = new TextDecoder('utf-8').decode(b); return t.includes('\ufffd') ? new TextDecoder('gb18030').decode(b) : t; }
  const csv = t => t.split(/\r?\n/).map(l => { const d = (l.match(/;/g) || []).length > (l.match(/,/g) || []).length ? ';' : ','; let o = '', q = 0; for (const c of l) { if (c === '"') q ^= 1; else o += c === d && !q ? ' | ' : c; } return o; }).join('\n');
  return { fix, parse, read, scan, decks, office, pdfPage, pdfText, plain, csv, pinyin };
})();
