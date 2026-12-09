/* 吃什么 — 流程、状态与页面接线 */
(function () {
  'use strict';

  var STORE_KEY = 'chishenme.v1';
  var MAX_HISTORY = 20;

  var CATEGORIES = [
    { key: 'noodles', label: '面食', latin: 'NOODLES' },
    { key: 'rice', label: '米饭', latin: 'RICE' },
    { key: 'rice-noodles', label: '米粉', latin: 'RICE NOODLES' },
    { key: 'dumplings', label: '饺子馄饨', latin: 'DUMPLINGS' },
    { key: 'buns', label: '包点', latin: 'BUNS' },
    { key: 'fried', label: '炒饭炒面', latin: 'FRIED' },
    { key: 'snacks', label: '小吃', latin: 'SMALL PLATES' }
  ];

  var CATEGORY_LABEL = {};
  CATEGORIES.forEach(function (c) { CATEGORY_LABEL[c.key] = c.label; });

  var SPICE_ORDER = ['none', 'mild', 'medium', 'hot', 'any'];
  var SPICE_TEXT = { none: '不辣', mild: '微辣', medium: '中辣', hot: '重辣', any: '随意' };
  var DISH_SPICE = ['不辣', '微辣', '中辣', '重辣', '很辣'];

  var RESTRICTIONS = [
    ['cilantro', '不要香菜', '香菜'],
    ['scallion', '不要葱', '葱'],
    ['garlic', '不要蒜', '蒜'],
    ['peanut', '不要花生', '花生'],
    ['seafood', '不要海鲜', '海鲜'],
    ['beef', '不要牛肉', '牛肉'],
    ['pork', '不要猪肉', '猪肉'],
    ['chicken', '不要鸡肉', '鸡肉'],
    ['egg', '不要鸡蛋', '鸡蛋'],
    ['offal', '不要内脏', '内脏']
  ];
  var MEAT_TAGS = ['seafood', 'beef', 'pork', 'chicken', 'offal'];

  var META = {
    categories: { indicator: '01 / 03', back: false, sound: false },
    spice: { indicator: '02 / 03', back: true, sound: false },
    count: { indicator: '03 / 03', back: true, sound: false },
    wheel: { indicator: '', back: true, sound: true },
    result: { indicator: '', back: false, sound: false },
    confirm: { indicator: '', back: false, sound: false },
    exhausted: { indicator: '', back: false, sound: false },
    lastone: { indicator: '', back: false, sound: false }
  };

  var state = {
    categories: [],
    spice: 'any',
    restrictions: [],
    vegetarian: false,
    count: 8,
    sound: true,
    history: [],
    session: null,
    result: null
  };

  var reducedQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var spinBtn, backBtn, soundBtn, stepIndicator, liveRegion;
  var screens = {};
  var currentScreen = 'categories';
  var wheel = null;
  var spinning = false;
  var lastTickAt = 0;
  var tickCount = 0;
  var resumeAvailable = false;
  var audioCtx = null;

  /* ── 持久化 ─────────────────────────────────────────── */

  function sanitize(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var prefs = raw.prefs || {};
    var cats = Array.isArray(prefs.categories) ? prefs.categories.filter(function (k) {
      return CATEGORIES.some(function (c) { return c.key === k; });
    }) : [];
    var rest = Array.isArray(prefs.restrictions) ? prefs.restrictions.filter(function (k) {
      return RESTRICTIONS.some(function (r) { return r[0] === k; });
    }) : [];
    var spice = SPICE_ORDER.indexOf(prefs.spice) !== -1 ? prefs.spice : 'any';
    var count;
    if (prefs.count === 'all') {
      count = 'all';
    } else {
      count = Math.round(Number(prefs.count));
      if (!isFinite(count)) count = 8;
      count = Math.max(4, count);
    }

    var history = Array.isArray(raw.history) ? raw.history.filter(function (h) {
      return h && typeof h.id === 'string' && typeof h.name === 'string';
    }).slice(0, MAX_HISTORY) : [];

    return {
      prefs: {
        categories: cats,
        spice: spice,
        restrictions: rest,
        vegetarian: prefs.vegetarian === true,
        count: count,
        sound: prefs.sound !== false
      },
      history: history
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return null;
      return sanitize(JSON.parse(raw));
    } catch (e) {
      return null;
    }
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        v: 2,
        prefs: {
          categories: state.categories.slice(),
          spice: state.spice,
          restrictions: state.restrictions.slice(),
          vegetarian: state.vegetarian,
          count: state.count,
          sound: state.sound
        },
        history: state.history.slice(0, MAX_HISTORY)
      }));
    } catch (e) {
      /* 隐私模式或配额满：静默继续，功能不依赖存储 */
    }
  }

  /* ── 声音 ───────────────────────────────────────────── */

  function ensureAudio() {
    if (!state.sound) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) {
      try { audioCtx = new AC(); } catch (e) { audioCtx = null; return; }
    }
    if (audioCtx.state === 'suspended' && audioCtx.resume) {
      audioCtx.resume().catch(function () {});
    }
  }

  function playTick() {
    if (!state.sound || !audioCtx) return;
    try {
      var t = audioCtx.currentTime;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1450 + Math.random() * 260, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.045, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.07);
    } catch (e) { /* 忽略音频错误 */ }
  }

  function playChime() {
    if (!state.sound || !audioCtx) return;
    var notes = [[784, 0], [1046.5, 0.13]];
    try {
      notes.forEach(function (pair) {
        var t = audioCtx.currentTime + pair[1];
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(pair[0], t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.075, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + 1.2);
      });
    } catch (e) { /* 忽略音频错误 */ }
  }

  function vibrate(ms) {
    if (navigator.vibrate) {
      try { navigator.vibrate(ms); } catch (e) { /* iOS 不支持 */ }
    }
  }

  function tapFeedback() {
    vibrate(8);
    ensureAudio();
    playTick();
  }

  /* ── 界面：分类 ─────────────────────────────────────── */

  var catList, allBtn, clearBtn, selCount, catNext, resumeBox, resumeText;

  function buildCategories() {
    catList.innerHTML = '';
    CATEGORIES.forEach(function (c, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-row';
      btn.setAttribute('role', 'checkbox');
      btn.setAttribute('aria-checked', 'false');
      btn.dataset.key = c.key;
      btn.innerHTML =
        '<span class="idx" aria-hidden="true">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<span class="cat-name">' + c.label + '</span>' +
        '<span class="cat-latin" aria-hidden="true">' + c.latin + '</span>' +
        '<span class="mark" aria-hidden="true"></span>';
      btn.addEventListener('click', function () {
        var idx = state.categories.indexOf(c.key);
        if (idx === -1) state.categories.push(c.key);
        else state.categories.splice(idx, 1);
        tapFeedback();
        save();
        renderCategories();
      });
      catList.appendChild(btn);
    });
  }

  function renderCategories() {
    var rows = catList.querySelectorAll('.cat-row');
    for (var i = 0; i < rows.length; i++) {
      var on = state.categories.indexOf(rows[i].dataset.key) !== -1;
      rows[i].classList.toggle('is-on', on);
      rows[i].setAttribute('aria-checked', on ? 'true' : 'false');
    }
    var n = state.categories.length;
    selCount.textContent = '已选 ' + n + ' 类';
    catNext.disabled = n === 0;
    allBtn.setAttribute('aria-pressed', n === CATEGORIES.length ? 'true' : 'false');
  }

  function selectAll() {
    if (state.categories.length === CATEGORIES.length) state.categories = [];
    else state.categories = CATEGORIES.map(function (c) { return c.key; });
    save();
    renderCategories();
  }

  function clearCategories() {
    state.categories = [];
    save();
    renderCategories();
  }

  /* ── 界面：辣度与忌口 ───────────────────────────────── */

  var spiceSeg, chipsBox, vegBtn, spiceNext, skipBtn;

  function buildChips() {
    chipsBox.innerHTML = '';
    RESTRICTIONS.forEach(function (pair) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'card restrict-card';
      chip.dataset.tag = pair[0];
      chip.dataset.label = pair[1];
      chip.setAttribute('aria-pressed', 'false');
      chip.setAttribute('aria-label', pair[1]);
      chip.innerHTML =
        '<span class="word">' + pair[2] + '</span>' +
        '<span class="included" aria-hidden="true">已包含</span>';
      chip.addEventListener('click', function () {
        if (chip.disabled) return;
        var idx = state.restrictions.indexOf(pair[0]);
        if (idx === -1) state.restrictions.push(pair[0]);
        else state.restrictions.splice(idx, 1);
        tapFeedback();
        save();
        renderSpice();
      });
      chipsBox.appendChild(chip);
    });
  }

  function updateSpiceBar() {
    var n = eligibleDishes().length;
    if (n === 0) {
      spiceNext.disabled = true;
      spiceNext.classList.add('is-zero');
      spiceNext.textContent = '没有符合的菜，请放宽条件';
    } else {
      spiceNext.disabled = false;
      spiceNext.classList.remove('is-zero');
      spiceNext.textContent = '继续 · 符合条件的有 ' + n + ' 道';
    }
  }

  function renderSpice() {
    var items = spiceSeg.querySelectorAll('.spice-card');
    for (var i = 0; i < items.length; i++) {
      var on = items[i].dataset.spice === state.spice;
      items[i].classList.toggle('is-on', on);
      items[i].setAttribute('aria-checked', on ? 'true' : 'false');
      items[i].tabIndex = on ? 0 : -1;
    }

    vegBtn.classList.toggle('is-on', state.vegetarian);
    vegBtn.setAttribute('aria-pressed', state.vegetarian ? 'true' : 'false');

    var chips = chipsBox.querySelectorAll('.restrict-card');
    for (var j = 0; j < chips.length; j++) {
      var tag = chips[j].dataset.tag;
      var included = state.vegetarian && MEAT_TAGS.indexOf(tag) !== -1;
      var pressed = state.restrictions.indexOf(tag) !== -1;
      chips[j].classList.toggle('is-on', pressed);
      chips[j].classList.toggle('is-disabled', included);
      chips[j].disabled = included;
      chips[j].setAttribute('aria-disabled', included ? 'true' : 'false');
      chips[j].setAttribute('aria-pressed', pressed ? 'true' : 'false');
      chips[j].setAttribute('aria-label', chips[j].dataset.label + (included ? '，已包含' : ''));
    }

    updateSpiceBar();
  }

  function selectSpice(btn, focus) {
    if (!btn) return;
    state.spice = btn.dataset.spice;
    tapFeedback();
    save();
    renderSpice();
    if (focus) btn.focus({ preventScroll: true });
  }

  /* ── 界面：数量 ─────────────────────────────────────── */

  var countRange, countNum, countMaxLabel, quickBox, quickAllNum, eligibleNum, shortfall, shortfallText, shortfallActions, countNext;

  function eligibleDishes() {
    return Filter.filterDishes(window.FOODS, {
      categories: state.categories,
      spice: state.spice,
      restrictions: state.restrictions,
      vegetarian: state.vegetarian
    });
  }

  function requestedCount(n) {
    return state.count === 'all' ? n : Filter.Count.value(state.count, n);
  }

  function updateCountScreen(allowOver) {
    var n = eligibleDishes().length;
    var max = Filter.Count.max(n);

    /* 从筛选页回到这里时，旧值不能大于新的候选池；输入框里明确超出的请求保留，并给出提示。 */
    if (!allowOver && n >= 4 && state.count !== 'all' && Filter.Count.value(state.count, n) > n) {
      state.count = n;
      save();
    }

    var shown = state.count === 'all' ? n : Filter.Count.value(state.count, n);
    var isAll = state.count === 'all' || shown === n;
    if (document.activeElement !== countNum) countNum.value = String(shown);
    countNum.style.width = (Math.max(1.2, String(shown).length * 0.58)).toFixed(2) + 'em';
    countRange.max = String(max);
    countRange.value = String(Math.min(max, Math.max(4, shown)));
    countRange.disabled = n < 4;
    countRange.setAttribute('aria-valuetext', isAll ? '全部 ' + n + ' 道' : shown + ' 道');
    countRange.style.setProperty('--pct', rangePercent(Number(countRange.value), max) + '%');
    countMaxLabel.textContent = String(max);
    eligibleNum.textContent = String(n);
    quickAllNum.textContent = String(n);

    var quick = quickBox.querySelectorAll('button');
    for (var i = 0; i < quick.length; i++) {
      var raw = quick[i].dataset.count;
      var qn = raw === 'all' ? n : Number(raw);
      var over = raw !== 'all' && qn > n;
      var on = raw === 'all' ? isAll : (shown === qn && shown !== n);
      quick[i].classList.toggle('is-on', on);
      quick[i].disabled = n === 0 || over;
      quick[i].setAttribute('aria-disabled', (n === 0 || over) ? 'true' : 'false');
      quick[i].setAttribute('aria-label', raw === 'all' ? '全部 ' + n + ' 道' : qn + ' 道');
    }

    shortfallActions.innerHTML = '';
    countNext.classList.remove('is-zero');

    if (n === 0) {
      shortfall.hidden = false;
      shortfallText.textContent = '没有菜符合现在的条件。放宽一项忌口，或者换个分类试试。';
      addShortfallAction('调整偏好', 'btn btn-secondary', backToPrefs);
      countNext.disabled = true;
      countNext.classList.add('is-zero');
      countNext.textContent = '没有符合的菜，请调整偏好';
      return;
    }

    if (n === 1) {
      shortfall.hidden = false;
      shortfallText.textContent = '只有 1 道符合条件，直接给你这道，不用转了。';
      addShortfallAction('就吃这道', 'btn btn-secondary', proceed);
      countNext.disabled = true;
      countNext.textContent = isAll ? '继续 · 全部 1 道' : '继续 · 转盘上放 1 道';
      return;
    }

    if (n < 4) {
      shortfall.hidden = false;
      shortfallText.textContent = '目前只有 ' + n + ' 道符合你的条件，要减少数量，还是调整偏好？';
      if (shown !== n) {
        addShortfallAction('用 ' + n + ' 道', 'btn btn-secondary', function () {
          state.count = n;
          save();
          updateCountScreen();
        });
      }
      addShortfallAction('调整偏好', 'btn btn-secondary', backToPrefs);
      countNext.disabled = shown !== n;
      countNext.textContent = isAll ? '继续 · 全部 ' + n + ' 道' : '继续 · 转盘上放 ' + shown + ' 道';
      return;
    }

    if (shown > n) {
      shortfall.hidden = false;
      shortfallText.textContent = '目前只有 ' + n + ' 道符合你的条件，要减少数量，还是调整偏好？';
      addShortfallAction('用 ' + n + ' 道', 'btn btn-secondary', function () {
        state.count = n;
        save();
        updateCountScreen();
      });
      addShortfallAction('调整偏好', 'btn btn-secondary', backToPrefs);
      countNext.disabled = true;
      countNext.textContent = '继续 · 转盘上放 ' + shown + ' 道';
      return;
    }

    shortfall.hidden = true;
    countNext.disabled = false;
    countNext.textContent = isAll ? '继续 · 全部 ' + n + ' 道' : '继续 · 转盘上放 ' + shown + ' 道';
  }

  function rangePercent(value, max) {
    var hi = Math.max(4, max || 4);
    var v = Math.min(hi, Math.max(4, value));
    if (hi === 4) return 0;
    return (v - 4) / (hi - 4) * 100;
  }

  function addShortfallAction(label, cls, handler) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.textContent = label;
    b.addEventListener('click', function () {
      tapFeedback();
      handler();
    });
    shortfallActions.appendChild(b);
  }

  function backToPrefs() {
    show('spice');
    renderSpice();
  }

  /* ── 屏幕切换 ───────────────────────────────────────── */

  var newRoundNote;

  function show(name, focusTarget) {
    var meta = META[name] || {};
    Object.keys(screens).forEach(function (key) {
      var el = screens[key];
      if (key === name) {
        el.hidden = false;
        el.classList.remove('is-active');
        void el.offsetWidth;
        el.classList.add('is-active');
      } else {
        el.hidden = true;
        el.classList.remove('is-active');
      }
    });
    currentScreen = name;

    backBtn.hidden = !meta.back;
    soundBtn.hidden = !meta.sound;
    if (meta.indicator) {
      stepIndicator.textContent = meta.indicator;
      stepIndicator.hidden = false;
    } else {
      stepIndicator.hidden = true;
    }

    window.scrollTo(0, 0);

    if (focusTarget) {
      focusTarget.focus({ preventScroll: true });
    } else {
      var heading = screens[name] && screens[name].querySelector('h1');
      if (heading) heading.focus({ preventScroll: true });
    }
  }

  function announce(text) {
    if (liveRegion) liveRegion.textContent = text;
  }

  /* ── 转盘 ───────────────────────────────────────────── */

  function ensureWheel() {
    if (wheel) return wheel;
    var canvas = document.getElementById('wheelCanvas');
    wheel = window.Wheel.create(canvas, {
      reducedMotion: function () { return !!(reducedQuery && reducedQuery.matches); },
      onTick: function () {
        var now = performance.now();
        if (now - lastTickAt < 45) return;
        lastTickAt = now;
        playTick();
        tickCount++;
        if (tickCount % 3 === 0) vibrate(6);
      },
      onPointer: function (info) {
        if (!state.session) return;
        if (state.session.pool.length >= 31) {
          if (info && info.dish) {
            liveName.hidden = false;
            liveName.textContent = info.dish.name;
          }
        } else {
          liveName.hidden = true;
          liveName.textContent = '';
        }
      }
    });
    return wheel;
  }

  var liveName;

  function enterWheel(pool) {
    show('wheel');
    ensureWheel();
    wheel.resize();
    wheel.setDishes(pool);
    if (pool.length >= 31) {
      liveName.hidden = false;
      liveName.textContent = pool[0] ? pool[0].name : '';
    } else {
      liveName.hidden = true;
      liveName.textContent = '';
    }
    updateWheelMeta();
    spinBtn.disabled = false;
    spinBtn.focus({ preventScroll: true });
  }

  function updateWheelMeta() {
    var session = state.session;
    if (!session) return;
    var rounds = session.rejected.length + 1;
    document.getElementById('wheelRound').textContent = '第 ' + rounds + ' 轮';
    document.getElementById('wheelTotal').textContent = session.pool.length + ' 道候选';
    document.getElementById('candCount').textContent = String(session.pool.length);
    renderCandidates();
  }

  var candRenderToken = 0;

  function renderCandidates() {
    var panel = document.getElementById('candPanel');
    var list = document.getElementById('candList');
    if (!list || !panel || !state.session) return;
    if (panel.hidden) {
      candRenderToken++;
      list.innerHTML = '';
      return;
    }
    var rejectedIds = {};
    state.session.rejected.forEach(function (d) { rejectedIds[d.id] = true; });
    var items = [];
    state.session.pool.forEach(function (dish) {
      items.push({ dish: dish, out: false });
    });
    state.session.rejected.slice().reverse().forEach(function (dish) {
      items.push({ dish: dish, out: true });
    });

    var token = ++candRenderToken;
    list.innerHTML = '';
    var cursor = 0;
    function chunk() {
      if (token !== candRenderToken) return;
      var frag = document.createDocumentFragment();
      var end = Math.min(cursor + 60, items.length);
      for (; cursor < end; cursor++) {
        var li = document.createElement('li');
        if (items[cursor].out) li.className = 'is-out';
        li.textContent = items[cursor].dish.name;
        frag.appendChild(li);
      }
      list.appendChild(frag);
      if (cursor < items.length) requestAnimationFrame(chunk);
    }
    chunk();
  }

  function startSpin() {
    if (spinning || !state.session || !state.session.pool.length) return;
    ensureAudio();
    spinning = true;
    tickCount = 0;
    spinBtn.disabled = true;
    var session = state.session;
    wheel.spin().then(function (res) {
      spinning = false;
      spinBtn.disabled = false;
      if (!res || !res.dish) return;
      playChime();
      vibrate(36);
      session.last = res.dish;
      state.result = res.dish;
      announce('转到了：' + res.dish.name);
      window.setTimeout(function () {
        if (currentScreen === 'wheel' && state.result === res.dish) showResult(res.dish);
      }, 760);
    }).catch(function () {
      spinning = false;
      spinBtn.disabled = false;
    });
  }

  /* ── 结果 / 确认 ─────────────────────────────────────── */

  function fillResult(dish) {
    document.getElementById('resultName').textContent = dish.name;
    document.getElementById('resultDesc').textContent = dish.description;
    var tags = [
      CATEGORY_LABEL[dish.category] || '',
      DISH_SPICE[dish.spice] || '',
      dish.soup === 'soup' ? '汤' : '干',
      '¥' + dish.price[0] + '–' + dish.price[1]
    ].filter(Boolean);
    var box = document.getElementById('resultTags');
    box.innerHTML = '';
    tags.forEach(function (t) {
      var span = document.createElement('span');
      span.className = 'tag';
      span.textContent = t;
      box.appendChild(span);
    });
  }

  function showResult(dish) {
    fillResult(dish);
    show('result');
    announce('今天吃：' + dish.name);
  }

  function addHistory(dish) {
    state.history = state.history.filter(function (h) { return h.id !== dish.id; });
    state.history.unshift({ id: dish.id, name: dish.name, at: Date.now() });
    state.history = state.history.slice(0, MAX_HISTORY);
    save();
  }

  function confirmDish(dish) {
    if (!dish) return;
    addHistory(dish);
    document.getElementById('confirmName').textContent = dish.name;
    show('confirm');
    var section = screens.confirm;
    section.classList.remove('is-drawn');
    void section.offsetWidth;
    section.classList.add('is-drawn');
    playChime();
    announce('已选：' + dish.name);
  }

  /* ── 多轮 ───────────────────────────────────────────── */

  function nextRound() {
    var session = state.session;
    if (!session || !session.last) {
      show('wheel');
      return;
    }
    var dish = session.last;
    session.rejected.push(dish);
    session.pool = session.pool.filter(function (d) { return d.id !== dish.id; });
    session.last = null;
    state.result = null;

    if (session.pool.length === 0) {
      showExhausted('这一轮的菜都看过了，没有一道想吃？');
      return;
    }
    if (session.pool.length === 1) {
      showLastOne(session.pool[0]);
      return;
    }
    enterWheel(session.pool);
  }

  function regenerate() {
    var session = state.session;
    if (!session) {
      show('categories');
      return;
    }
    var rejectedIds = {};
    session.rejected.forEach(function (d) { rejectedIds[d.id] = true; });
    var pool = eligibleDishes().filter(function (d) { return !rejectedIds[d.id]; });

    if (pool.length === 0) {
      showExhausted('没有别的菜了。改改偏好，或者重新开始。');
      return;
    }
    if (pool.length === 1) {
      session.pool = pool;
      session.last = null;
      showLastOne(pool[0]);
      return;
    }
    var count = Math.min(requestedCount(pool.length), pool.length);
    session.pool = Filter.pickPool(pool, count, Math.random);
    session.last = null;
    runNewSession(session.pool);
  }

  function runNewSession(pool) {
    state.session = {
      pool: pool,
      rejected: [],
      last: null
    };
    state.result = null;
    enterWheel(pool);
  }

  function showExhausted(message) {
    if (message) document.getElementById('exhaustedText').textContent = message;
    show('exhausted');
    announce('都转完了');
  }

  function showLastOne(dish) {
    document.getElementById('lastName').textContent = dish.name;
    state.result = dish;
    if (state.session) state.session.last = dish;
    show('lastone');
    announce('只剩一道：' + dish.name);
  }

  function restart() {
    state.categories = [];
    state.spice = 'any';
    state.restrictions = [];
    state.vegetarian = false;
    state.count = 8;
    state.session = null;
    state.result = null;
    resumeAvailable = false;
    resumeBox.hidden = true;
    newRoundNote.hidden = true;
    save();
    renderCategories();
    renderSpice();
    show('categories');
    announce('重新开始');
  }

  function editPrefs() {
    show('spice');
    renderSpice();
  }

  /* ── 步骤推进 ───────────────────────────────────────── */

  function proceed() {
    var n = eligibleDishes().length;
    if (n === 0) { updateCountScreen(); return; }
    if (n === 1) {
      var dish = eligibleDishes()[0];
      state.session = { pool: [dish], rejected: [], last: dish };
      state.result = dish;
      document.getElementById('resultName').textContent = dish.name;
      fillResult(dish);
      show('result');
      announce('只有一道：' + dish.name);
      return;
    }
    var count = Math.min(requestedCount(n), n);
    var pool = Filter.pickPool(eligibleDishes(), count, Math.random);
    if (pool.length < 2) { updateCountScreen(); return; }
    resumeAvailable = false;
    resumeBox.hidden = true;
    runNewSession(pool);
  }

  function quickStart() {
    if (!state.categories.length) return;
    var eligible = eligibleDishes();
    if (eligible.length === 0) {
      show('count');
      updateCountScreen();
      announce('没有符合条件的菜');
      return;
    }
    if (eligible.length === 1) {
      var one = eligible[0];
      state.session = { pool: [one], rejected: [], last: one };
      state.result = one;
      fillResult(one);
      show('result');
      announce('只有一道：' + one.name);
      return;
    }
    var pool = Filter.pickPool(eligible, Math.min(requestedCount(eligible.length), eligible.length), Math.random);
    resumeAvailable = false;
    resumeBox.hidden = true;
    runNewSession(pool);
  }

  function goBack() {
    if (currentScreen === 'spice') {
      newRoundNote.hidden = !state.session;
      show('categories');
      renderCategories();
      return;
    }
    if (currentScreen === 'count') { show('spice'); renderSpice(); return; }
    if (currentScreen === 'wheel') {
      if (spinning) return;
      show('count');
      updateCountScreen();
    }
  }

  /* ── 声音开关 ───────────────────────────────────────── */

  function renderSound() {
    soundBtn.setAttribute('aria-pressed', state.sound ? 'true' : 'false');
    soundBtn.setAttribute('aria-label', state.sound ? '关闭提示音' : '打开提示音');
  }

  function toggleSound() {
    state.sound = !state.sound;
    if (state.sound) ensureAudio();
    renderSound();
    save();
    if (state.sound) playTick();
  }

  /* ── 初始化 ─────────────────────────────────────────── */

  function init() {
    spinBtn = document.getElementById('spinBtn');
    backBtn = document.getElementById('backBtn');
    soundBtn = document.getElementById('soundBtn');
    stepIndicator = document.getElementById('stepIndicator');
    liveRegion = document.getElementById('live');
    liveName = document.getElementById('liveName');
    newRoundNote = document.getElementById('newRoundNote');

    catList = document.getElementById('catList');
    allBtn = document.getElementById('allBtn');
    clearBtn = document.getElementById('clearBtn');
    selCount = document.getElementById('selCount');
    catNext = document.getElementById('catNext');
    resumeBox = document.getElementById('resume');
    resumeText = document.getElementById('resumeText');

    spiceSeg = document.getElementById('spiceSeg');
    chipsBox = document.getElementById('restrictChips');
    vegBtn = document.getElementById('vegBtn');
    spiceNext = document.getElementById('spiceNext');
    skipBtn = document.getElementById('skipBtn');

    countRange = document.getElementById('countRange');
    countNum = document.getElementById('countNum');
    countMaxLabel = document.getElementById('countMaxLabel');
    quickBox = document.getElementById('quickCounts');
    quickAllNum = document.getElementById('quickAllNum');
    eligibleNum = document.getElementById('eligibleNum');
    shortfall = document.getElementById('shortfall');
    shortfallText = document.getElementById('shortfallText');
    shortfallActions = document.getElementById('shortfallActions');
    countNext = document.getElementById('countNext');

    document.querySelectorAll('[data-screen]').forEach(function (el) {
      screens[el.dataset.screen] = el;
    });

    var saved = load();
    if (saved) {
      state.categories = saved.prefs.categories;
      state.spice = saved.prefs.spice;
      state.restrictions = saved.prefs.restrictions;
      state.vegetarian = saved.prefs.vegetarian;
      state.count = saved.prefs.count;
      state.sound = saved.prefs.sound;
      state.history = saved.history;
      resumeAvailable = state.categories.length > 0;
    }

    buildCategories();
    buildChips();
    renderCategories();
    renderSpice();
    renderSound();
    updateCountScreen();

    if (resumeAvailable) {
      resumeBox.hidden = false;
      var bits = ['上次：' + SPICE_TEXT[state.spice]];
      if (state.vegetarian) bits.push('只吃素');
      if (state.restrictions.length) bits.push(state.restrictions.length + ' 项忌口');
      bits.push(state.count === 'all' ? '全部' : state.count + ' 道');
      if (state.history.length) bits.push('吃过 ' + state.history[0].name);
      resumeText.textContent = bits.join(' · ');
    }

    /* 分类 */
    allBtn.addEventListener('click', selectAll);
    clearBtn.addEventListener('click', clearCategories);
    catNext.addEventListener('click', function () {
      if (state.categories.length) {
        show('spice');
        renderSpice();
      }
    });
    document.getElementById('resumeBtn').addEventListener('click', quickStart);

    /* 辣度与忌口 */
    spiceSeg.addEventListener('click', function (e) {
      var btn = e.target.closest('.spice-card');
      if (btn) selectSpice(btn, false);
    });
    spiceSeg.addEventListener('keydown', function (e) {
      var cur = e.target.closest('.spice-card');
      if (!cur) return;
      var list = Array.prototype.slice.call(spiceSeg.querySelectorAll('.spice-card'));
      var idx = list.indexOf(cur);
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = list[(idx + 1) % list.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = list[(idx - 1 + list.length) % list.length];
      else if (e.key === 'Home') next = list[0];
      else if (e.key === 'End') next = list[list.length - 1];
      if (!next) return;
      e.preventDefault();
      selectSpice(next, true);
    });
    vegBtn.addEventListener('click', function () {
      state.vegetarian = !state.vegetarian;
      tapFeedback();
      save();
      renderSpice();
    });
    spiceNext.addEventListener('click', function () {
      show('count');
      updateCountScreen();
    });
    skipBtn.addEventListener('click', function () {
      state.spice = 'any';
      state.restrictions = [];
      state.vegetarian = false;
      tapFeedback();
      save();
      renderSpice();
      show('count');
      updateCountScreen();
    });

    /* 数量 */
    countRange.addEventListener('input', function () {
      state.count = Number(countRange.value);
      updateCountScreen(true);
    });
    countRange.addEventListener('change', function () {
      tapFeedback();
      save();
    });
    countNum.addEventListener('input', function () {
      var v = Math.round(Number(countNum.value));
      if (!isFinite(v) || v < 1) return;
      state.count = v;
      updateCountScreen(true);
    });
    countNum.addEventListener('change', function () {
      var v = Math.round(Number(countNum.value));
      if (!isFinite(v) || v < 1) v = 4;
      state.count = v;
      tapFeedback();
      save();
      updateCountScreen(true);
    });
    countNum.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); countNum.blur(); }
    });
    quickBox.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-count]');
      if (!btn || btn.disabled) return;
      state.count = btn.dataset.count === 'all' ? 'all' : Number(btn.dataset.count);
      tapFeedback();
      save();
      updateCountScreen();
    });
    countNext.addEventListener('click', proceed);

    /* 转盘 */
    spinBtn.addEventListener('click', startSpin);
    var candToggle = document.getElementById('candToggle');
    var candPanel = document.getElementById('candPanel');
    candToggle.addEventListener('click', function () {
      var open = candToggle.getAttribute('aria-expanded') === 'true';
      candToggle.setAttribute('aria-expanded', open ? 'false' : 'true');
      candPanel.hidden = open;
      if (open) {
        candRenderToken++;
        document.getElementById('candList').innerHTML = '';
      } else {
        renderCandidates();
      }
    });

    /* 结果 */
    document.getElementById('confirmBtn').addEventListener('click', function () {
      confirmDish(state.result);
    });
    document.getElementById('againBtn').addEventListener('click', nextRound);
    document.getElementById('editPrefsBtn').addEventListener('click', editPrefs);
    document.getElementById('wheelEdit').addEventListener('click', editPrefs);

    /* 确认 */
    document.getElementById('restartBtn').addEventListener('click', restart);

    /* 都转完了 */
    document.getElementById('regenBtn').addEventListener('click', regenerate);
    document.getElementById('exEdit').addEventListener('click', editPrefs);
    document.getElementById('exRestart').addEventListener('click', restart);

    /* 只剩一道 */
    document.getElementById('lastConfirm').addEventListener('click', function () {
      confirmDish(state.session && state.session.last ? state.session.last : state.result);
    });
    document.getElementById('lastRegen').addEventListener('click', regenerate);
    document.getElementById('lastEdit').addEventListener('click', editPrefs);

    /* 顶栏 */
    backBtn.addEventListener('click', goBack);
    soundBtn.addEventListener('click', toggleSound);

    /* 键盘 */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (currentScreen === 'wheel' || currentScreen === 'count' || currentScreen === 'spice') {
          e.preventDefault();
          goBack();
        }
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && currentScreen === 'wheel' && !spinning) {
        var tag = (e.target && e.target.tagName) || '';
        if (tag === 'BUTTON' && e.target === spinBtn) return;
        e.preventDefault();
        startSpin();
      }
    });

    /* 首次进入 */
    show('categories');

    if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () {});
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
