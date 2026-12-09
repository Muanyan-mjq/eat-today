/* 吃什么 — 筛选与抽选逻辑
 * 纯函数，不接触 DOM。可在浏览器或 Node 中直接使用。
 */
(function (root) {
  'use strict';

  var TAGS = ['cilantro', 'scallion', 'garlic', 'peanut', 'seafood', 'beef', 'pork', 'chicken', 'egg', 'offal'];
  var MEAT_TAGS = ['beef', 'pork', 'chicken', 'seafood', 'offal'];
  var CATEGORIES = ['noodles', 'rice', 'rice-noodles', 'dumplings', 'buns', 'fried', 'snacks'];

  /* 选项里的辣度键：none / mild / medium / hot / any
   * 菜里的 spice：0..4，按“不超过所选等级”排除。 */
  var SPICE_LIMIT = { none: 0, mild: 1, medium: 2, hot: 3 };

  var WEIGHT = { common: 3, regional: 1.6, 'less-common': 1 };

  /* 数量只受当前候选池约束，不设固定上限。 */
  var Count = {
    max: function (n) {
      n = Math.floor(Number(n)) || 0;
      return Math.max(4, n);
    },
    value: function (raw, n) {
      if (raw === 'all') return Math.max(0, Math.floor(Number(n)) || 0);
      var k = Math.round(Number(raw));
      return isFinite(k) && k > 0 ? k : 4;
    },
    isOver: function (raw, n) {
      return raw !== 'all' && Count.value(raw, n) > (Math.floor(Number(n)) || 0);
    }
  };

  function categorySet(selected) {
    if (!Array.isArray(selected) || selected.length === 0) return null;
    var set = Object.create(null);
    for (var i = 0; i < selected.length; i++) {
      if (selected[i] === 'all') return null;
      if (CATEGORIES.indexOf(selected[i]) !== -1) set[selected[i]] = true;
    }
    return Object.keys(set).length ? set : null;
  }

  function matchesCategory(dish, set) {
    if (!set) return true;
    return !!set[dish.category];
  }

  function spiceAllowed(dish, spiceKey) {
    if (!spiceKey || spiceKey === 'any') return true;
    var limit = SPICE_LIMIT[spiceKey];
    if (limit === undefined) return true;
    return dish.spice <= limit;
  }

  function violatesRestrictions(dish, restrictions, keyword) {
    var tags = dish.excludeTags || [];
    if (Array.isArray(restrictions)) {
      for (var i = 0; i < restrictions.length; i++) {
        if (tags.indexOf(restrictions[i]) !== -1) return true;
      }
    }
    if (keyword) {
      var k = String(keyword).trim();
      if (k) {
        var ing = dish.ingredients || [];
        for (var j = 0; j < ing.length; j++) {
          if (ing[j].indexOf(k) !== -1) return true;
        }
      }
    }
    return false;
  }

  function filterDishes(dishes, options) {
    var opts = options || {};
    var set = categorySet(opts.categories);
    var restrictions = opts.restrictions || [];
    var keyword = opts.keyword || '';
    var spiceKey = opts.spice || 'any';
    var out = [];
    var seen = Object.create(null);

    for (var i = 0; i < dishes.length; i++) {
      var dish = dishes[i];
      if (!dish || !dish.id || seen[dish.id]) continue;
      if (!matchesCategory(dish, set)) continue;
      if (opts.vegetarian && dish.vegetarian !== true) continue;
      if (violatesRestrictions(dish, restrictions, keyword)) continue;
      if (!spiceAllowed(dish, spiceKey)) continue;
      seen[dish.id] = true;
      out.push(dish);
    }
    return out;
  }

  function randomIndex(n, rng) {
    if (!(n > 0)) return -1;
    if (typeof rng === 'function') {
      var r = Math.min(0.999999999, Math.max(0, rng()));
      return Math.floor(r * n);
    }
    var c = root.crypto;
    if (c && typeof c.getRandomValues === 'function') {
      var max = Math.floor(4294967296 / n) * n;
      var buf = new Uint32Array(1);
      var v;
      do {
        c.getRandomValues(buf);
        v = buf[0];
      } while (v >= max);
      return v % n;
    }
    return Math.floor(Math.random() * n);
  }

  /* Fisher–Yates 加“常见菜权重更高”的无放回加权抽样 */
  function pickPool(eligible, count, rng) {
    var list = Array.isArray(eligible) ? eligible.slice() : [];
    var want = Math.max(0, Math.min(Math.floor(count) || 0, list.length));
    if (want === 0) return [];
    if (typeof rng !== 'function') rng = Math.random;

    var keyed = [];
    for (var i = 0; i < list.length; i++) {
      var w = WEIGHT[list[i].availability] || 1;
      var u = Math.min(0.999999999, Math.max(0.000000001, rng()));
      keyed.push({ dish: list[i], key: -Math.log(u) / w });
    }
    keyed.sort(function (a, b) { return a.key - b.key; });

    var out = [];
    for (var j = 0; j < want; j++) out.push(keyed[j].dish);
    return out;
  }

  function shuffle(list, rng) {
    var a = list.slice();
    if (typeof rng !== 'function') rng = Math.random;
    for (var i = a.length - 1; i > 0; i--) {
      var j = randomIndex(i + 1, rng);
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* 自检：返回 [{name, pass, detail}]，给 tests.html 和 Node 测试用 */
  function selfTest(dishes) {
    var db = Array.isArray(dishes) ? dishes : [];
    var results = [];
    function check(name, fn) {
      try {
        var r = fn();
        if (r === true) results.push({ name: name, pass: true, detail: '' });
        else results.push({ name: name, pass: false, detail: String(r || '断言失败') });
      } catch (e) {
        results.push({ name: name, pass: false, detail: e.message });
      }
    }

    check('数据库包含 280–330 道菜', function () {
      return (db.length >= 280 && db.length <= 330) || '实际 ' + db.length + ' 道';
    });

    check('字段完整且取值合法', function () {
      var ids = Object.create(null);
      for (var i = 0; i < db.length; i++) {
        var d = db[i];
        if (!d.id || ids[d.id]) return 'id 重复或缺失：' + d.id;
        ids[d.id] = true;
        if (!d.name) return '缺少 name：' + d.id;
        if (CATEGORIES.indexOf(d.category) === -1) return '分类非法：' + d.id;
        if (!(d.spice >= 0 && d.spice <= 4)) return '辣度非法：' + d.id;
        if (d.soup !== 'soup' && d.soup !== 'dry') return 'soup 非法：' + d.id;
        if (!Array.isArray(d.price) || d.price.length !== 2) return '价格非法：' + d.id;
        if (!Array.isArray(d.excludeTags)) return 'excludeTags 缺失：' + d.id;
        for (var k = 0; k < d.excludeTags.length; k++) {
          if (TAGS.indexOf(d.excludeTags[k]) === -1) return '未知标签 ' + d.excludeTags[k] + '：' + d.id;
        }
        if (typeof d.vegetarian !== 'boolean') return 'vegetarian 必须是布尔值：' + d.id;
        if (d.price[0] < 0 || d.price[1] < d.price[0]) return '价格区间非法：' + d.id;
        if (!d.shortName) return '缺少 shortName：' + d.id;
      }
      return true;
    });

    check('每个分类都有菜', function () {
      for (var i = 0; i < CATEGORIES.length; i++) {
        var pool = filterDishes(db, { categories: [CATEGORIES[i]] });
        if (!pool.length) return '分类为空：' + CATEGORIES[i];
      }
      return true;
    });

    check('分类筛选只返回所选分类', function () {
      var pool = filterDishes(db, { categories: ['noodles', 'snacks'] });
      for (var i = 0; i < pool.length; i++) {
        if (pool[i].category !== 'noodles' && pool[i].category !== 'snacks') return '串类：' + pool[i].id;
      }
      return pool.length > 0 || '结果为空';
    });

    check('单项限制从不被违反', function () {
      for (var t = 0; t < TAGS.length; t++) {
        var pool = filterDishes(db, { restrictions: [TAGS[t]] });
        for (var i = 0; i < pool.length; i++) {
          if (pool[i].excludeTags.indexOf(TAGS[t]) !== -1) return TAGS[t] + ' 漏出：' + pool[i].id;
        }
      }
      return true;
    });

    check('全部限制同时生效时也无漏出', function () {
      var pool = filterDishes(db, { restrictions: TAGS.slice() });
      for (var i = 0; i < pool.length; i++) {
        for (var t = 0; t < TAGS.length; t++) {
          if (pool[i].excludeTags.indexOf(TAGS[t]) !== -1) return '漏出：' + pool[i].id;
        }
      }
      return true;
    });

    check('素食标记与肉类标签一致', function () {
      for (var i = 0; i < db.length; i++) {
        if (!db[i].vegetarian) continue;
        for (var m = 0; m < MEAT_TAGS.length; m++) {
          if (db[i].excludeTags.indexOf(MEAT_TAGS[m]) !== -1) {
            return '标了素却含 ' + MEAT_TAGS[m] + '：' + db[i].id;
          }
        }
      }
      return true;
    });

    check('只吃素时不会漏出肉、禽、海鲜或内脏', function () {
      var pool = filterDishes(db, { vegetarian: true });
      if (pool.length < 40) return '素菜只有 ' + pool.length + ' 道';
      for (var i = 0; i < pool.length; i++) {
        var d = pool[i];
        if (d.vegetarian !== true) return '非素菜漏出：' + d.id;
        for (var m = 0; m < MEAT_TAGS.length; m++) {
          if (d.excludeTags.indexOf(MEAT_TAGS[m]) !== -1) return MEAT_TAGS[m] + ' 漏出：' + d.id;
        }
      }
      return true;
    });

    check('不要鸡肉时不会漏出鸡肉', function () {
      var pool = filterDishes(db, { restrictions: ['chicken'] });
      if (!pool.length) return '排除鸡肉后没有菜';
      for (var i = 0; i < pool.length; i++) {
        if (pool[i].excludeTags.indexOf('chicken') !== -1) return '鸡肉漏出：' + pool[i].id;
      }
      return true;
    });

    check('只吃素可以和其他忌口、辣度、分类叠加', function () {
      var pool = filterDishes(db, {
        vegetarian: true,
        categories: ['rice', 'noodles', 'rice-noodles'],
        spice: 'mild',
        restrictions: ['pork', 'egg', 'seafood']
      });
      if (!pool.length) return '组合后没有菜';
      for (var i = 0; i < pool.length; i++) {
        var d = pool[i];
        if (d.vegetarian !== true) return '非素菜漏出：' + d.id;
        if (d.spice > 1) return '辣度漏出：' + d.id;
        if (['rice', 'noodles', 'rice-noodles'].indexOf(d.category) === -1) return '分类漏出：' + d.id;
        if (d.excludeTags.indexOf('pork') !== -1 || d.excludeTags.indexOf('egg') !== -1 || d.excludeTags.indexOf('seafood') !== -1) return '忌口漏出：' + d.id;
      }
      return true;
    });

    check('素食模式下肉类忌口是冗余的，不改变候选池', function () {
      var base = filterDishes(db, { vegetarian: true, restrictions: ['pork', 'egg'] });
      var withMeat = filterDishes(db, { vegetarian: true, restrictions: ['pork', 'egg', 'seafood', 'beef', 'pork', 'chicken', 'offal'] });
      if (base.length !== withMeat.length) return '数量不同：' + base.length + ' / ' + withMeat.length;
      for (var i = 0; i < base.length; i++) {
        if (base[i].id !== withMeat[i].id) return '顺序或内容不同：' + base[i].id + ' / ' + withMeat[i].id;
        if (base[i].excludeTags.indexOf('seafood') !== -1 || base[i].excludeTags.indexOf('chicken') !== -1) return '肉禽海鲜漏出：' + base[i].id;
      }
      return true;
    });


    check('辣度规则正确', function () {
      var limits = { none: 0, mild: 1, medium: 2, hot: 3 };
      var keys = Object.keys(limits);
      for (var k = 0; k < keys.length; k++) {
        var pool = filterDishes(db, { spice: keys[k] });
        for (var i = 0; i < pool.length; i++) {
          if (pool[i].spice > limits[keys[k]]) return keys[k] + ' 超辣：' + pool[i].id;
        }
      }
      var all = filterDishes(db, { spice: 'any' });
      return all.length === db.length || '随意模式过滤了内容';
    });

    check('结果无重复 id', function () {
      var doubled = db.concat(db);
      var pool = filterDishes(doubled, {});
      var seen = Object.create(null);
      for (var i = 0; i < pool.length; i++) {
        if (seen[pool[i].id]) return '重复：' + pool[i].id;
        seen[pool[i].id] = true;
      }
      return true;
    });

    check('组合条件同时生效', function () {
      var pool = filterDishes(db, {
        categories: ['rice', 'rice-noodles'],
        spice: 'mild',
        restrictions: ['pork', 'egg', 'seafood']
      });
      for (var i = 0; i < pool.length; i++) {
        var d = pool[i];
        if (d.category !== 'rice' && d.category !== 'rice-noodles') return '分类漏出：' + d.id;
        if (d.spice > 1) return '辣度漏出：' + d.id;
        if (d.excludeTags.indexOf('pork') !== -1 || d.excludeTags.indexOf('egg') !== -1 || d.excludeTags.indexOf('seafood') !== -1) return '限制漏出：' + d.id;
      }
      return true;
    });

    check('抽选数量不会超过候选池', function () {
      var pool = filterDishes(db, { categories: ['dumplings'], spice: 'none' });
      var want = pool.length + 50;
      var picked = pickPool(pool, want, Math.random);
      return picked.length === pool.length || '实际 ' + picked.length + ' / 池 ' + pool.length;
    });

    check('数量上限跟随候选池，不写死 100', function () {
      if (Count.max(303) !== 303) return '303 道时上限为 ' + Count.max(303);
      if (Count.max(3) !== 4) return '少于 4 道时上限不是 4';
      return true;
    });

    check('“全部”等于当前候选数', function () {
      return Count.value('all', 303) === 303 || '全部解析为 ' + Count.value('all', 303);
    });

    check('超过候选池的数量不被静默截断', function () {
      if (Count.value(500, 303) !== 500) return '500 被改成了 ' + Count.value(500, 303);
      return Count.isOver(500, 303) === true || '没有识别为超出候选池';
    });

    check('300 道合成池：筛选与抽选都不重复、不越界', function () {
      var big = [];
      for (var g = 0; g < 300; g++) {
        var base = db[g % db.length];
        var copy = {};
        for (var key in base) copy[key] = base[key];
        copy.id = 'gen-' + g;
        copy.name = base.name + '·' + g;
        copy.excludeTags = base.excludeTags.slice();
        if (g % 3 === 0 && copy.excludeTags.indexOf('pork') === -1) copy.excludeTags.push('pork');
        big.push(copy);
      }
      var pool = filterDishes(big, { restrictions: ['pork'], spice: 'medium' });
      var picked = pickPool(pool, 300, Math.random);
      var seen = Object.create(null);
      for (var i = 0; i < picked.length; i++) {
        if (seen[picked[i].id]) return '重复：' + picked[i].id;
        seen[picked[i].id] = true;
        if (picked[i].excludeTags.indexOf('pork') !== -1) return '忌口漏出：' + picked[i].id;
        if (picked[i].spice > 2) return '辣度漏出：' + picked[i].id;
      }
      return picked.length === pool.length || '没有取满：' + picked.length + ' / ' + pool.length;
    });

    check('抽选结果无重复，且全部来自候选池', function () {
      var pool = filterDishes(db, { categories: ['rice'] });
      var picked = pickPool(pool, 12, Math.random);
      var ids = Object.create(null);
      var poolIds = Object.create(null);
      for (var i = 0; i < pool.length; i++) poolIds[pool[i].id] = true;
      for (var j = 0; j < picked.length; j++) {
        if (ids[picked[j].id]) return '重复：' + picked[j].id;
        if (!poolIds[picked[j].id]) return '不在池中：' + picked[j].id;
        ids[picked[j].id] = true;
      }
      return true;
    });

    check('空池与极小的池都能安全处理', function () {
      var empty = filterDishes([], { vegetarian: true, restrictions: ['pork'] });
      if (empty.length !== 0) return '空输入仍给出结果';
      if (pickPool(empty, 8, Math.random).length !== 0) return '空池仍给出结果';
      var one = [db[0]];
      return pickPool(one, 8, Math.random).length === 1 || '单道池数量不对';
    });

    check('自定义关键词按食材排除', function () {
      var pool = filterDishes(db, { keyword: '猪肉' });
      for (var i = 0; i < pool.length; i++) {
        for (var j = 0; j < pool[i].ingredients.length; j++) {
          if (pool[i].ingredients[j].indexOf('猪肉') !== -1) return '关键词漏出：' + pool[i].id;
        }
      }
      return pool.length < db.length || '关键词没有排除任何菜';
    });

    check('weightedPick 不修改原数组', function () {
      var pool = filterDishes(db, {});
      var before = pool.map(function (d) { return d.id; }).join(',');
      pickPool(pool, 20, Math.random);
      return pool.map(function (d) { return d.id; }).join(',') === before || '候选池被改写';
    });

    return results;
  }

  var api = {
    TAGS: TAGS,
    MEAT_TAGS: MEAT_TAGS,
    CATEGORIES: CATEGORIES,
    SPICE_LIMIT: SPICE_LIMIT,
    Count: Count,
    filterDishes: filterDishes,
    pickPool: pickPool,
    shuffle: shuffle,
    randomIndex: randomIndex,
    spiceAllowed: spiceAllowed,
    violatesRestrictions: violatesRestrictions,
    selfTest: selfTest
  };

  root.Filter = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
