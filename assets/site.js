/* 날짜에 따라 자동으로 바뀌는 표시 (D-day, NEW, 진행상태, 필터) */
(function () {
  var today = new Date(); today.setHours(0, 0, 0, 0);
  function D(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function diff(s) { return Math.round((D(s) - today) / 864e5); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  // D-day: 지난 마감은 숨김
  $$('[data-due]').forEach(function (el) {
    var n = diff(el.dataset.due);
    if (n < 0) { el.hidden = true; return; }
    var t = n === 0 ? 'D-DAY' : 'D-' + n;
    el.textContent = el.hasAttribute('data-plain') ? t : (el.closest('.up') ? t : '마감 ' + t);
  });

  // NEW: 7일 이내 등록
  $$('[data-new]').forEach(function (el) {
    var n = diff(el.dataset.new);
    el.hidden = !(n <= 0 && n > -7);
  });

  // 홈: 다가오는 일정 (지난 일정 숨기고 앞에서 N개)
  $$('[data-upcoming]').forEach(function (box) {
    var max = +box.dataset.upcoming, shown = 0;
    $$('[data-end]', box).forEach(function (el) {
      var keep = diff(el.dataset.end) >= 0 && shown < max;
      el.hidden = !keep; if (keep) shown++;
    });
    if (!shown) box.innerHTML = '<div class="empty">예정된 일정이 없습니다.</div>';
  });

  // 홈: 단계별 진행상태
  $$('.ph[data-start]').forEach(function (el) {
    var st = el.querySelector('.st');
    if (diff(el.dataset.end) < 0) { el.classList.add('done'); st.textContent = '완료'; }
    else if (diff(el.dataset.start) <= 0) { el.classList.add('now'); st.textContent = '진행중'; }
  });

  // 홈: 기간 진행률
  var pr = document.getElementById('progress');
  if (pr) {
    var s = D(pr.dataset.start), e = D(pr.dataset.end);
    var pct = Math.max(0, Math.min(100, Math.round((today - s) / (e - s) * 100)));
    pr.querySelector('.bar i').style.width = pct + '%';
    pr.querySelector('.pct').textContent = pct;
  }

  // 홈: 가장 가까운 마감
  var nd = document.getElementById('nextDue');
  if (nd) {
    var c = $$('.js-deadline').filter(function (x) { return diff(x.dataset.date) >= 0; })
      .sort(function (a, b) { return D(a.dataset.date) - D(b.dataset.date); })[0];
    if (c) {
      var n = diff(c.dataset.date);
      nd.querySelector('.js-title').textContent = c.dataset.title;
      nd.querySelector('.js-dday').textContent = n === 0 ? 'D-DAY' : 'D-' + n;
    }
  }

  // 홈: 최근 7일 새 공지 수
  var nc = document.getElementById('newCount');
  if (nc) {
    var recent = $$('.js-post').filter(function (x) { var n = diff(x.dataset.date); return n <= 0 && n > -7; });
    nc.querySelector('.js-n').textContent = recent.length;
    nc.querySelector('.js-p').textContent = recent.filter(function (x) { return x.dataset.pinned === 'true'; }).length;
  }

  // 게시판: 분류 탭 + 검색
  var tools = document.querySelector('[data-board]');
  if (tools) {
    var cat = '전체', q = '';
    var rows = $$('tbody tr'), empty = document.querySelector('[data-empty]');
    var apply = function () {
      var vis = 0;
      rows.forEach(function (r) {
        var ok = (cat === '전체' || r.dataset.cat === cat) && r.textContent.toLowerCase().indexOf(q) > -1;
        r.hidden = !ok; if (ok) vis++;
      });
      if (empty) empty.hidden = vis > 0;
    };
    $$('.tabs button', tools).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.tabs button', tools).forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on'); cat = b.dataset.cat; apply();
      });
    });
    tools.querySelector('input').addEventListener('input', function (ev) { q = ev.target.value.trim().toLowerCase(); apply(); });
    apply();
  }

  // 상세: 링크 복사
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { b.textContent = '복사됨'; });
    });
  });
})();
