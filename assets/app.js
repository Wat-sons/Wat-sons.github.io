/* ============================================================
   main.js — 运行时行为（零依赖）
   只做 CSS 做不到的事：观察滚动、写 CSS 变量、抽屉开关。
   所有位移最终都由 CSS transform 承担，JS 不碰 layout 属性。
   ============================================================ */

(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var doc = document.documentElement;

  /* ---------------------------------------------------------- L1 reveal */
  function setupReveal() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!nodes.length) return;

    // 环境不支持就全部直接显示，功能不受影响
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.06 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* 奖项的年份和搜索条件可以叠加，静态列表仍是默认界面。 */
  function setupAwardFilters() {
    var panel = document.querySelector("[data-award-panel]");
    if (!panel) return;
    var buttons = Array.from(panel.querySelectorAll("[data-award-filter]"));
    var list = panel.querySelector(".award-list");
    var sort = panel.querySelector("[data-award-sort]");
    var query = panel.querySelector("input[type=search]");
    var rows = Array.from(panel.querySelectorAll("[data-award-year]"));
    var counter = panel.querySelector("[data-award-count]");
    var empty = panel.querySelector("[data-award-empty]");
    var year = "all";
    var normalize = function (t) {
      return t.normalize("NFKC").toLowerCase().replace(/\s+/g, " ").trim();
    };
    var records = rows.map(function (row) {
      var labels = Array.from(row.querySelectorAll("[data-en]")).map(function (label) {
        return label.dataset.en + " " + label.dataset.zh;
      });
      return { row: row, year: row.dataset.awardYear, date: row.querySelector("time").dateTime, text: normalize(row.textContent + " " + labels.join(" ")) };
    });
    var newest = records.slice().sort(function (a, b) { return b.date.localeCompare(a.date); });
    sort.addEventListener("click", function () {
      var latestFirst = sort.getAttribute("aria-pressed") !== "true";
      sort.setAttribute("aria-pressed", String(latestFirst));
      list.append.apply(list, (latestFirst ? newest : records).map(function (record) { return record.row; }));
    });

    function update() {
      var terms = normalize(query.value).split(" ").filter(Boolean);
      var shown = 0;
      records.forEach(function (record) {
        var match = (year === "all" || record.year === year)
          && terms.every(function (term) { return record.text.includes(term); });
        record.row.hidden = !match;
        if (match) shown++;
      });
      buttons.forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.dataset.awardFilter === year));
      });
      counter.textContent = langIsEn()
        ? shown + " of " + rows.length + " records"
        : "显示 " + shown + " / " + rows.length + " 条记录";
      empty.hidden = shown > 0;
    }

    panel.querySelector("[data-award-controls]").hidden = false;
    counter.hidden = false;
    buttons.forEach(function (button) {
      button.addEventListener("click", function () { year = button.dataset.awardFilter; update(); });
    });
    panel.querySelector("[data-award-reset]").addEventListener("click", function () {
      year = "all";
      query.value = "";
      query.focus();
      update();
    });
    query.addEventListener("input", update);
    document.addEventListener("langchange", update);
    window.addEventListener("pageshow", update);
    update();
  }

  function setupRatingInspector(figure) {
    var chart = figure.querySelector(".chart");
    var panel = figure.querySelector("[data-rating-inspector]");
    var cursor = figure.querySelector("[data-rating-cursor]");
    var dot = cursor.querySelector("[data-rating-dot]");
    var guide = cursor.querySelector("[data-rating-guide]");
    var range = panel.querySelector("[data-rating-range]");
    var date = panel.querySelector("[data-rating-date]");
    var handle = panel.querySelector("[data-rating-inspector-handle]");
    var score = panel.querySelector("[data-rating-value]");
    var delta = panel.querySelector("[data-rating-delta]");
    var bounds = chart.dataset.plotBounds.split(" ").map(Number);
    var all = Array.from(figure.querySelectorAll("[data-rating-rounds]")).flatMap(function (group) {
      return JSON.parse(group.dataset.ratingRounds).map(function (round, i, rounds) {
        return { at: round[0], rating: round[1], x: round[2], y: round[3],
          change: i ? round[1] - rounds[i - 1][1] : null,
          series: group.dataset.ratingSeries, handle: group.dataset.ratingHandle };
      });
    }).sort(function (a, b) { return a.at - b.at; });
    var enFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });
    var zhFormat = new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium", timeZone: "UTC" });
    var records = all;
    var current = null;

    function read(i) {
      var point = records[i];
      if (!point) return;
      current = point;
      var formatted = (langIsEn() ? enFormat : zhFormat).format(point.at);
      var direction = point.change === null || point.change === 0 ? "" : point.change > 0 ? "+" : "−";
      var change = point.change === null ? "" : direction + Math.abs(point.change);
      var account = "@" + point.handle;
      date.textContent = formatted;
      date.dateTime = new Date(point.at).toISOString().slice(0, 10);
      handle.textContent = account;
      score.textContent = String(point.rating);
      delta.hidden = point.change === null;
      delta.dataset.direction = direction === "+" ? "up" : direction === "−" ? "down" : "flat";
      delta.textContent = change;
      range.value = i;
      range.setAttribute("aria-valuetext", [account, formatted, String(point.rating), change].filter(Boolean).join(", "));
      guide.setAttribute("d", "M " + point.x + " " + bounds[2] + " V " + bounds[3]);
      dot.setAttribute("cx", point.x);
      dot.setAttribute("cy", point.y);
      cursor.dataset.series = point.series;
      cursor.removeAttribute("visibility");
    }

    function restrict(series) {
      records = series === null ? all : all.filter(function (p) { return p.series === series; });
      if (!records.length) records = all;
      range.max = records.length - 1;
      var closest = records.length - 1;
      if (current) {
        var exact = records.indexOf(current);
        if (exact >= 0) closest = exact;
        else {
          for (var i = 0; i < records.length; i++) {
            if (Math.abs(records[i].at - current.at) < Math.abs(records[closest].at - current.at)) closest = i;
          }
        }
      }
      read(closest);
    }

    function inspect(clientX, clientY) {
      var transform = chart.getScreenCTM();
      if (!transform) return;
      var position = chart.createSVGPoint();
      position.x = clientX;
      position.y = clientY;
      position = position.matrixTransform(transform.inverse());
      if (position.x < bounds[0] - 8 || position.x > bounds[1] + 8
        || position.y < bounds[2] - 8 || position.y > bounds[3] + 8) return;
      var closest = 0, best = Infinity;
      records.forEach(function (p, i) {
        var distance = Math.pow(p.x - position.x, 2) + Math.pow(p.y - position.y, 2) * .8;
        if (distance < best) { closest = i; best = distance; }
      });
      if (records[closest] !== current) read(closest);
    }
    var raf = 0, mouseX = 0, mouseY = 0;
    chart.addEventListener("pointermove", function (event) {
      if (event.pointerType === "touch") return;
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; inspect(mouseX, mouseY); });
    }, { passive: true });
    chart.addEventListener("click", function (event) { inspect(event.clientX, event.clientY); });
    range.addEventListener("input", function () { read(range.valueAsNumber); });
    document.addEventListener("langchange", function () { read(range.valueAsNumber); });
    panel.hidden = false;
    chart.classList.add("is-explorable");
    restrict(null);
    return restrict;
  }

  function setupRating() {
    var figure = document.querySelector("[data-rating]");
    if (!figure) return;
    var inspect = setupRatingInspector(figure);
    var controls = figure.querySelector("[data-rating-controls]");
    if (!controls) return;
    var buttons = Array.from(controls.querySelectorAll("[data-rating-choice]"));
    var series = figure.querySelectorAll("[data-rating-series]");
    var selected = null;
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var key = button.dataset.ratingChoice;
        selected = selected === key ? null : key;
        buttons.forEach(function (other) {
          other.setAttribute("aria-pressed", String(other.dataset.ratingChoice === selected));
        });
        series.forEach(function (line) {
          line.classList.toggle("is-muted", selected !== null && line.dataset.ratingSeries !== selected);
        });
        inspect(selected);
      });
    });
    controls.hidden = false;
  }

  /* --------------------------------------------- L2 滚动：进度条 + 视差 */
  function setupScroll() {
    var bar = document.querySelector(".scroll-progress");
    var ghosts = Array.prototype.slice.call(document.querySelectorAll(".section-ghost .ghost"));
    var ticking = false;

    function frame() {
      ticking = false;
      var y = window.scrollY || doc.scrollTop;
      var max = doc.scrollHeight - window.innerHeight;

      if (bar) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";

      if (!reduce) {
        for (var i = 0; i < ghosts.length; i++) {
          var g = ghosts[i];
          var host = g.closest(".section");
          if (!host) continue;
          var r = host.getBoundingClientRect();
          // 区块进入视口时把这个幽灵字往上推最多 46px
          if (r.bottom < -200 || r.top > window.innerHeight + 200) continue;
          var p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
          var shift = (Math.min(Math.max(p, 0), 1) - 0.5) * -46;
          g.style.setProperty("--shift-y", shift.toFixed(1) + "px");
        }
      }
    }
    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(frame); }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    frame();
  }

  /* ------------------------------------------------- L2 滚动：导航状态 */
  function setupTopbar() {
    var bar = document.querySelector(".topbar");
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav a[href^='#']"));
    var sections = links
      .map(function (a) { return document.querySelector(a.getAttribute("href")); })
      .filter(Boolean);
    var ticking = false;

    function frame() {
      ticking = false;
      if (bar) bar.classList.toggle("is-stuck", (window.scrollY || 0) > 24);

      // 当前区块：取视口中线所在的那一段
      var mid = window.innerHeight * 0.42;
      var active = -1;
      for (var i = 0; i < sections.length; i++) {
        var r = sections[i].getBoundingClientRect();
        if (r.top <= mid) active = i;
      }
      links.forEach(function (a, i) {
        a.classList.toggle("is-active", i === active);
        if (i === active) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }
    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(frame); }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    frame();
  }

  /* 移动菜单管理焦点，关闭后返回入口或跳到目标区块。 */
  function setupDrawer() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".nav");
    if (!toggle || !nav) return;
    var small = matchMedia("(max-width: 860px)");
    var links = Array.from(nav.querySelectorAll("a"));
    var background = document.querySelectorAll("main, .footer, .skip-link, .brand, .theme-toggle, .lang, [data-site-find-open]");
    var open = false;

    function label() {
      toggle.setAttribute("aria-label", langIsEn()
        ? (open ? "Close navigation" : "Open navigation")
        : (open ? "关闭导航" : "打开导航"));
    }
    function setOpen(next, returnFocus) {
      if (open === next) return;
      open = next;
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      nav.inert = small.matches && !open;
      background.forEach(function (el) { el.inert = open; });
      label();
      if (open && links[0]) links[0].focus({ preventScroll: true });
      if (!open && returnFocus) toggle.focus({ preventScroll: true });
    }
    function resize() {
      if (!small.matches && open) setOpen(false);
      nav.inert = small.matches && !open;
    }
    if (small.addEventListener) small.addEventListener("change", resize);
    else small.addListener(resize);
    resize();
    label();
    document.addEventListener("langchange", label);
    toggle.addEventListener("click", function () { setOpen(!open, true); });
    nav.addEventListener("click", function (e) {
      var link = e.target.closest("a");
      if (!open || !link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      setOpen(false);
      var target = document.getElementById(link.hash.slice(1));
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    });
    document.addEventListener("keydown", function (e) {
      if (!open) return;
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false, true);
      }
      if (e.key !== "Tab" || !links.length) return;
      var first = links[0], last = links[links.length - 1], active = document.activeElement;
      if ((active === first && e.shiftKey) || (active === last && !e.shiftKey)) {
        e.preventDefault();
        toggle.focus();
      } else if (active === toggle) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    });
  }

  function setupWaypoints() {
    var stops = Array.from(document.querySelectorAll("[data-tl-stop]"));
    stops.forEach(function (stop) {
      var pick = stop.querySelector("[data-waypoint-pick]");
      var log = stop.querySelector("[data-waypoint-log]");
      if (!pick || !log) return;
      var summary = log.querySelector("summary");
      pick.hidden = false;
      function sync() { pick.setAttribute("aria-expanded", String(log.open)); }
      log.addEventListener("toggle", sync);
      pick.addEventListener("click", function () {
        log.open = !log.open;
        sync();
        summary.focus({ preventScroll: true });
        var position = summary.getBoundingClientRect();
        if (log.open && position.bottom > innerHeight - 20) summary.scrollIntoView({ block: "center" });
      });
      sync();
    });
    function openHash() {
      var id = location.hash.slice(1);
      if (!id.startsWith("waypoint-")) return;
      var stop = document.getElementById(id);
      var note = stop && stop.querySelector("[data-waypoint-log]");
      if (note) note.open = true;
    }
    addEventListener("hashchange", openHash);
    openHash();
  }

  function setupSiteFind() {
    var dialog = document.querySelector("[data-site-find]");
    var trigger = document.querySelector("[data-site-find-open]");
    if (!dialog || !trigger || typeof dialog.showModal !== "function") return;
    var input = dialog.querySelector("[data-site-find-input]");
    var list = dialog.querySelector("[role=listbox]");
    var status = dialog.querySelector("[data-site-find-count]");
    var empty = dialog.querySelector("[data-site-find-empty]");
    var apple = /mac|iphone|ipad/i.test(navigator.userAgentData?.platform || navigator.platform || "");
    var shortcut = apple ? "⌘ K" : "Ctrl K";
    var results = [], active = -1, returnTo = null, backdropDown = false;
    var normalize = function (value) { return value.normalize("NFKC").toLowerCase().trim(); };
    var options = Array.from(list.querySelectorAll("[data-find-target]")).map(function (option) {
      return { option: option, text: normalize(option.dataset.findText) };
    });

    function updateTip() {
      trigger.title = (langIsEn() ? "Quick jump" : "快速跳转") + " · " + shortcut;
    }
    function highlight(index, scroll) {
      active = index;
      var row = index < 0 ? null : results[index];
      options.forEach(function (item) { item.option.setAttribute("aria-selected", String(item === row)); });
      if (!row) { input.removeAttribute("aria-activedescendant"); return; }
      input.setAttribute("aria-activedescendant", row.option.id);
      if (!scroll) return;
      var viewport = list.getBoundingClientRect();
      var target = row.option.getBoundingClientRect();
      if (target.top < viewport.top) list.scrollTop += target.top - viewport.top;
      else if (target.bottom > viewport.bottom) list.scrollTop += target.bottom - viewport.bottom;
    }
    function filter() {
      var terms = normalize(input.value).split(/\s+/).filter(Boolean);
      results = options.filter(function (item) {
        var match = terms.every(function (term) { return item.text.includes(term); });
        item.option.hidden = !match;
        return match;
      });
      list.hidden = !results.length;
      empty.hidden = !!results.length;
      input.setAttribute("aria-expanded", String(!!results.length));
      status.textContent = langIsEn()
        ? results.length + (results.length === 1 ? " result" : " results")
        : results.length + " 个结果";
      list.scrollTop = 0;
      highlight(results.length ? 0 : -1, false);
    }
    function open() {
      if (doc.classList.contains("is-booting") || document.body.classList.contains("nav-open")) return;
      if (!dialog.open) {
        returnTo = document.activeElement;
        input.value = "";
        filter();
        dialog.showModal();
        trigger.setAttribute("aria-expanded", "true");
      }
      input.focus();
    }
    function choose(option) {
      var target = option && document.getElementById(option.dataset.findTarget);
      if (!target) return;
      returnTo = null;
      dialog.close();
      var waypoint = target.matches("[data-tl-stop]");
      var note = waypoint && target.querySelector("[data-waypoint-log]");
      var anchor = waypoint ? target.querySelector(".tl-body") : target;
      if (note) note.open = true;
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      if (location.hash.slice(1) !== target.id) {
        try { history.pushState(null, "", "#" + target.id); }
        catch (_) { location.hash = target.id; }
      }
      // 等弹窗解锁页面和站点展开后的布局一并生效，再对齐实际内容。
      requestAnimationFrame(function () {
        anchor.scrollIntoView({ block: "start", behavior: "instant" });
      });
    }
    input.addEventListener("input", filter);
    input.addEventListener("keydown", function (event) {
      if (event.isComposing || event.keyCode === 229) return;
      if ((event.key === "ArrowDown" || event.key === "ArrowUp") && results.length) {
        event.preventDefault();
        highlight((active + (event.key === "ArrowDown" ? 1 : results.length - 1)) % results.length, true);
      } else if (event.key === "Enter" && active >= 0) {
        event.preventDefault();
        choose(results[active].option);
      }
    });
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !event.isComposing && event.keyCode !== 229) {
        event.preventDefault();
        dialog.close();
      }
    });
    list.addEventListener("click", function (event) { choose(event.target.closest("[data-find-target]")); });
    dialog.querySelector("[data-site-find-close]").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("pointerdown", function (event) { backdropDown = event.target === dialog; });
    dialog.addEventListener("click", function (event) { if (backdropDown && event.target === dialog) dialog.close(); });
    dialog.addEventListener("close", function () {
      trigger.setAttribute("aria-expanded", "false");
      if (returnTo instanceof HTMLElement && returnTo !== document.body) returnTo.focus({ preventScroll: true });
      returnTo = null;
    });
    document.addEventListener("langchange", function () { updateTip(); if (dialog.open) filter(); });
    document.addEventListener("keydown", function (event) {
      if (event.defaultPrevented || event.isComposing || event.altKey || event.shiftKey
        || !(apple ? event.metaKey : event.ctrlKey) || event.key.toLowerCase() !== "k"
        || doc.classList.contains("is-booting") || document.body.classList.contains("nav-open")) return;
      event.preventDefault();
      open();
    });
    trigger.querySelector("[data-site-find-key]").textContent = shortcut;
    trigger.setAttribute("aria-keyshortcuts", apple ? "Meta+K" : "Control+K");
    trigger.addEventListener("click", open);
    trigger.hidden = false;
    updateTip();
  }

  /* --------------------------------------------------- L4 鼠标微视差 */
  function setupPointer() {
    if (reduce) return;
    var hero = document.querySelector(".hero");
    if (!hero || !window.matchMedia("(pointer: fine)").matches) return;
    var raf = 0, tx = 0, ty = 0;

    hero.addEventListener("pointermove", function (e) {
      var box = hero.getBoundingClientRect();
      tx = (e.clientX - box.left) / box.width * 2 - 1;
      ty = (e.clientY - box.top) / box.height * 2 - 1;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        // 夜景插画反向微移：鼠标往右，插画往左，营造景深。幅度只有 ±7px，
        // 目标是"说不上来哪里动了，但感觉画面是活的"。
        hero.style.setProperty("--sc-x", (-tx * 7).toFixed(1) + "px");
        hero.style.setProperty("--sc-y", (-ty * 5).toFixed(1) + "px");
      });
    }, { passive: true });
  }

  /* ═══════════════ Preloader：「An Algorithm Finding Its Way.」 ═══════════════
     视觉模拟 PSO 的行为（exploration → evaluation → convergence），
     但不跑真的 PSO，也不出现任何算法名或公式 ——
     普通访客看到的是一个好看的加载动画，懂算法的人自己会认出来。

     时间线合计约 2.4s（要求 1.8–2.5s）。分五段：
       INIT → EXPLORE → CONVERGE → PATH FOUND → ENTER PORTFOLIO
     最后一段把那条路径送到首页标题下划线的**精确位置**，
     随后 Hero 的下划线在同一位置瞬间就位 —— 视觉上是同一条线，不是切页。 */
  function setupPreloader() {
    var pl = document.getElementById("preloader");
    // 注意：本文件顶部的 doc 是 documentElement 的别名（var doc = document.documentElement），
    // 不是 document。这里要用真正的 document，别再写 doc.documentElement。
    var root = document.documentElement;
    if (!pl || !root.classList.contains("is-booting")) return;
    // 从准备显示开场时算起，导航和 HTML 下载时间不算作动画等待。
    var lag = performance.now() - (window.__INTRO_START || 0);
    if (lag > 1100) {
      root.classList.remove("is-booting");
      return;
    }
    // 键盘或触屏输入可以继续访问页面，无需等待动画结束。
    window.addEventListener("keydown", skip, { once: true, capture: true });
    window.addEventListener("pointerdown", skip, { once: true, capture: true });
    function skip() { finish(); }

    var stage = pl.querySelector(".pl-stage");
    var swarm = pl.querySelector(".pl-swarm");
    var pathEl = pl.querySelector(".pl-path");
    var statusEl = pl.querySelector("[data-pl-status]");
    var NS = "http://www.w3.org/2000/svg";
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var START = [10, 88], TARGET = [88, 12];
    // 一个"看起来像解、其实不是"的假吸引子：让一部分粒子先往错的方向走
    var DECOY = [64, 76];

    /* 障碍物直接从 DOM 读 —— 标记里怎么写这里就怎么用，避免两处维护。
       （preloader.mjs 里的形状就是唯一事实来源） */
    var OBST = [];
    Array.prototype.forEach.call(pl.querySelectorAll(".pl-obstacles > *"), function (n) {
      var b;
      try { b = n.getBBox(); } catch (e) { return; }
      if (b && b.width > 0) OBST.push({ x: b.x, y: b.y, w: b.width, h: b.height });
    });

    /* ---------- 粒子数量：按视口宽度 + CPU 核数降级，保证 60fps ---------- */
    var base = window.innerWidth <= 720 ? 10 : window.innerWidth <= 1080 ? 14 : 24;
    var cores = navigator.hardwareConcurrency || 4;
    var N = reduce ? 0 : (cores <= 4 ? Math.round(base * 0.6) : base);

    /* ---------- 时钟补偿 ----------
       动画的时钟从头部脚本准备显示开场起算，避开导航和资源下载的前置耗时。
       慢网下 app.js 可能 2 秒后才到，用户已经等过了；如果那时再放满 2.4s，
       总时长就成了「加载 + 动画」的叠加（实测线上到过 4.9s）。
       所以在这里把已经流逝的时间从时间线里扣掉：
         · 加载很快        → 完整播放
         · 加载慢了一点    → 压缩播放，总墙钟时间仍然控制在 ~2.5s 左右
         · 加载本来就很久  → 只留最后的交接，不再让用户额外等
       （关键 CSS 已经内联，所以首帧就是 Preloader，量到的 lag 是真实的等待） */
    /* grace：这段不算「等待」。
       关键 CSS 已经内联，所以从首帧起就有东西在动（QUCHEN / 网格 / 障碍物
       依次浮现，约 900ms）。这段时间用户是在看动画，不是在干等，
       扣掉它反而会把 EXPLORE 整段吃掉。只有超出的部分才压缩。 */
    var GRACE = 700;

    /* 两套时间线。正常合计约 2.4s（要求 1.8–2.5s，上限 3s）。
       收敛段给足 800ms —— 粒子要真的"游"过去，不能瞬移到位。
       极简版仍保留全部五个阶段，每段 250–350ms，够看清但不拖时间。 */
    var NORMAL = { explore: 150, converge: 650, found: 1450, draw: 1520, enter: 1900, exit: 2200, end: 2420 };
    var TINY   = { explore: 0, converge: 120, found: 380, draw: 420, enter: 720, exit: 1000, end: 1250 };
    var SHORT  = { explore: 0, converge: 120, found: 240, draw: 250, enter: 480, exit: 660, end: 860 };

    var shift = Math.max(0, Math.min(lag - GRACE, 1500));
    /* 压缩后如果比极简版还短，就直接用极简版 ——
       否则会出现"网络越慢、动画越快"这种荒谬结果（真的出现过：920 < 1250）。
       阈值 3200 也是踩出来的：定在 2600 时，国内访问 GitHub Pages 的 lag
       稳定在 2700 上下，永远看不到完整动画，那这个动画就白做了。 */
    var FAST = !reduce && (lag > 3200 || (NORMAL.end - shift) < TINY.end);
    if (FAST) shift = 0;
    var T = reduce ? SHORT : (FAST ? TINY : NORMAL);

    // 暴露给 tools/plshot.mjs 与排障用；不含任何用户信息。
    // startedAt 让截图工具能按**页面自己的时钟**定位，而不是靠 CDP 往返估算。
    try {
      window.__PL = { lag: Math.round(lag), shift: Math.round(shift), FAST: FAST,
                      reduce: reduce, N: N, startedAt: Math.round(performance.now()) };
    } catch (e) {}

    var parts = [];
    var raf = 0, t0 = 0, timers = [];
    var phase = 0;              // 0 = 探索，1 = 收敛（决定拉力与限速）
    var at = function (ms, fn) { timers.push(setTimeout(fn, Math.max(0, ms - shift))); };
    var setStatus = function (s) { if (statusEl) statusEl.textContent = s; };

    /* ---------- 建粒子 ---------- */
    function build() {
      for (var i = 0; i < N; i++) {
        var el = document.createElementNS(NS, "circle");
        el.setAttribute("class", "pl-particle");
        el.setAttribute("r", "0.85");
        var tr = document.createElementNS(NS, "polyline");
        tr.setAttribute("class", "pl-trail");
        swarm.appendChild(tr);
        swarm.appendChild(el);
        parts.push({
          x: START[0] + (Math.random() - 0.5) * 14,
          y: START[1] + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          goal: Math.random() < 0.32 ? DECOY : TARGET,   // 三成走错方向
          trail: [],
          len: 2,
          el: el, tr: tr
        });
      }
    }

    /* ---------- 一帧 ---------- */
    function step() {
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        /* 简化的 PSO 更新式：惯性 + 朝吸引子的拉力 + 一点噪声。
           只在视觉上成立，不追求数值正确 —— 这一整个动画是"视觉模拟算法行为"，
           不是科研演示，页面上也不会出现任何算法名字或公式。

           参数是调出来的，不是抄来的：k 太大粒子会瞬移到位（1 帧跨半张图），
           所以取到终端速度约 1.9 单位/帧 —— 横穿 100 单位的空间要 ~50 帧。 */
        var k = phase ? 0.0034 : 0.0010;
        p.vx = p.vx * 0.94 + (p.goal[0] - p.x) * k + (Math.random() - 0.5) * 0.12;
        p.vy = p.vy * 0.94 + (p.goal[1] - p.y) * k + (Math.random() - 0.5) * 0.12;

        // 限速：没有这个的话粒子会拖着一条直线冲过去，很廉价。
        // 收敛段放到 2.8，让它们在 PATH FOUND 之前**真的能走到目标**。
        var VMAX = phase ? 2.8 : 1.4;
        var sp = Math.hypot(p.vx, p.vy);
        if (sp > VMAX) { p.vx = p.vx / sp * VMAX; p.vy = p.vy / sp * VMAX; }

        // 贴近目标时加一点斥力 —— 让它们**环绕**目标，而不是塌缩成一个点
        var ddx = p.x - TARGET[0], ddy = p.y - TARGET[1];
        var dd = Math.hypot(ddx, ddy);
        if (dd < 5 && dd > 0.01) { p.vx += ddx / dd * 0.05; p.vy += ddy / dd * 0.05; }

        p.x += p.vx;
        p.y += p.vy;

        // 越界回弹
        if (p.x < 3 || p.x > 97) { p.vx *= -0.6; p.x = Math.min(97, Math.max(3, p.x)); }
        if (p.y < 3 || p.y > 97) { p.vy *= -0.6; p.y = Math.min(97, Math.max(3, p.y)); }

        // 障碍物：推出去并损失速度 —— 视觉上就是"被挡住、绕开"
        for (var j = 0; j < OBST.length; j++) {
          var o = OBST[j];
          if (p.x > o.x - 1.6 && p.x < o.x + o.w + 1.6 && p.y > o.y - 1.6 && p.y < o.y + o.h + 1.6) {
            var dx = p.x - (o.x + o.w / 2), dy = p.y - (o.y + o.h / 2);
            if (Math.abs(dx) / o.w > Math.abs(dy) / o.h) { p.vx = Math.abs(p.vx) * Math.sign(dx || 1); p.x += Math.sign(dx || 1) * 0.9; }
            else { p.vy = Math.abs(p.vy) * Math.sign(dy || 1); p.y += Math.sign(dy || 1) * 0.9; }
          }
        }

        // 拖尾：收敛阶段变长，"路径"就是这么显出来的
        p.trail.push(p.x, p.y);
        while (p.trail.length > p.len * 2) p.trail.splice(0, 2);

        var pts = "";
        for (var q = 0; q < p.trail.length; q += 2) pts += p.trail[q].toFixed(1) + "," + p.trail[q + 1].toFixed(1) + " ";
        p.tr.setAttribute("points", pts);
        p.el.setAttribute("cx", p.x.toFixed(1));
        p.el.setAttribute("cy", p.y.toFixed(1));
      }
    }

    function loop(now) {
      if (!t0) t0 = now;
      step();
      // 同样要扣掉补偿：粒子的探索时间不能超出压缩后的收敛点
      if (now - t0 < Math.max(160, T.found - shift)) raf = requestAnimationFrame(loop);
    }

    /* ---------- 量出首页下划线的位置 ---------- */
    // is-booting 期间 Hero 是 visibility:hidden（保留布局），
    // 所以这里量到的是文字的**最终**位置，不是被 transform 推开的位置。
    function measure() {
      var mark = document.querySelector(".hero .display .reveal-line:last-child .mark");
      if (!mark) return false;
      var r = mark.getBoundingClientRect();
      if (!r.width) return false;
      var fs = parseFloat(getComputedStyle(mark).fontSize) || 100;
      var hgt = Math.max(2, fs * 0.055);
      pl.style.setProperty("--pl-x", r.left + "px");
      pl.style.setProperty("--pl-y", (r.bottom - fs * 0.015 - hgt) + "px");
      pl.style.setProperty("--pl-w", r.width + "px");
      pl.style.setProperty("--pl-h", hgt + "px");
      return true;
    }

    function cleanup() {
      for (var i = 0; i < timers.length; i++) clearTimeout(timers[i]);
      timers.length = 0;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    /* ---------- 收尾：摘掉 is-booting ----------
       这一步同时做三件事：preloader 隐藏（CSS 只在 is-booting 下显示）、
       Hero 从 visibility:hidden 恢复、下划线在同一位置就位。
       不需要手动删 DOM，也不需要清 CSS 动画。 */
    function finish() {
      cleanup();
      window.removeEventListener("keydown", skip, true);
      window.removeEventListener("pointerdown", skip, true);
      try { sessionStorage.setItem("intro-seen", "1"); } catch (e) {}
      measure();                       // 再量一次，防止中途改过窗口尺寸
      root.classList.remove("is-booting");
      root.classList.add("is-ready");
    }

    /* ---------- 各阶段 ---------- */
    at(T.explore, function () { setStatus("SEARCHING"); });

    at(T.converge, function () {
      setStatus("CONVERGING");
      phase = 1;
      swarm.classList.add("is-converging");
      // 群体最优切换到真目标：粒子开始排成一条路线
      for (var i = 0; i < parts.length; i++) { parts[i].goal = TARGET; parts[i].len = 13; }
      // 把最靠前的几个点亮成强调色 → "最优个体正在领路"
      parts.slice().sort(function (a, b) {
        return (Math.hypot(a.x - TARGET[0], a.y - TARGET[1])) - (Math.hypot(b.x - TARGET[0], b.y - TARGET[1]));
      }).slice(0, Math.max(2, Math.round(N * 0.25))).forEach(function (p) {
        p.el.classList.add("is-best");
      });
    });

    at(T.found, function () {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      swarm.classList.add("is-done");     // 粒子淡出
      setStatus("PATH FOUND");
      stage.classList.add("is-found");
    });

    // 路径从起点画到终点
    at(T.draw, function () {
      if (!pathEl) return;
      var L;
      try { L = pathEl.getTotalLength(); } catch (e) { L = 0; }
      if (!L) return;
      pathEl.style.strokeDasharray = L;
      pathEl.style.strokeDashoffset = L;
      pathEl.style.transition = "stroke-dashoffset " + (reduce ? 200 : 560) + "ms var(--ease)";
      // 下一帧再改，确保浏览器先认下 dashoffset 的起始值
      requestAnimationFrame(function () { pathEl.style.strokeDashoffset = 0; });
    });

    at(T.enter, function () {
      measure();
      pl.classList.add("is-enter");       // 空间化开 + 那条线拉到下划线该在的位置
    });

    at(T.exit, function () { pl.classList.add("is-exit"); });
    at(T.end, finish);

    /* ---------- 起跑 ---------- */
    if (reduce) pl.classList.add("is-reduced");
    if (N) {
      build();
      requestAnimationFrame(loop);
    }
  }

  /* 按实际节点位置绘制已走路线、后续航线，以及一次驶过的光点。 */
  function setupPath() {
    var track = document.querySelector("[data-tl-track]");
    if (!track) return;
    var frame = track.closest(".tl-frame");
    var svg = frame.querySelector(".tl-svg");
    var path = svg.querySelector(".tl-path");
    var trail = svg.querySelector(".tl-trail");
    var future = svg.querySelector(".tl-future");
    var signal = svg.querySelector(".tl-signal");
    var nodes = Array.from(track.querySelectorAll("[data-tl-node]"));
    if (nodes.length < 2) return;

    var raf = 0;
    function snap(n) { return Math.round(n * 10) / 10; }
    function paint() {
      raf = 0;
      var box = svg.getBoundingClientRect();
      if (!box.width || !box.height) return;
      frame.dataset.routeReady = "";
      var points = nodes.map(function (node) {
        var r = node.getBoundingClientRect();
        return [snap(r.left - box.left + r.width / 2), snap(r.top - box.top + r.height / 2)];
      });
      var vertical = getComputedStyle(frame).getPropertyValue("--tl-flow").trim() === "vertical";
      function segment(a, b) {
        if (vertical) return " L " + b.join(" ");
        var mid = snap((a[0] + b[0]) / 2);
        return " C " + [mid, a[1], mid, b[1], b[0], b[1]].join(" ");
      }
      var last = points[points.length - 1];
      var latest = points[points.length - 2];
      var end = vertical
        ? [last[0], Math.min(box.height - 6, last[1] + 49)]
        : [snap(Math.min(box.width - 8, last[0] + (last[0] - latest[0]) * .78)),
           snap(last[1] + (last[1] - latest[1]) * .44)];
      var d = "M " + points[0].join(" ");
      for (var i = 1; i < points.length - 1; i++) d += segment(points[i - 1], points[i]);
      var onward = "M " + latest.join(" ") + segment(latest, last) + segment(last, end);
      svg.setAttribute("viewBox", "0 0 " + box.width + " " + box.height);
      path.setAttribute("d", d);
      trail.setAttribute("d", d);
      future.setAttribute("d", onward);
      signal.setAttribute("d", d + segment(latest, last) + segment(last, end));
    }
    if (!reduce && "IntersectionObserver" in window) {
      var arrival = new IntersectionObserver(function (entries) {
        if (entries[0].intersectionRatio < .7) return;
        frame.dataset.routePlay = "";
        arrival.disconnect();
      }, { rootMargin: "0px 0px -8%", threshold: .7 });
      arrival.observe(nodes[0]);
    }
    function schedule() { if (!raf) raf = requestAnimationFrame(paint); }
    if ("ResizeObserver" in window) {
      var observer = new ResizeObserver(schedule);
      observer.observe(frame);
      nodes.forEach(function (node) { observer.observe(node.parentElement); });
    }
    document.addEventListener("langchange", schedule);
    window.addEventListener("resize", schedule, { passive: true });
    paint();
  }

  /* ═══════════════ 主题切换 ═══════════════
     首次应用在 <head> 的内联脚本里就完成了（避免闪屏），这里只负责：
       · 补齐按钮的 aria 状态与 meta theme-color
       · 点击切换 + 持久化
       · 用户没手动选过时跟随系统变化
     与语言切换互不干涉：语言状态存在自己的键上，主题从不读它。 */
  function setupTheme() {
    var root = document.documentElement;
    var btn = document.querySelector("[data-theme-toggle]");
    var meta = document.querySelector("#meta-theme-color");
    var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;
    var SWATCH = { dark: "#17191E", light: "#F5F5F2" };
    function label() {
      if (btn) btn.setAttribute("aria-label", langIsEn() ? "Light theme" : "亮色主题");
    }
    document.addEventListener("langchange", label);
    label();
    var animTimer = 0;

    function savedTheme() {
      try { return localStorage.getItem("theme"); } catch (e) { return null; }
    }

    function apply(theme, animate) {
      root.setAttribute("data-theme", theme);
      if (meta) meta.setAttribute("content", SWATCH[theme] || SWATCH.dark);
      if (btn) {
        btn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
      }
      // 只在切换的那一刻挂过渡类。常驻的话，页面里其它属性的变化也会被拖慢。
      if (animate && !reduce) {
        root.classList.add("is-theming");
        clearTimeout(animTimer);
        animTimer = setTimeout(function () { root.classList.remove("is-theming"); }, 260);
      }
    }

    // <head> 已经设过一次，这里只是把 aria / meta 补齐
    apply(root.getAttribute("data-theme") === "light" ? "light" : "dark", false);

    if (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        try { localStorage.setItem("theme", next); } catch (e) {}
        apply(next, true);
      });
    }

    // 用户没主动选过 → 跟随系统
    if (mq) {
      var onSys = function () { if (!savedTheme()) apply(mq.matches ? "light" : "dark", true); };
      if (mq.addEventListener) mq.addEventListener("change", onSys);
      else if (mq.addListener) mq.addListener(onSys);
    }
  }

  /* 当前语言。由 <head> 的内联脚本在首屏前写好，切换时改同一个属性。
     所有会随语言变的东西统一读它 —— 主题、计时器、将来新加的组件都走这里。 */
  function langIsEn() {
    return document.documentElement.getAttribute("data-lang") === "en";
  }

  /* ═══════════════ 中英文切换 ═══════════════
     只切「内容层」。品牌层（导航、区块标题、阶段标签、品牌名、
     Loading 文案、平台名 / 官方赛事名）**根本没有 data-en 属性**，
     所以切不到它们 —— 这是结构上的保证，不是靠自觉。

     页面上永远只有一份内容：中文渲染进 HTML（首屏 / SEO / 无 JS 都靠它），
     英文只挂在 data-en 属性上。切换 = 换 textContent，不复制 DOM。

     刷新不丢、不动滚动位置、不重播 Loading、与主题互不干涉
     （两者各存各的 localStorage 键）。 */
  function setupLang() {
    var root = document.documentElement;
    var btns = document.querySelectorAll("[data-lang-btn]");
    var nodes = document.querySelectorAll("[data-en]");
    var attrs = ["title", "label", "placeholder", "alt"].map(function (key) {
      return [key, document.querySelectorAll("[data-en-" + key + "]")];
    });
    var htmls = document.querySelectorAll("[data-en-html]");
    var fadeTimer = 0;

    function paint(lang) {
      var isEn = lang === "en";
      Array.prototype.forEach.call(nodes, function (n) {
        var next = isEn ? n.getAttribute("data-en") : n.getAttribute("data-zh");
        if (next === null) return;
        // 只替换直接文本节点，别把子元素（比如 <small> 里的单位）冲掉
        var textNodes = [];
        for (var i = 0; i < n.childNodes.length; i++) {
          if (n.childNodes[i].nodeType === 3 && n.childNodes[i].nodeValue.trim()) textNodes.push(n.childNodes[i]);
        }
        if (textNodes.length) textNodes[0].nodeValue = next;
        else n.textContent = next;
        n.setAttribute("lang", isEn ? "en" : "zh-CN");
      });
      // 内容里本来带标签的（about 的 |高亮|）：换 innerHTML。
      // 两边的 HTML 都是构建期我们自己生成的，不含用户输入。
      Array.prototype.forEach.call(htmls, function (n) {
        n.innerHTML = isEn ? n.getAttribute("data-en-html") : n.getAttribute("data-zh-html");
        n.setAttribute("lang", isEn ? "en" : "zh-CN");
      });
      attrs.forEach(function (entry) {
        var key = entry[0], name = key === "label" ? "aria-label" : key;
        entry[1].forEach(function (n) { n.setAttribute(name, n.getAttribute("data-" + lang + "-" + key)); });
      });
      Array.prototype.forEach.call(btns, function (b) {
        var on = b.getAttribute("data-lang-btn") === lang;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      root.setAttribute("lang", isEn ? "en" : "zh-CN");
    }

    function apply(lang, animate) {
      var done = function () {
        paint(lang);
        root.classList.remove("is-switching");
        // 通知依赖语言的组件（页脚计时器的单位要跟着换）
        document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
      };
      if (animate && !reduce) {
        // 140ms 淡出 → 换字 → CSS 过渡淡入。纯 opacity，不做位移，不会引起布局抖动。
        root.classList.add("is-switching");
        clearTimeout(fadeTimer);
        fadeTimer = setTimeout(done, 140);
      } else {
        done();
      }
    }

    // 首屏：<head> 已经定好属性，这里按它把内容刷成对应语言（不带动画）
    apply(langIsEn() ? "en" : "zh", false);

    Array.prototype.forEach.call(btns, function (b) {
      b.addEventListener("click", function () {
        var next = b.getAttribute("data-lang-btn");
        if (next === root.getAttribute("data-lang")) return;
        root.setAttribute("data-lang", next);
        try { localStorage.setItem("lang", next); } catch (e) {}
        apply(next, true);
      });
    });
  }

  /* ═══════════════ 上线计时 ═══════════════
     页脚那行 SITE AGE。

     全程用 **绝对时间差**（Date.now() − 起始时刻）现算，不是每秒 +1 ——
     所以标签页被挂起、系统休眠、定时器被浏览器节流之后再回来，
     显示的值依然是对的，不会累积漂移。

     起始日期来自 HTML 上的 data-since（构建期从 profile.json 注入），
     页面上不写死任何数字；元素不存在或日期非法时直接返回，
     其它内容完全不受影响。

     **算的是「网站上线至今」，不是「服务器在线时长」** —— 静态站没有常驻进程，
     这个数字不能当成可用性指标。 */
  function setupSiteAge() {
    var el = document.querySelector("[data-site-age]");
    if (!el) return;

    var since = Date.parse(el.getAttribute("data-since") || "");
    if (isNaN(since)) { el.remove(); return; }   // 日期缺失/非法：整块撤掉，不留占位符

    var nDay = el.querySelector("[data-age-d]");
    var nHms = el.querySelector("[data-age-hms]");
    var nUnit = el.querySelector("[data-age-ud]");
    if (!nDay || !nHms) return;

    var timer = 0;
    var pad = function (n) { return n < 10 ? "0" + n : "" + n; };

    function render() {
      var ms = Date.now() - since;
      if (ms < 0) ms = 0;                       // 起始日期在未来 → 按 0，不显示负数
      var total = Math.floor(ms / 1000);
      var d = Math.floor(total / 86400);
      var h = Math.floor((total % 86400) / 3600);
      var m = Math.floor((total % 3600) / 60);
      var s = total % 60;
      nDay.textContent = d.toLocaleString("en-US");   // 千分位，「1,280 天」更好读
      nHms.textContent = pad(h) + ":" + pad(m) + ":" + pad(s);
      if (nUnit) nUnit.textContent = langIsEn() ? (d === 1 ? "day" : "days") : "天";
    }

    function start() { if (!timer) timer = setInterval(render, 1000); }
    function stop() { if (timer) { clearInterval(timer); timer = 0; } }

    render();
    start();

    // 切到后台就停表（省电）；回前台先补算一次再继续 ——
    // 挂起期间浏览器会把 setInterval 节流到分钟级，靠这个事件纠正
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { stop(); } else { render(); start(); }
    });
    // 组件卸载 / 页面离开：清掉定时器
    // 语言切换后单位要跟着换（天 / days）
    document.addEventListener("langchange", render);
    window.addEventListener("pageshow", function () {
      if (!document.hidden) { render(); start(); }
    });
    window.addEventListener("pagehide", stop);
  }

  /* ------------------------------------------------------------------ */
  setupReveal();
  setupScroll();
  setupPath();
  setupTheme();
  setupLang();
  setupAwardFilters();
  setupRating();
  setupTopbar();
  setupDrawer();
  setupWaypoints();
  setupSiteFind();
  setupSiteAge();
  setupPointer();

  // 告诉 <head> 里的守卫脚本：JS 一切正常，可以保持入场动画
  window.__SITE_READY = true;

  // Preloader 放在最后起：前面都装好了再开始放动画，
  // 而且它内部出错也不会影响上面任何一个系统。
  try {
    setupPreloader();
  } catch (e) {
    document.documentElement.classList.remove("is-booting");
    if (window.console) console.warn("preloader skipped:", e);
  }
})();
