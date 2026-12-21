(function () {
  'use strict';

  const R = window.ROADMAP, K = window.KNOW, RES = window.RESOURCES;
  const LS_KEY = 'lotrinh-ai-data-v1';
  const TOTAL = R.weeks.length;
  const TABS = ['today', 'roadmap', 'knowledge', 'resources'];
  const KINDS = [['all', 'Tất cả'], ['repo', 'Repo'], ['course', 'Khóa học'], ['video', 'Video'], ['doc', 'Tài liệu'], ['book', 'Sách']];
  const KIND_LABEL = { repo: 'Repo', course: 'Khóa học', video: 'Video', doc: 'Tài liệu', book: 'Sách' };

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s) => document.querySelector(s);

  /* ---------- Trạng thái ---------- */
  const fresh = () => ({ done: {}, start: R.start, ts: 0 });
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(LS_KEY));
      if (s && s.done) return { done: s.done, start: s.start || R.start, ts: s.ts || 0 };
    } catch (e) { /* không có localStorage: dùng trạng thái mới */ }
    return fresh();
  }
  function saveLocal() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) { /* bỏ qua */ } }

  let state = load();
  const ui = { tab: 'today', rphase: 1, kphase: 1, rkind: 'all', rphasef: 0, confirmReset: false };

  const isDone = (id) => !!state.done[id];
  const phaseOf = (w) => R.phases.find((p) => w >= p.weeks[0] && w <= p.weeks[1]);
  const phaseVar = (id) => 'var(--p' + id + ')';
  const phaseWeeks = (p) => p.weeks[1] - p.weeks[0] + 1;

  function nextWeek() {
    for (let n = 1; n <= TOTAL; n++) if (!isDone('w' + n)) return n;
    return 0;
  }
  function countWeeks(p) {
    let c = 0;
    for (let n = p.weeks[0]; n <= p.weeks[1]; n++) if (isDone('w' + n)) c++;
    return c;
  }
  function weeksDone() { let c = 0; for (let n = 1; n <= TOTAL; n++) if (isDone('w' + n)) c++; return c; }
  function countKnow() {
    let done = 0, total = 0, sdone = 0, stotal = 0;
    Object.keys(K).forEach((p) => {
      K[p].topics.forEach((t, i) => { total++; if (isDone('k' + p + '-' + i)) done++; });
      K[p].skills.forEach((t, i) => { stotal++; if (isDone('s' + p + '-' + i)) sdone++; });
    });
    return { done, total, sdone, stotal };
  }

  function parseDate(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  const fmtDate = (d) => d.toLocaleDateString('vi-VN');

  function scheduleInfo(nw) {
    const start = parseDate(state.start);
    if (!start) return null;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const days = Math.round((today - start) / 86400000);
    if (days < 0) return { pre: true, days: -days, start };
    const cur = Math.min(TOTAL, Math.floor(days / 7) + 1);
    return { cur, diff: nw ? cur - nw : 0 };
  }

  /* ---------- Views ---------- */
  function checkRow(id, ph, inner, extraClass) {
    const on = isDone(id);
    return '<div class="row ' + (on ? 'done ' : '') + (extraClass || '') + '" id="' + id + '" style="--ph:' + phaseVar(ph) + '">' +
      '<label class="chk"><input type="checkbox" data-id="' + id + '" data-key="' + id + '"' + (on ? ' checked' : '') + ' aria-label="Đánh dấu xong">' +
      '<span class="box"></span></label><div class="row-body">' + inner + '</div></div>';
  }

  function viewToday() {
    const nw = nextWeek();
    const wd = weeksDone();
    const kc = countKnow();
    let html = '';

    if (nw) {
      const wk = R.weeks[nw - 1], ph = phaseOf(nw), info = scheduleInfo(nw);
      let sched = '';
      if (info && info.pre) sched = 'Bắt đầu theo lịch sau <b>' + info.days + ' ngày</b> (' + fmtDate(info.start) + ')';
      else if (info) {
        if (info.diff > 0) sched = 'Theo lịch đang là tuần <b>' + info.cur + '</b> · <b>chậm ' + info.diff + ' tuần</b>, không cần học bù';
        else if (info.diff < 0) sched = 'Theo lịch đang là tuần <b>' + info.cur + '</b> · <b>trước lịch ' + (-info.diff) + ' tuần</b>';
        else sched = 'Theo lịch đang là tuần <b>' + info.cur + '</b> · <b>đúng lịch</b>';
      }
      html += '<section class="card hero" style="--ph:' + phaseVar(ph.id) + '">' +
        '<div class="eyebrow">Tuần tiếp theo</div>' +
        '<div class="big num">Tuần ' + nw + '<span>/ ' + TOTAL + '</span></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><span class="tag"><i></i>Giai đoạn ' + ph.id + ' · ' + esc(ph.name) + '</span>' +
        (wk.opt ? '<span class="tag opt">Tùy chọn</span>' : '') + '<span class="tag opt">khoảng 2 giờ</span></div>' +
        '<h2>' + esc(wk.t) + '</h2><p>' + esc(wk.d) + '</p>' +
        (sched ? '<div class="status"><span>' + sched + '</span></div>' : '') +
        '<button class="btn" data-act="done-next" data-key="done-next">Đánh dấu xong tuần này</button>' +
        '</section>';
    } else {
      html += '<section class="card hero" style="--ph:var(--p5)"><div class="eyebrow">Hoàn thành</div>' +
        '<div class="big num">52<span>/ 52 tuần</span></div><h2>Bạn đã đi hết lộ trình</h2>' +
        '<p>Việc tiếp theo: hoàn thiện portfolio và luyện các câu hỏi system design về AI và data.</p></section>';
    }

    const kinds = R.phases.map((p) => '<span style="--ph:' + phaseVar(p.id) + '"><i></i>' + p.id + '. ' + esc(p.name) + '</span>').join('');
    let cells = '';
    for (let n = 1; n <= TOTAL; n++) {
      const p = phaseOf(n), wk = R.weeks[n - 1], on = isDone('w' + n);
      cells += '<button class="cell' + (on ? ' on' : '') + (n === nw ? ' next' : '') + '" style="--ph:' + phaseVar(p.id) + '" data-act="goto-week" data-w="' + n + '" data-key="cell-' + n +
        '" aria-label="Tuần ' + n + ', ' + esc(wk.t) + ', ' + (on ? 'đã xong' : 'chưa xong') + '" title="Tuần ' + n + '"></button>';
    }
    html += '<section class="card"><h2>52 tuần</h2><p class="sub">Chạm vào một ô để mở tuần đó. Ô có viền xanh là tuần tiếp theo.</p>' +
      '<div class="strip">' + cells + '</div><div class="legend">' + kinds + '</div></section>';

    html += '<section class="stats">' +
      '<div class="stat"><b class="num">' + wd + '<small>/' + TOTAL + '</small></b><span>Tuần xong</span></div>' +
      '<div class="stat"><b class="num">' + kc.done + '<small>/' + kc.total + '</small></b><span>Chủ đề nắm</span></div>' +
      '<div class="stat"><b class="num">' + kc.sdone + '<small>/' + kc.stotal + '</small></b><span>Kỹ năng</span></div></section>';

    const bars = R.phases.map((p) => {
      const c = countWeeks(p), t = phaseWeeks(p);
      return '<div style="--ph:' + phaseVar(p.id) + '"><div class="bar-head"><span>' + p.id + '. ' + esc(p.name) + '</span><span class="num">' + c + '/' + t + ' tuần</span></div>' +
        '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + t + '" aria-valuenow="' + c + '"><div style="width:' + Math.round(c / t * 100) + '%"></div></div></div>';
    }).join('');
    html += '<section class="card"><h2>Tiến độ theo giai đoạn</h2><div class="bars">' + bars + '</div></section>';

    html += '<section class="card"><h2>Lịch học</h2><p class="sub">Ngày bắt đầu dùng để so tiến độ của bạn với lịch 52 tuần. Lỡ tuần thì bỏ mục tùy chọn và đi tiếp, không học bù.</p>' +
      '<div class="field"><label for="start-date">Ngày bắt đầu tuần 1</label><input type="date" id="start-date" data-key="start" value="' + esc(state.start || '') + '"></div>' +
      '<div class="row-actions">' +
      (ui.confirmReset
        ? '<button class="btn warn" data-act="reset" data-key="reset">Bấm lần nữa để xóa toàn bộ tiến độ</button><button class="btn ghost" data-act="cancel-reset" data-key="cancel-reset">Giữ lại</button>'
        : '<button class="btn ghost" data-act="reset" data-key="reset">Xóa tiến độ</button>') +
      '</div></section>';
    return html;
  }

  function phaseChips(attr, current, withCommon) {
    let h = '<div class="chips" role="group" aria-label="Chọn giai đoạn">';
    R.phases.forEach((p) => {
      h += '<button class="chip" data-act="' + attr + '" data-p="' + p.id + '" data-key="' + attr + p.id + '" aria-pressed="' + (current === p.id) + '">Giai đoạn ' + p.id + '</button>';
    });
    if (withCommon) h += '<button class="chip" data-act="' + attr + '" data-p="x" data-key="' + attr + 'x" aria-pressed="' + (current === 'x') + '">Chung</button>';
    return h + '</div>';
  }

  function viewRoadmap() {
    const p = R.phases.find((q) => q.id === ui.rphase) || R.phases[0];
    const c = countWeeks(p), t = phaseWeeks(p);
    let html = phaseChips('rphase', p.id, false);
    html += '<section class="card phase-head" style="--ph:' + phaseVar(p.id) + '"><div class="eyebrow num">Tuần ' + p.weeks[0] + '–' + p.weeks[1] + ' · ' + c + '/' + t + ' xong</div>' +
      '<h2>Giai đoạn ' + p.id + ': ' + esc(p.name) + '</h2><p class="sub">' + esc(p.sub) + '</p>' +
      '<p class="project"><b>Dự án</b>' + esc(p.project) + '</p></section>';
    html += '<div class="list">';
    for (let n = p.weeks[0]; n <= p.weeks[1]; n++) {
      const wk = R.weeks[n - 1];
      html += checkRow('w' + n, p.id,
        '<div class="row-top"><span class="wk">TUẦN ' + n + '</span>' + (wk.opt ? '<span class="tag opt">Tùy chọn</span>' : '') + '</div>' +
        '<div class="row-t">' + esc(wk.t) + '</div><div class="row-d">' + esc(wk.d) + '</div>');
    }
    html += '</div><div class="section-t">Xong giai đoạn khi</div><div class="list">';
    p.criteria.forEach((cr, i) => {
      html += checkRow('c' + p.id + '-' + i, p.id, '<div class="row-t">' + esc(cr) + '</div>');
    });
    return html + '</div>';
  }

  function viewKnowledge() {
    const key = ui.kphase;
    const group = K[key];
    let html = phaseChips('kphase', key, true);
    let title, sub;
    if (key === 'x') { title = 'Kỹ năng xuyên suốt mọi giai đoạn'; sub = 'Rèn song song từ tuần 1 đến tuần 52.'; }
    else {
      const p = R.phases.find((q) => q.id === key);
      title = 'Giai đoạn ' + p.id + ': ' + p.name; sub = p.sub;
    }
    const ph = key === 'x' ? 5 : key;
    html += '<section class="card phase-head" style="--ph:' + phaseVar(ph) + '"><h2>' + esc(title) + '</h2><p class="sub">' + esc(sub) +
      '</p><p class="sub" style="margin-top:8px">Trả lời được câu tự kiểm tra bằng lời của mình mà không cần tra tài liệu thì tick là đã nắm.</p></section>';
    if (group.topics.length) {
      html += '<div class="section-t">Khái niệm cần nắm</div><div class="list">';
      group.topics.forEach((tp, i) => {
        html += checkRow('k' + key + '-' + i, ph,
          '<div class="row-t">' + esc(tp.n) + '</div><div class="row-c">' + esc(tp.c) + '</div>' +
          '<div class="row-q"><b>Tự kiểm tra:</b> ' + esc(tp.q) + '</div>');
      });
      html += '</div>';
    }
    html += '<div class="section-t">Kỹ năng cần có</div><div class="list">';
    group.skills.forEach((s, i) => { html += checkRow('s' + key + '-' + i, ph, '<div class="row-t">' + esc(s) + '</div>'); });
    return html + '</div>';
  }

  function viewResources() {
    let html = '<div class="chips" role="group" aria-label="Loại tài nguyên">';
    KINDS.forEach((k) => { html += '<button class="chip" data-act="rkind" data-k="' + k[0] + '" data-key="rk-' + k[0] + '" aria-pressed="' + (ui.rkind === k[0]) + '">' + k[1] + '</button>'; });
    html += '</div><div class="chips" role="group" aria-label="Giai đoạn"><button class="chip" data-act="rphasef" data-p="0" data-key="rp-0" aria-pressed="' + (ui.rphasef === 0) + '">Mọi giai đoạn</button>';
    R.phases.forEach((p) => { html += '<button class="chip" data-act="rphasef" data-p="' + p.id + '" data-key="rp-' + p.id + '" aria-pressed="' + (ui.rphasef === p.id) + '">Giai đoạn ' + p.id + '</button>'; });
    html += '</div>';
    const items = RES.filter((r) => (ui.rkind === 'all' || r.kind === ui.rkind) && (ui.rphasef === 0 || r.p.indexOf(ui.rphasef) >= 0));
    if (!items.length) return html + '<p class="empty">Chưa có tài nguyên cho bộ lọc này.</p>';
    html += '<div class="list">';
    items.forEach((r) => {
      const meta = '<div class="res-m"><span class="tag">' + KIND_LABEL[r.kind] + '</span>' +
        r.p.map((id) => '<span class="tag opt">Giai đoạn ' + id + '</span>').join('') + '</div>';
      const body = '<div class="res-t">' + esc(r.t) + '</div><div class="res-n">' + esc(r.n) + '</div>' + meta;
      if (r.u && r.u.indexOf('https://') === 0) html += '<a class="res" href="' + esc(r.u) + '" target="_blank" rel="noopener noreferrer">' + body + '</a>';
      else html += '<div class="res">' + body + '</div>';
    });
    return html + '</div>';
  }

  const VIEWS = { today: viewToday, roadmap: viewRoadmap, knowledge: viewKnowledge, resources: viewResources };

  function render() {
    const a = document.activeElement;
    const key = a && a.dataset ? a.dataset.key : null;
    const view = $('#view');
    view.innerHTML = VIEWS[ui.tab]();
    document.querySelectorAll('.tab').forEach((b) => {
      if (b.dataset.tab === ui.tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    if (key) {
      const el = view.querySelector('[data-key="' + key + '"]');
      if (el && el !== a) el.focus({ preventScroll: true });
    }
  }

  function setTab(t) {
    ui.tab = t; ui.confirmReset = false;
    try { if (location.hash !== '#' + t) location.hash = '#' + t; } catch (e) { /* bỏ qua */ }
    render();
    window.scrollTo(0, 0);
  }

  function setDone(id, v) {
    if (v) state.done[id] = 1; else delete state.done[id];
    persist();
    render();
  }

  /* ---------- Đồng bộ ---------- */
  let ref = null, ready = false, pushTimer = 0;
  const SYNC_TEXT = { local: 'Lưu trên thiết bị này', cloud: 'Đã đồng bộ', saving: 'Đang lưu…', error: 'Chưa đồng bộ được' };
  function setSync(mode) {
    const el = $('#sync');
    el.dataset.mode = mode;
    el.textContent = SYNC_TEXT[mode];
  }
  function persist() {
    state.ts = Date.now();
    saveLocal();
    if (!ref || !ready) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(push, 700);
  }
  async function push() {
    if (!ref || !ready) return;
    setSync('saving');
    try {
      await ref.set({ done: Object.keys(state.done), start: state.start || '', ts: state.ts });
      setSync('cloud');
    } catch (e) { setSync('error'); }
  }
  const withTimeout = (p, ms) => new Promise((res, rej) => {
    const t = setTimeout(() => rej(new Error('timeout')), ms);
    p.then((v) => { clearTimeout(t); res(v); }, (e) => { clearTimeout(t); rej(e); });
  });

  async function initCloud() {
    try {
      if (!window.claude || !window.claude.use) return;
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      if (!db || !user) return;
      const id = await user.id();
      if (!id) return;
      ref = db.doc('data/users/' + id + '/progress');
      const snap = await withTimeout(ref.get(), 10000);
      const fromCache = !!(snap.metadata && snap.metadata.fromCache);
      if (snap.exists) {
        const r = snap.data() || {};
        if ((r.ts || 0) > (state.ts || 0)) {
          const map = {};
          (r.done || []).forEach((k) => { map[k] = 1; });
          state = { done: map, start: r.start || state.start, ts: r.ts };
          saveLocal();
          render();
        }
        ready = true;
        setSync('cloud');
        if ((state.ts || 0) > (r.ts || 0) && !fromCache) await push();
      } else if (!fromCache) {
        ready = true;
        setSync('cloud');
        if (Object.keys(state.done).length) await push();
      }
    } catch (e) { setSync('error'); }
  }

  /* ---------- Sự kiện ---------- */
  document.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) { setTab(tabBtn.dataset.tab); return; }
    const t = e.target.closest('[data-act]');
    if (!t) return;
    const act = t.dataset.act;
    if (act === 'done-next') { const nw = nextWeek(); if (nw) setDone('w' + nw, true); }
    else if (act === 'goto-week') {
      const w = +t.dataset.w;
      ui.rphase = phaseOf(w).id;
      setTab('roadmap');
      const el = document.getElementById('w' + w);
      if (el) {
        el.scrollIntoView({ block: 'center' });
        el.classList.add('flash');
        setTimeout(() => el.classList.remove('flash'), 1600);
      }
    }
    else if (act === 'rphase') { ui.rphase = +t.dataset.p; render(); }
    else if (act === 'kphase') { ui.kphase = t.dataset.p === 'x' ? 'x' : +t.dataset.p; render(); }
    else if (act === 'rkind') { ui.rkind = t.dataset.k; render(); }
    else if (act === 'rphasef') { ui.rphasef = +t.dataset.p; render(); }
    else if (act === 'reset') {
      if (!ui.confirmReset) { ui.confirmReset = true; render(); }
      else { state = fresh(); ui.confirmReset = false; persist(); render(); }
    }
    else if (act === 'cancel-reset') { ui.confirmReset = false; render(); }
  });

  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.matches && el.matches('input[type="checkbox"][data-id]')) setDone(el.dataset.id, el.checked);
    else if (el.id === 'start-date') {
      if (parseDate(el.value)) { state.start = el.value; persist(); render(); }
    }
  });

  window.addEventListener('hashchange', () => {
    const h = location.hash.slice(1);
    if (TABS.indexOf(h) >= 0 && h !== ui.tab) { ui.tab = h; ui.confirmReset = false; render(); window.scrollTo(0, 0); }
  });

  /* ---------- Khởi động ---------- */
  const h0 = location.hash.slice(1);
  if (TABS.indexOf(h0) >= 0) ui.tab = h0;
  // Mở ngay tại giai đoạn của tuần tiếp theo.
  const nw0 = nextWeek();
  if (nw0) { ui.rphase = phaseOf(nw0).id; ui.kphase = phaseOf(nw0).id; }
  setSync('local');
  render();
  initCloud();
})();
