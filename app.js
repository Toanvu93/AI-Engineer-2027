(function () {
  'use strict';

  const R = window.ROADMAP, K = window.KNOW, RES = window.RESOURCES;
  const LS_KEY = 'lotrinh-ai-data-v1';
  const TOTAL = R.weeks.length;
  const TABS = ['today', 'roadmap', 'knowledge', 'resources'];
  const KINDS = [['all', 'Tất cả'], ['repo', 'Repo'], ['course', 'Khóa học'], ['video', 'Video'], ['doc', 'Tài liệu'], ['book', 'Sách']];
  const KIND_LABEL = { repo: 'Repo', course: 'Khóa học', video: 'Video', doc: 'Tài liệu', book: 'Sách' };

  const DET = window.WEEKDETAIL || {};
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s) => document.querySelector(s);

  /* ---------- Trạng thái ---------- */
  const fresh = () => ({ done: {}, start: R.start, ts: 0, vid: {} });
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(LS_KEY));
      if (s && s.done) return { done: s.done, start: s.start || R.start, ts: s.ts || 0, vid: s.vid || {} };
    } catch (e) { /* không có localStorage: dùng trạng thái mới */ }
    return fresh();
  }
  function saveLocal() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) { /* bỏ qua */ } }

  let state = load();
  const ui = { open: {}, play: {}, start: {}, menu: false, tab: 'today', rphase: 1, kphase: 1, rkind: 'all', rphasef: 0, confirmReset: false };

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

  /* ---------- Video YouTube ---------- */
  // spec: 'v:<id 11 ký tự>' (một video) hoặc 'l:<list id>' (playlist)
  function parseYT(url) {
    let u;
    try { u = new URL(String(url).trim()); } catch (e) { return null; }
    const host = u.hostname.replace(/^www\.|^m\./, '');
    const okId = (x) => /^[A-Za-z0-9_-]{11}$/.test(x || '');
    const okList = (x) => /^[A-Za-z0-9_-]{10,60}$/.test(x || '');
    if (host === 'youtu.be') { const id = u.pathname.slice(1).split('/')[0]; return okId(id) ? 'v:' + id : null; }
    if (host !== 'youtube.com' && host !== 'youtube-nocookie.com') return null;
    const v = u.searchParams.get('v'), l = u.searchParams.get('list');
    if (okId(v)) return 'v:' + v;
    const m = /^\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/.exec(u.pathname);
    if (m) return 'v:' + m[1];
    if (okList(l)) return 'l:' + l;
    return null;
  }
  function embedUrl(spec, autoplay, start) {
    const kind = spec.slice(0, 1), id = spec.slice(2), ap = (autoplay ? '&autoplay=1' : '') + (start > 0 && kind === 'v' ? '&start=' + Math.floor(start) : '');
    return kind === 'l' ? 'https://www.youtube-nocookie.com/embed/videoseries?list=' + encodeURIComponent(id) + '&rel=0' + ap
      : 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?rel=0' + ap;
  }
  function defaultVideo(phaseId) {
    const r = RES.find((x) => x.kind === 'video' && x.p.indexOf(phaseId) >= 0 && parseYT(x.u));
    return r ? { spec: parseYT(r.u), title: r.t } : null;
  }
  function iframeHtml(spec, title, start) {
    return '<iframe src="' + esc(embedUrl(spec, true, start)) + '" title="' + esc(title) + '" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
  }
  function posterHtml(n, spec, title) {
    const thumb = spec[0] === 'v' ? ' style="background-image:url(https://i.ytimg.com/vi/' + esc(spec.slice(2)) + '/hqdefault.jpg)"' : '';
    return '<button class="vid-poster" data-act="play-video" data-w="' + n + '" data-key="pv-' + n + '"' + thumb + ' aria-label="Phát video: ' + esc(title) + '">' +
      '<span class="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span><span class="vid-cap">' + esc(title) + '</span></button>';
  }
  function videoSection(n, phId) {
    const custom = state.vid[n], def = defaultVideo(phId), vc = !custom && window.VIDEO_CHAPTERS && window.VIDEO_CHAPTERS[n];
    const spec = custom || (vc ? vc.spec : def && def.spec), title = custom ? 'Video của tuần ' + n : (vc ? vc.title : def ? def.title : '');
    const first = vc ? vc.chapters[0].s : 0;
    let h = '<div class="d-sec vid-sec"><h3>Video</h3>';
    if (spec) {
      h += '<div class="vid" data-vw="' + n + '" data-spec="' + esc(spec) + '" data-title="' + esc(title) + '" data-start="' + (ui.start[n] != null ? ui.start[n] : first) + '">' + (ui.play[n] ? iframeHtml(spec, title, ui.start[n] != null ? ui.start[n] : first) : posterHtml(n, spec, title)) + '</div>' +
        (vc ? '<div class="chap" role="group" aria-label="Mốc trong video">' + vc.chapters.map((c) => '<button data-act="seek" data-w="' + n + '" data-s="' + c.s + '" data-key="seek-' + n + '-' + c.s + '">' + esc(c.t) + ' <small class="num">' + fmtTime(c.s) + '</small></button>').join('') + '</div>' : '') +
        '<p class="sub">' + (custom ? 'Video bạn đã thêm cho tuần này.' : 'Playlist gợi ý cho giai đoạn này. Hãy chọn bài hợp với tuần ' + n + ', hoặc dán link riêng bên dưới.') + '</p>';
    } else h += '<p class="sub">Giai đoạn này chưa có playlist gợi ý. Dán link YouTube bạn muốn học theo.</p>';
    h += '<div class="vid-add"><input type="url" id="vurl-' + n + '" data-key="vurl-' + n + '" placeholder="Dán link YouTube" aria-label="Link YouTube cho tuần ' + n + '">' +
      '<button class="btn ghost sm" data-act="save-video" data-w="' + n + '" data-key="sv-' + n + '">Lưu</button>' +
      (custom ? '<button class="btn ghost sm" data-act="remove-video" data-w="' + n + '" data-key="rv-' + n + '">Xóa</button>' : '') + '</div>' +
      '<p class="sub" id="vmsg-' + n + '" role="status"></p></div>';
    return h;
  }
  function fmtTime(sec) {
    const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60, p = (x) => (x < 10 ? '0' : '') + x;
    return h ? h + ':' + p(m) + ':' + p(s) : m + ':' + p(s);
  }
  function stopVideo(n) {
    delete ui.play[n];
    const box = document.querySelector('.vid[data-vw="' + n + '"]');
    if (box) box.innerHTML = posterHtml(n, box.dataset.spec, box.dataset.title);
  }

  function miniCheck(id, ph, title, q) {
    const on = isDone(id);
    return '<div class="mini' + (on ? ' done' : '') + '" style="--ph:' + phaseVar(ph) + '"><label class="chk"><input type="checkbox" data-id="' + id + '" data-key="' + id + '"' + (on ? ' checked' : '') +
      ' aria-label="Đã nắm: ' + esc(title) + '"><span class="box"></span></label><div><div class="row-t">' + esc(title) + '</div>' +
      (q ? '<div class="row-q"><b>Tự kiểm tra:</b> ' + esc(q) + '</div>' : '') + '</div></div>';
  }
  function weekDetail(n, ph) {
    const d = DET[n];
    if (!d) return '<div class="detail">' + videoSection(n, ph) + '</div>';
    let h = '<div class="detail">';
    if (d.goal) h += '<div class="d-sec"><h3>Mục tiêu</h3><p>' + fmt(d.goal) + '</p></div>';
    if (d.learn && d.learn.length) {
      h += '<div class="d-sec"><h3>Kiến thức cần nắm</h3>' + d.learn.map((x) => '<div class="learn"><b>' + esc(x.t) + '</b><p>' + fmt(x.b) + '</p></div>').join('');
      const refs = (d.refs || []).map((id) => {
        const m = /^k(\d+)-(\d+)$/.exec(id), tp = m && K[m[1]] && K[m[1]].topics[+m[2]];
        return tp ? miniCheck(id, ph, tp.n, tp.q) : '';
      }).join('');
      if (refs) h += '<div class="d-sub">Tick khi bạn trả lời được câu tự kiểm tra:</div>' + refs;
      h += '</div>';
    }
    if (d.steps && d.steps.length) h += '<div class="d-sec"><h3>Các bước thực hiện</h3><ol class="steps">' + d.steps.map((x) => '<li>' + fmt(x) + '</li>').join('') + '</ol></div>';
    if (d.out) h += '<div class="d-sec"><h3>Kết quả cần có</h3><p>' + fmt(d.out) + '</p></div>';
    return h + videoSection(n, ph) + '</div>';
  }

  function weekCard(n, p) {
    const wk = R.weeks[n - 1], d = DET[n], on = isDone('w' + n), open = !!ui.open[n];
    const steps = d && d.steps ? d.steps.length : 0;
    return '<article class="wk-card' + (on ? ' done' : '') + (open ? ' open' : '') + '" id="w' + n + '" data-w="' + n + '" style="--ph:' + phaseVar(p.id) + '">' +
      '<div class="wk-head"><label class="chk"><input type="checkbox" data-id="w' + n + '" data-key="w' + n + '"' + (on ? ' checked' : '') + ' aria-label="Đánh dấu xong tuần ' + n + '"><span class="box"></span></label>' +
      '<button class="wk-toggle" data-act="toggle-week" data-w="' + n + '" data-key="tw-' + n + '" aria-expanded="' + open + '" aria-controls="wb-' + n + '">' +
      '<span class="wk-num num">' + n + '</span><span class="wk-main"><span class="wk-title">' + esc(wk.t) + '</span><span class="wk-sub">' + esc(wk.d) + '</span></span>' +
      '<span class="wk-meta">' + (wk.opt ? '<span class="tag opt">Tùy chọn</span>' : '') + (steps ? '<span class="meta-t">' + steps + ' bước</span>' : '') + '</span>' +
      '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></div>' +
      '<div class="wk-panel" id="wb-' + n + '" role="region" aria-label="Chi tiết tuần ' + n + '"><div class="wk-inner">' + weekDetail(n, p.id) + '</div></div></article>';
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
      const pct = Math.round(wd / TOTAL * 100), C = 2 * Math.PI * 34;
      const ring = '<div class="ring" role="img" aria-label="Hoàn thành ' + pct + ' phần trăm"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" class="rt"/>' +
        '<circle cx="40" cy="40" r="34" class="rp" stroke-dasharray="' + (C * pct / 100).toFixed(1) + ' ' + C.toFixed(1) + '"/></svg><b class="num">' + pct + '<small>%</small></b></div>';
      const dd = DET[nw];
      const prev = dd && dd.steps ? '<div class="d-sec now"><h3>Việc cần làm tuần này</h3><ol class="steps">' + dd.steps.slice(0, 4).map((x) => '<li>' + fmt(x) + '</li>').join('') + '</ol>' +
        (dd.steps.length > 4 ? '<p class="sub">và ' + (dd.steps.length - 4) + ' bước nữa trong phần hướng dẫn.</p>' : '') + '</div>' : '';
      html += '<section class="card hero" style="--ph:' + phaseVar(ph.id) + '">' + ring +
        '<div class="eyebrow">Tuần tiếp theo</div>' +
        '<div class="big num">Tuần ' + nw + '<span>/ ' + TOTAL + '</span></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><span class="tag"><i></i>Giai đoạn ' + ph.id + ' · ' + esc(ph.name) + '</span>' +
        (wk.opt ? '<span class="tag opt">Tùy chọn</span>' : '') + '<span class="tag opt">khoảng 2 giờ</span></div>' +
        '<h2>' + esc(wk.t) + '</h2><p>' + esc(wk.d) + '</p>' + prev +
        (sched ? '<div class="status"><span>' + sched + '</span></div>' : '') +
        '<div class="row-actions" style="margin-top:4px"><button class="btn" data-act="done-next" data-key="done-next">Đánh dấu xong tuần này</button>' +
        (DET[nw] ? '<button class="btn ghost" data-act="goto-week" data-w="' + nw + '" data-key="guide-next">Xem hướng dẫn</button>' : '') + '</div>' +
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
    html += '<section class="card weeks"><h2>52 tuần</h2><p class="sub">Mỗi ô là một tuần, màu theo giai đoạn ở chú thích bên dưới. Ô tô đặc là đã xong, ô có viền đậm là tuần tiếp theo. Chạm vào ô để mở tuần đó.</p>' +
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
    html += '<section class="card phases"><h2>Tiến độ theo giai đoạn</h2><div class="bars">' + bars + '</div></section>';

    html += '<section class="card sched"><h2>Lịch học</h2><p class="sub">Ngày bắt đầu dùng để so tiến độ của bạn với lịch 52 tuần. Lỡ tuần thì bỏ mục tùy chọn và đi tiếp, không học bù.</p>' +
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
    html += '<section class="card phase-head" style="--ph:' + phaseVar(p.id) + '"><div class="phase-meta num">Tuần ' + p.weeks[0] + '–' + p.weeks[1] + ' · <span id="pc">' + c + '/' + t + ' xong</span></div>' +
      '<h2>Giai đoạn ' + p.id + ': ' + esc(p.name) + '</h2><p class="sub">' + esc(p.sub) + '</p>' +
      '<p class="project"><b>Dự án</b>' + esc(p.project) + '</p></section>';
    html += '<div class="acc-bar"><span class="section-t">Các tuần</span><span><button class="link" data-act="open-all" data-key="oa">Mở tất cả</button><button class="link" data-act="close-all" data-key="ca">Thu gọn</button></span></div>';
    html += '<div class="list acc">';
    for (let n = p.weeks[0]; n <= p.weeks[1]; n++) html += weekCard(n, p);
    html += '</div><div class="section-t">Xong giai đoạn khi</div><div class="list">';
    p.criteria.forEach((cr, i) => {
      html += checkRow('c' + p.id + '-' + i, p.id, '<div class="row-t">' + esc(cr) + '</div>');
    });
    html += '</div>';
    let rail = '<aside class="rail" aria-label="Mục lục các tuần"><div class="rail-t">Trong giai đoạn này</div>';
    for (let n = p.weeks[0]; n <= p.weeks[1]; n++) {
      rail += '<button class="rail-i' + (isDone('w' + n) ? ' done' : '') + '" data-act="goto-week" data-w="' + n + '" data-rw="' + n + '" data-key="rail-' + n + '" style="--ph:' + phaseVar(p.id) + '"><i></i><span>' + n + '. ' + esc(R.weeks[n - 1].t) + '</span></button>';
    }
    return '<div class="rm-main">' + html + '</div>' + rail + '</aside>';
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
      const yt = r.u && r.kind === 'video' ? parseYT(r.u) : null;
      if (yt) html += '<div class="res">' + body + '<div class="row-actions" style="margin-top:12px"><button class="btn sm" data-act="watch" data-spec="' + esc(yt) + '" data-t="' + esc(r.t) + '" data-key="wa-' + esc(yt) + '">Xem ngay</button>' +
        '<a class="btn ghost sm" style="display:inline-flex;align-items:center" href="' + esc(r.u) + '" target="_blank" rel="noopener noreferrer">Mở trên YouTube</a></div></div>';
      else if (r.u && r.u.indexOf('https://') === 0) html += '<a class="res" href="' + esc(r.u) + '" target="_blank" rel="noopener noreferrer">' + body + '</a>';
      else html += '<div class="res">' + body + '</div>';
    });
    return html + '</div>';
  }

  const VIEWS = { today: viewToday, roadmap: viewRoadmap, knowledge: viewKnowledge, resources: viewResources };

  function render() {
    const a = document.activeElement;
    const key = a && a.dataset ? a.dataset.key : null;
    const view = $('#view');
    view.className = 'v-' + ui.tab;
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
    if (ui.tab === 'roadmap') patchDone(id, v); else render();
  }
  // Trên tab Lộ trình chỉ cập nhật tại chỗ để không làm video đang phát bị tải lại.
  function patchDone(id, v) {
    document.querySelectorAll('[data-id="' + id + '"]').forEach((i) => {
      i.checked = v;
      const c = i.closest('.wk-card, .mini, .row');
      if (c) c.classList.toggle('done', v);
    });
    const m = /^w(\d+)$/.exec(id), r = m && document.querySelector('[data-rw="' + m[1] + '"]');
    if (r) r.classList.toggle('done', v);
    const p = R.phases.find((q) => q.id === ui.rphase), el = $('#pc');
    if (p && el) el.textContent = countWeeks(p) + '/' + phaseWeeks(p) + ' xong';
  }

  /* ---------- Đồng bộ (Supabase) ---------- */
  const SB_URL = 'https://jwqtfvfdfpvgimoxopvg.supabase.co';
  const SB_KEY = 'sb_publishable_kHehiKirQuOxLifs98GOsg_8EY9QC3k'; // khóa công khai; dữ liệu được bảo vệ bằng RLS
  const TABLE = 'roadmap_progress';
  let sb = null, uid = null, ready = false, pushTimer = 0, pulling = false;
  const auth = { email: '', name: '' };
  const SYNC_TEXT = { local: 'Lưu trên thiết bị này', login: 'Chưa đăng nhập', cloud: 'Đã đồng bộ', saving: 'Đang lưu…', error: 'Chưa đồng bộ được' };
  function setSync(mode) {
    const el = $('#sync');
    el.dataset.mode = mode;
    el.textContent = SYNC_TEXT[mode];
  }
  function persist() {
    state.ts = Date.now();
    saveLocal();
    if (!sb || !uid || !ready) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(push, 700);
  }
  async function push() {
    if (!sb || !uid || !ready) return;
    setSync('saving');
    const { error } = await sb.from(TABLE).upsert({
      user_id: uid, done: Object.keys(state.done).concat(Object.keys(state.vid).map((w) => 'v' + w + '=' + state.vid[w])), start_date: state.start || '', ts: state.ts, updated_at: new Date().toISOString()
    });
    setSync(error ? 'error' : 'cloud');
  }
  async function pull() {
    if (!sb || !uid || pulling) return;
    pulling = true;
    try {
      const { data, error } = await sb.from(TABLE).select('done,start_date,ts').eq('user_id', uid).maybeSingle();
      if (error) { setSync('error'); return; }
      ready = true;
      if (data && (data.ts || 0) > (state.ts || 0)) {
        const map = {}, vid = {};
        (data.done || []).forEach((k) => {
          const m = /^v(\d+)=([vl]:[A-Za-z0-9_-]+)$/.exec(k); // video được lưu chung trong mảng done
          if (m) vid[m[1]] = m[2]; else map[k] = 1;
        });
        state = { done: map, vid: vid, start: data.start_date || state.start, ts: data.ts };
        saveLocal();
        render();
        setSync('cloud');
      } else if ((state.ts || 0) > ((data && data.ts) || 0)) await push();
      else setSync('cloud');
    } catch (e) { setSync('error'); }
    finally { pulling = false; }
  }
  function onSession(session) {
    const nextId = session && session.user ? session.user.id : null;
    if (nextId === uid) return;
    uid = nextId; ready = false;
    const u = session && session.user;
    auth.email = u ? (u.email || '') : auth.email;
    const md = (u && u.user_metadata) || {};
    auth.name = u ? (md.full_name || md.name || md.user_name || '') : '';
    if (uid) closeLogin();
    if (uid) { setSync('saving'); pull(); } else setSync('login');
    renderAcct();
    render();
  }
  function initCloud() {
    if (!window.supabase || !window.supabase.createClient) return; // không tải được thư viện: vẫn chạy cục bộ
    sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, detectSessionInUrl: true, flowType: 'pkce' } });
    setSync('login');
    renderAcct();
    sb.auth.onAuthStateChange((_ev, session) => { setTimeout(() => onSession(session), 0); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) pull(); });
  }
  const redirectUrl = () => location.origin + location.pathname;
  async function sendLink() {
    const input = $('#auth-email'), msg = $('#login-msg');
    const email = input ? input.value.trim() : '';
    auth.email = email;
    if (!/^\S+@\S+\.\S+$/.test(email)) { msg.textContent = 'Email chưa hợp lệ.'; return; }
    msg.textContent = 'Đang gửi…';
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectUrl() } });
    msg.textContent = error ? 'Không gửi được: ' + error.message : 'Đã gửi link đăng nhập. Mở email trên thiết bị này và bấm vào link.';
  }
  async function signInGithub() {
    await sb.auth.signInWithOAuth({ provider: 'github', options: { redirectTo: redirectUrl() } });
  }
  async function signOut() { await sb.auth.signOut(); closeLogin(); }

  /* ---------- Tài khoản: sidebar, header, hộp thoại ---------- */
  const fmt = (t) => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>');
  function whoName() { return auth.name || (auth.email ? auth.email.split('@')[0] : 'Tài khoản'); }
  const ICON_USER = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M5 20a7 7 0 0114 0"/></svg>';
  const ICON_CHEV = '<svg class="chev lbl" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  function acctHtml(side) {
    if (!sb) return '';
    if (!uid) {
      if (!side) return '<button class="btn sm" data-act="open-login" data-key="login-t">Đăng nhập</button>';
      return '<button class="tab acct-in" data-act="open-login" data-key="login-s" data-tip="Đăng nhập">' + ICON_USER + '<span class="lbl">Đăng nhập</span></button>';
    }
    const ini = esc((whoName()[0] || '?').toUpperCase());
    if (!side) return '<button class="av" data-act="open-login" data-key="acct-t" aria-label="Tài khoản ' + esc(auth.email) + '">' + ini + '</button>';
    return '<button class="acct-chip" data-act="toggle-menu" data-key="acct-chip" data-tip="' + esc(whoName()) + '" aria-haspopup="menu" aria-expanded="' + ui.menu + '">' +
      '<span class="av" aria-hidden="true">' + ini + '</span><span class="who-t lbl"><b>' + esc(whoName()) + '</b><small>' + esc(auth.email) + '</small></span>' + ICON_CHEV + '</button>' +
      (ui.menu ? '<div class="menu" role="menu"><div class="menu-h"><b>' + esc(whoName()) + '</b><small>' + esc(auth.email) + '</small></div>' +
        '<button role="menuitem" data-act="signout" data-key="signout">Đăng xuất</button></div>' : '');
  }
  function renderAcct() {
    const side = $('#acct-side'), top = $('#acct-top');
    if (side) side.innerHTML = acctHtml(true);
    if (top) top.innerHTML = acctHtml(false);
  }
  function loginBody() {
    if (uid) {
      return '<h2 id="login-t">Tài khoản</h2><p class="sub">Đang đăng nhập: <b>' + esc(whoName()) + '</b><br>' + esc(auth.email) +
        '</p><p class="sub" style="margin-top:8px">Tiến độ tự đồng bộ giữa các thiết bị cùng tài khoản.</p>' +
        '<div class="row-actions"><button class="btn ghost" data-act="signout" data-key="signout2">Đăng xuất</button><button class="btn ghost" data-act="close-login" data-key="close">Đóng</button></div>';
    }
    return '<h2 id="login-t">Đăng nhập để đồng bộ</h2><p class="sub">Tiến độ sẽ đồng bộ giữa điện thoại và máy tính. Chưa đăng nhập thì tiến độ chỉ lưu trên thiết bị này.</p>' +
      '<div class="field"><label for="auth-email">Email nhận link đăng nhập</label><input type="email" id="auth-email" autocomplete="email" value="' + esc(auth.email) + '"></div>' +
      '<div class="row-actions"><button class="btn" data-act="send-link" data-key="send-link">Gửi link đăng nhập</button>' +
      '<button class="btn ghost" data-act="github" data-key="github">Đăng nhập bằng GitHub</button>' +
      '<button class="btn ghost" data-act="close-login" data-key="close">Đóng</button></div>' +
      '<p class="sub" id="login-msg" role="status" style="margin-top:10px"></p>';
  }
  function openLogin() {
    const d = $('#login');
    d.innerHTML = '<div class="dlg">' + loginBody() + '</div>';
    if (!d.open) d.showModal();
  }
  function closeLogin() { const d = $('#login'); if (d.open) d.close(); }

  /* ---------- Accordion, sidebar, video ---------- */
  function syncOpen() {
    document.querySelectorAll('.wk-card').forEach((c) => {
      const w = +c.dataset.w, o = !!ui.open[w];
      c.classList.toggle('open', o);
      const b = c.querySelector('.wk-toggle'); if (b) b.setAttribute('aria-expanded', o);
      if (!o) stopVideo(w);
    });
  }
  function toggleWeek(w) {
    ui.open[w] = !ui.open[w];
    syncOpen();
  }
  function saveVideo(w) {
    const input = document.getElementById('vurl-' + w), msg = document.getElementById('vmsg-' + w);
    const spec = parseYT(input ? input.value : '');
    if (!spec) { if (msg) msg.textContent = 'Link chưa đúng. Hãy dán link video hoặc playlist YouTube.'; return; }
    state.vid[w] = spec; delete ui.play[w];
    persist(); render();
    const m2 = document.getElementById('vmsg-' + w); if (m2) m2.textContent = 'Đã lưu video.';
  }
  function openPlayer(spec, title) {
    const d = $('#player');
    d.innerHTML = '<div class="dlg player-in"><div class="player-h"><h2>' + esc(title) + '</h2><button class="btn ghost sm" data-act="close-player" data-key="cp">Đóng</button></div>' +
      '<div class="vid">' + iframeHtml(spec, title) + '</div></div>';
    if (!d.open) d.showModal();
  }
  function closePlayer() { const d = $('#player'); if (d.open) d.close(); }
  function toggleSide() {
    const c = document.body.classList.toggle('side-collapsed');
    try { localStorage.setItem('lotrinh-side', c ? '1' : '0'); } catch (e) { /* bỏ qua */ }
    const b = $('#side-toggle'); if (b) { b.setAttribute('aria-expanded', !c); b.setAttribute('aria-label', c ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'); }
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
      ui.open[w] = true;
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
    else if (act === 'open-login') openLogin();
    else if (act === 'close-login') closeLogin();
    else if (act === 'toggle-week') toggleWeek(+t.dataset.w);
    else if (act === 'open-all') { const p = R.phases.find((q) => q.id === ui.rphase); for (let n = p.weeks[0]; n <= p.weeks[1]; n++) ui.open[n] = true; syncOpen(); }
    else if (act === 'close-all') { Object.keys(ui.play).forEach((w) => stopVideo(w)); ui.open = {}; syncOpen(); }
    else if (act === 'toggle-side') toggleSide();
    else if (act === 'toggle-menu') { ui.menu = !ui.menu; renderAcct(); }
    else if (act === 'play-video') {
      const w = +t.dataset.w, box = document.querySelector('.vid[data-vw="' + w + '"]');
      if (box) { ui.play[w] = true; box.innerHTML = iframeHtml(box.dataset.spec, box.dataset.title, +box.dataset.start || 0); }
    }
    else if (act === 'seek') {
      const w = +t.dataset.w, st = +t.dataset.s, box = document.querySelector('.vid[data-vw="' + w + '"]');
      if (box) { ui.play[w] = true; ui.start[w] = st; box.dataset.start = st; box.innerHTML = iframeHtml(box.dataset.spec, box.dataset.title, st); }
    }
    else if (act === 'save-video') saveVideo(+t.dataset.w);
    else if (act === 'remove-video') { delete state.vid[+t.dataset.w]; delete ui.play[+t.dataset.w]; persist(); render(); }
    else if (act === 'watch') openPlayer(t.dataset.spec, t.dataset.t);
    else if (act === 'close-player') closePlayer();
    else if (act === 'send-link') sendLink();
    else if (act === 'github') signInGithub();
    else if (act === 'signout') signOut();
  });

  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.matches && el.matches('input[type="checkbox"][data-id]')) setDone(el.dataset.id, el.checked);
    else if (el.id === 'start-date') {
      if (parseDate(el.value)) { state.start = el.value; persist(); render(); }
    }
  });

  document.addEventListener('keydown', (e) => {
    const el = e.target;
    if (e.key === 'Enter' && el.id && el.id.indexOf('vurl-') === 0) { e.preventDefault(); saveVideo(+el.id.slice(5)); }
    if (e.key === 'Escape' && ui.menu) { ui.menu = false; renderAcct(); }
  });
  document.addEventListener('click', (e) => {
    if (ui.menu && !e.target.closest('.acct-side')) { ui.menu = false; renderAcct(); }
    const d = e.target;
    if (d && d.tagName === 'DIALOG' && d.open) d.close(); // bấm nền mờ để đóng
  });
  $('#player').addEventListener('close', () => { $('#player').innerHTML = ''; });

  window.addEventListener('hashchange', () => {
    const h = location.hash.slice(1);
    if (TABS.indexOf(h) >= 0 && h !== ui.tab) { ui.tab = h; ui.confirmReset = false; render(); window.scrollTo(0, 0); }
  });

  /* ---------- Khởi động ---------- */
  const h0 = location.hash.slice(1);
  if (TABS.indexOf(h0) >= 0) ui.tab = h0;
  // Mở ngay tại giai đoạn của tuần tiếp theo.
  const nw0 = nextWeek();
  if (nw0) ui.open[nw0] = true;
  if (nw0) { ui.rphase = phaseOf(nw0).id; ui.kphase = phaseOf(nw0).id; }
  try { if (localStorage.getItem('lotrinh-side') === '1') { document.body.classList.add('side-collapsed'); const b = $('#side-toggle'); if (b) { b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Mở rộng thanh bên'); } } } catch (e) { /* bỏ qua */ }
  setSync('local');
  render();
  renderAcct();
  initCloud();
})();
