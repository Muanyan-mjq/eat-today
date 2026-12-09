/* 吃什么 — 转盘绘制与动画
 * Canvas 实现；几何计算单独暴露为 WheelMath，便于测试。
 * 不知道任何筛选规则，只负责把一组菜画成一圈并转起来。
 */
(function (root) {
  'use strict';

  var TAU = Math.PI * 2;
  var SERIF = '"Cormorant Garamond", "Playfair Display", Georgia, "Times New Roman", "Songti SC", "STSong", "SimSun", serif';
  var ACCENT = '200, 55, 45';

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

  function norm(a) {
    var x = a % TAU;
    return x < 0 ? x + TAU : x;
  }

  /* 指针固定在正上方（-90°），第 i 段占据 [rotation + i*seg, rotation + (i+1)*seg) */
  function pointerIndex(rotation, n) {
    if (!(n > 0)) return -1;
    var seg = TAU / n;
    var local = norm(-Math.PI / 2 - rotation);
    return Math.min(n - 1, Math.floor(local / seg));
  }

  /* 把第 index 段送到指针下方：先定中奖者，再反推需要转到哪里 */
  function targetRotation(rotation, index, n, jitter, turns) {
    var seg = TAU / n;
    var base = -Math.PI / 2 - (index + 0.5) * seg - jitter;
    var delta = norm(base - rotation) + (turns || 0) * TAU;
    return rotation + delta;
  }

  /* 速度曲线：起步加速 → 匀速 → 长尾减速（减速段为 quint），积分后归一化为进度表 */
  function createProfile(steps) {
    var N = steps || 720;
    var v = new Float64Array(N + 1);
    for (var i = 0; i <= N; i++) {
      var u = i / N;
      var s;
      if (u < 0.18) {
        var k = u / 0.18;
        s = k * k * (3 - 2 * k);          /* smoothstep 起步 */
      } else if (u < 0.44) {
        s = 1;
      } else {
        var q = (u - 0.44) / 0.56;
        s = Math.pow(1 - q, 4);           /* 积分后即 quint 减速 */
      }
      v[i] = s;
    }
    var p = new Float64Array(N + 1);
    var acc = 0;
    for (var j = 1; j <= N; j++) {
      acc += ((v[j - 1] + v[j]) / 2) / N;
      p[j] = acc;
    }
    var total = acc || 1;
    for (var m = 0; m <= N; m++) p[m] /= total;
    p[0] = 0;
    p[N] = 1;
    return p;
  }

  function sampleProfile(p, t) {
    var x = clamp(t, 0, 1) * (p.length - 1);
    var i = Math.floor(x);
    if (i >= p.length - 1) return 1;
    var f = x - i;
    return p[i] + (p[i + 1] - p[i]) * f;
  }

  function randomIndex(n) {
    var c = root.crypto;
    if (c && typeof c.getRandomValues === 'function') {
      var max = Math.floor(4294967296 / n) * n;
      var buf = new Uint32Array(1);
      var v;
      do { c.getRandomValues(buf); v = buf[0]; } while (v >= max);
      return v % n;
    }
    return Math.floor(Math.random() * n);
  }

  var WheelMath = {
    TAU: TAU,
    norm: norm,
    pointerIndex: pointerIndex,
    targetRotation: targetRotation,
    createProfile: createProfile,
    sampleProfile: sampleProfile
  };

  function create(canvas, options) {
    if (!canvas) throw new Error('wheel: canvas 不能为空');
    var opts = options || {};
    var ctx = canvas.getContext('2d');
    var profile = createProfile(720);
    var state = {
      dishes: opts.dishes ? opts.dishes.slice() : [],
      rotation: 0,
      spinning: false,
      size: 0,
      dpr: 1,
      R: 120,
      face: null,
      highlight: -1,
      lastIndex: -1,
      flick: 0,
      raf: 0,
      observer: null,
      lastTickAt: 0,
      lastNameAt: 0,
      lastFlickAt: 0
    };

    function isReduced() {
      return typeof opts.reducedMotion === 'function' ? !!opts.reducedMotion() : false;
    }

    function measure() {
      var css = canvas.clientWidth || (canvas.parentNode && canvas.parentNode.clientWidth) || 320;
      css = Math.round(css);
      if (!css) css = 320;
      var dpr = Math.min(root.devicePixelRatio || 1, 2);
      if (css === state.size && dpr === state.dpr) return false;
      state.size = css;
      state.dpr = dpr;
      state.R = css / 2 - 15;
      canvas.width = Math.round(css * dpr);
      canvas.height = Math.round(css * dpr);
      canvas.style.height = css + 'px';
      return true;
    }

    function buildFace() {
      var S = state.size;
      if (!S) return;
      var R = state.R;
      var dpr = state.dpr;
      var faceDpr = Math.min(dpr, 1600 / S);
      var face = document.createElement('canvas');
      face.width = Math.round(S * faceDpr);
      face.height = Math.round(S * faceDpr);
      var f = face.getContext('2d');
      f.setTransform(faceDpr, 0, 0, faceDpr, 0, 0);
      f.translate(S / 2, S / 2);

      var n = state.dishes.length;
      if (!n) { state.face = face; return; }

      var seg = TAU / n;
      var segPx = (TAU * R) / n;
      var dense = n > 100;
      var alternate = !dense || segPx >= 2.6;

      /* 稀疏时不画交替底色，避免大数量下出现摩尔纹。 */
      if (alternate) {
        for (var i = 0; i < n; i++) {
          var a0 = i * seg;
          var a1 = a0 + seg;
          f.beginPath();
          f.moveTo(0, 0);
          f.arc(0, 0, R, a0, a1);
          f.closePath();
          f.fillStyle = i % 2 === 0 ? '#FFFFFF' : '#F6F3ED';
          f.fill();
        }
      } else {
        f.beginPath();
        f.arc(0, 0, R, 0, TAU);
        f.fillStyle = '#FFFFFF';
        f.fill();
      }

      /* 100 段以内保留细分隔线；更密时不再逐段描边。 */
      if (n <= 100) {
        f.strokeStyle = 'rgba(26, 26, 26, 0.38)';
        f.lineWidth = 0.7;
        for (var j = 0; j < n; j++) {
          var a = j * seg;
          f.beginPath();
          f.moveTo(Math.cos(a) * 1, Math.sin(a) * 1);
          f.lineTo(Math.cos(a) * R, Math.sin(a) * R);
          f.stroke();
        }
      }

      /* 外圈双线；密集且没有交替底色时，用至少 4px 间隔的短刻度代替逐段线。 */
      f.strokeStyle = 'rgba(26, 26, 26, 0.5)';
      f.lineWidth = 0.8;
      f.beginPath(); f.arc(0, 0, R, 0, TAU); f.stroke();
      f.strokeStyle = 'rgba(26, 26, 26, 0.18)';
      f.lineWidth = 0.6;
      f.beginPath(); f.arc(0, 0, R - 4.5, 0, TAU); f.stroke();

      if (!dense) {
        f.strokeStyle = 'rgba(26, 26, 26, 0.28)';
        f.lineWidth = 0.5;
        var ticks = 120;
        for (var k = 0; k < ticks; k++) {
          var ta = (k / ticks) * TAU;
          f.beginPath();
          f.moveTo(Math.cos(ta) * (R - 4.2), Math.sin(ta) * (R - 4.2));
          f.lineTo(Math.cos(ta) * (R - 1.2), Math.sin(ta) * (R - 1.2));
          f.stroke();
        }
      }

      if (n <= 40) {
        f.strokeStyle = 'rgba(26, 26, 26, 0.44)';
        f.lineWidth = 0.6;
        for (var b = 0; b < n; b++) {
          var ba = b * seg;
          f.beginPath();
          f.moveTo(Math.cos(ba) * (R - 7), Math.sin(ba) * (R - 7));
          f.lineTo(Math.cos(ba) * (R - 1.2), Math.sin(ba) * (R - 1.2));
          f.stroke();
        }
      } else if (dense && !alternate) {
        f.strokeStyle = 'rgba(26, 26, 26, 0.3)';
        f.lineWidth = 0.5;
        var step = Math.max(1, Math.ceil(4 / segPx));
        for (var t = 0; t < n; t += step) {
          var aa = t * seg;
          f.beginPath();
          f.moveTo(Math.cos(aa) * (R - 5), Math.sin(aa) * (R - 5));
          f.lineTo(Math.cos(aa) * (R - 1.2), Math.sin(aa) * (R - 1.2));
          f.stroke();
        }
      }

      /* 12 段以内写全名；13–30 段写短名；再密就不写字。 */
      if (n <= 30) {
        f.textBaseline = 'middle';
        f.fillStyle = 'rgba(32, 29, 26, 0.9)';
        var rMid = R * 0.63;
        var arcSpace = (TAU * rMid) / n;
        var base = clamp(arcSpace * 0.64, 8.5, n <= 12 ? 19 : 14);
        for (var q = 0; q < n; q++) {
          var dish = state.dishes[q];
          var label = n <= 12 ? dish.name : (dish.shortName || dish.name);
          if (n > 12 && label.length > 4) label = label.slice(0, 4);
          var size = Math.min(base, (R * 0.56) / Math.max(1, label.length) * 1.15);
          size = Math.max(8.5, size);
          f.font = '500 ' + size.toFixed(1) + 'px ' + SERIF;
          var mid = q * seg + seg / 2;
          var flip = Math.cos(mid) < 0;
          f.save();
          f.rotate(mid + (flip ? Math.PI : 0));
          f.textAlign = 'center';
          f.fillText(label, flip ? -rMid : rMid, 0, R * 0.58);
          f.restore();
        }
      }

      state.face = face;
    }

    function paint(glowAlpha) {
      if (!state.size && !measure()) return;
      var S = state.size;
      var dpr = state.dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, S, S);
      if (!state.face) buildFace();
      if (!state.dishes.length) return;

      ctx.save();
      ctx.translate(S / 2, S / 2);
      ctx.rotate(state.rotation);
      ctx.drawImage(state.face, -S / 2, -S / 2, S, S);
      ctx.restore();

      /* 指针下的扇形高亮 */
      var alpha = 0;
      if (state.spinning) alpha = glowAlpha > 0 ? glowAlpha : 0;
      else if (state.highlight >= 0) alpha = 0.16;
      if (alpha > 0) {
        var n = state.dishes.length;
        var seg = TAU / n;
        var mid = (state.highlight + 0.5) * seg;
        ctx.save();
        ctx.translate(S / 2, S / 2);
        ctx.rotate(state.rotation);
        ctx.fillStyle = 'rgba(' + ACCENT + ', ' + alpha.toFixed(3) + ')';
        if (n <= 30) {
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, state.R, state.highlight * seg, state.highlight * seg + seg);
          ctx.closePath();
          ctx.fill();
        } else {
          /* 密集转盘用固定宽度的细楔形，不随扇形变窄而消失。 */
          var half = Math.max(seg * 0.5, 2.4 / state.R);
          var inner = state.R * 0.58;
          ctx.beginPath();
          ctx.arc(0, 0, state.R, mid - half, mid + half);
          ctx.arc(0, 0, inner, mid + half, mid - half, true);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      /* 顶部指针（带轻微回弹） */
      ctx.save();
      ctx.translate(S / 2, S / 2 - state.R);
      ctx.rotate(-state.flick * 0.11);
      ctx.beginPath();
      ctx.moveTo(0, 9);
      ctx.lineTo(-6.5, -11);
      ctx.lineTo(6.5, -11);
      ctx.closePath();
      ctx.fillStyle = 'rgb(' + ACCENT + ')';
      ctx.fill();
      ctx.restore();
    }

    function loop(now) {
      state.raf = 0;
      var info = state.spinInfo;
      if (!info) return;
      var t = clamp((now - info.start) / info.duration, 0, 1);

      var rot = info.from + (info.to - info.from) * sampleProfile(profile, t);
      if (info.windup > 0) {
        rot -= info.windup * Math.sin(Math.PI * Math.min(t / info.windFrac, 1));
      }
      state.rotation = rot;

      var idx = pointerIndex(rot, info.n);
      if (idx !== state.lastIndex) {
        var prev = state.lastIndex;
        state.lastIndex = idx;
        if (t > 0.5) {
          if (now - state.lastFlickAt > 45) {
            state.lastFlickAt = now;
            state.flick = 1;
          }
          if (opts.onTick && idx !== prev) {
            opts.onTick({ index: idx, dish: state.dishes[idx] });
          }
        }
        if (now - state.lastNameAt > 50) {
          state.lastNameAt = now;
          if (opts.onPointer) opts.onPointer({ index: idx, dish: state.dishes[idx] });
        }
      }

      /* 快结束时指针下的扇形淡淡透出颜色 */
      var glow = t > 0.55 ? 0.13 * ((t - 0.55) / 0.45) : 0;
      paint(glow);

      if (t < 1) {
        state.raf = requestAnimationFrame(loop);
        return;
      }

      /* 收尾：精确落在目标角，校验指针下的编号 */
      state.rotation = info.to;
      state.spinning = false;
      state.spinInfo = null;
      state.lastIndex = pointerIndex(info.to, info.n);
      state.highlight = info.index;
      state.flick = 0.8;
      paint();
      var landed = state.lastIndex === info.index;
      if (landed) {
        state.lastIndex = -1;
      } else {
        /* 理论上不会发生；若发生，以实际停下的一段为准并在控制台留下线索 */
        console.warn('wheel: 停位与选中编号不一致', state.lastIndex, info.index);
        state.highlight = state.lastIndex;
        state.lastIndex = -1;
      }
      var dish = state.dishes[state.highlight];
      if (opts.onPointer) opts.onPointer({ index: state.highlight, dish: dish });
      if (opts.onEnd) opts.onEnd({ index: state.highlight, dish: dish });
      info.resolve({ index: state.highlight, dish: dish });
      animateIdle();
    }

    function animateIdle() {
      if (state.raf) return;
      function step() {
        state.raf = 0;
        if (state.spinning) return;
        if (state.flick > 0.015) {
          state.flick *= 0.84;
          paint();
          state.raf = requestAnimationFrame(step);
        } else {
          state.flick = 0;
          paint();
        }
      }
      state.raf = requestAnimationFrame(step);
    }

    function spin() {
      if (state.spinning || !state.dishes.length) return Promise.resolve(null);
      var n = state.dishes.length;
      var index = randomIndex(n);
      var seg = TAU / n;
      var jitter = (Math.random() * 2 - 1) * 0.3 * seg;
      var reduced = isReduced();
      var turns = reduced ? 2 : 4 + Math.floor(Math.random() * 3);
      var from = norm(state.rotation);
      state.rotation = from;
      var to = targetRotation(from, index, n, jitter, turns);
      var duration = reduced ? 1300 : 4400 + Math.random() * 1100;

      state.spinning = true;
      state.highlight = -1;
      state.lastIndex = pointerIndex(from, n);

      return new Promise(function (resolve) {
        state.spinInfo = {
          from: from,
          to: to,
          index: index,
          n: n,
          start: performance.now(),
          duration: duration,
          windup: reduced ? 0 : Math.min(0.06, seg * 0.8),
          windFrac: 0.07,
          resolve: resolve
        };
        if (state.raf) cancelAnimationFrame(state.raf);
        state.raf = requestAnimationFrame(loop);
      });
    }

    function setDishes(list) {
      state.dishes = Array.isArray(list) ? list.slice() : [];
      state.rotation = norm(state.rotation);
      state.highlight = -1;
      state.lastIndex = -1;
      state.spinning = false;
      state.spinInfo = null;
      state.flick = 0;
      state.face = null;
      measure();
      buildFace();
      paint();
    }

    function resize() {
      if (measure()) {
        state.face = null;
        buildFace();
      }
      paint();
    }

    if (typeof ResizeObserver === 'function') {
      state.observer = new ResizeObserver(resize);
      state.observer.observe(canvas);
    } else {
      root.addEventListener('resize', resize);
    }

    measure();
    buildFace();
    paint();

    return {
      spin: spin,
      setDishes: setDishes,
      resize: resize,
      redraw: paint,
      destroy: function () {
        if (state.raf) cancelAnimationFrame(state.raf);
        if (state.observer) state.observer.disconnect();
        else root.removeEventListener('resize', resize);
        state.spinning = false;
        state.spinInfo = null;
      }
    };
  }

  root.Wheel = { create: create, Math: WheelMath };
  root.WheelMath = WheelMath;
})(typeof window !== 'undefined' ? window : globalThis);

