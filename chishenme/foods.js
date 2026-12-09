/* 吃什么 — 湖南日常饮食数据库
 * 纯数据，不含任何逻辑。
 * category 取值：noodles | rice | rice-noodles | dumplings | buns | fried | snacks
 * spice：0 不辣 / 1 微辣 / 2 中辣 / 3 重辣 / 4 很辣
 * excludeTags 仅使用：cilantro, scallion, garlic, peanut, seafood, beef, pork, chicken, egg, offal
 * vegetarian：不含肉、禽、海鲜、内脏（蛋奶可以）为 true；拿不准时标 false
 */
(function (root) {
  'use strict';

  var FOODS = [
    /* ── 面食 ───────────────────────────────────────────── */
    {
      id: 'noodle-001', name: '肉丝面', category: 'noodles',
      description: '碱面配骨汤，一勺现炒肉丝，长沙街边最常见的一碗。',
      ingredients: ['碱面', '猪骨汤', '猪肉丝', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [8, 14], availability: 'common', shortName: '肉丝面'
    },
    {
      id: 'noodle-002', name: '牛肉面', category: 'noodles',
      description: '牛肉炖得软烂，汤头带一点辣，面要略硬。',
      ingredients: ['碱面', '牛肉', '牛骨汤', '葱花', '辣椒'],
      excludeTags: ['beef', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [12, 18], availability: 'common', shortName: '牛肉面'
    },
    {
      id: 'noodle-003', name: '酸辣面', category: 'noodles',
      description: '醋和辣椒油打底，酸得开胃，辣得直接。',
      ingredients: ['碱面', '辣椒油', '醋', '葱花', '蒜水'],
      excludeTags: ['scallion', 'garlic'],
      vegetarian: true,
      spice: 3, soup: 'soup', price: [8, 12], availability: 'common', shortName: '酸辣面'
    },
    {
      id: 'noodle-004', name: '番茄鸡蛋面', category: 'noodles',
      description: '番茄炒出沙，鸡蛋煎得厚，汤是甜的。',
      ingredients: ['碱面', '番茄', '鸡蛋', '葱花'],
      excludeTags: ['egg', 'scallion'],
      vegetarian: true,
      spice: 0, soup: 'soup', price: [9, 14], availability: 'common', shortName: '番茄蛋面'
    },
    {
      id: 'noodle-005', name: '葱油拌面', category: 'noodles',
      description: '葱段熬到焦香，酱油一拌，没有汤。',
      ingredients: ['碱面', '葱油', '酱油', '葱花'],
      excludeTags: ['scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [8, 12], availability: 'common', shortName: '葱油拌面'
    },
    {
      id: 'noodle-006', name: '炸酱面', category: 'noodles',
      description: '肉末黄豆酱炒得咸香，配一撮黄瓜丝。',
      ingredients: ['碱面', '猪肉末', '黄豆酱', '黄瓜丝', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [10, 15], availability: 'common', shortName: '炸酱面'
    },
    {
      id: 'noodle-007', name: '猪脚面', category: 'noodles',
      description: '猪脚卤到脱骨，汤面上一层薄油。',
      ingredients: ['碱面', '猪脚', '猪骨汤', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [15, 22], availability: 'common', shortName: '猪脚面'
    },
    {
      id: 'noodle-008', name: '肥肠面', category: 'noodles',
      description: '肥肠洗得干净，用辣椒和蒜爆过，气味很足。',
      ingredients: ['碱面', '肥肠', '辣椒', '葱花', '蒜'],
      excludeTags: ['pork', 'offal', 'scallion', 'garlic'],
      vegetarian: false,
      spice: 3, soup: 'soup', price: [14, 20], availability: 'common', shortName: '肥肠面'
    },
    {
      id: 'noodle-009', name: '酸豆角肉末面', category: 'noodles',
      description: '酸豆角切得碎，肉末炒香，汤里带一点酸。',
      ingredients: ['碱面', '酸豆角', '猪肉末', '辣椒', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [9, 14], availability: 'common', shortName: '酸豆角面'
    },
    {
      id: 'noodle-010', name: '排骨面', category: 'noodles',
      description: '小排先炸后焖，汤不算辣，啃骨头费时间。',
      ingredients: ['碱面', '排骨', '猪骨汤', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [12, 18], availability: 'common', shortName: '排骨面'
    },
    {
      id: 'noodle-011', name: '三鲜面', category: 'noodles',
      description: '肉片、猪肝、木耳、蛋皮，一碗里什么都有。',
      ingredients: ['碱面', '猪骨汤', '猪肉片', '猪肝', '木耳', '蛋皮', '葱花'],
      excludeTags: ['pork', 'offal', 'egg', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [10, 16], availability: 'common', shortName: '三鲜面'
    },
    {
      id: 'noodle-012', name: '麻辣牛肉面', category: 'noodles',
      description: '红油厚厚一层，花椒麻在舌根，牛肉切得薄。',
      ingredients: ['碱面', '牛肉', '辣椒油', '花椒', '葱花', '蒜'],
      excludeTags: ['beef', 'scallion', 'garlic'],
      vegetarian: false,
      spice: 4, soup: 'soup', price: [13, 20], availability: 'common', shortName: '麻辣牛肉'
    },
    {
      id: 'noodle-013', name: '腰花面', category: 'noodles',
      description: '腰花现炒，火候要嫩，汤里有姜味。',
      ingredients: ['碱面', '猪腰', '辣椒', '葱花', '姜'],
      excludeTags: ['pork', 'offal', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [14, 20], availability: 'less-common', shortName: '腰花面'
    },
    {
      id: 'noodle-014', name: '鳝鱼面', category: 'noodles',
      description: '鳝鱼丝带紫苏，汤色偏深，夏天吃得多。',
      ingredients: ['碱面', '鳝鱼', '辣椒', '紫苏', '姜'],
      excludeTags: ['seafood'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [18, 26], availability: 'regional', shortName: '鳝鱼面'
    },
    {
      id: 'noodle-015', name: '辣椒炒肉拌面', category: 'noodles',
      description: '小炒肉连汁一起拌进面里，辣得扎实。',
      ingredients: ['碱面', '辣椒炒肉', '葱花', '蒜'],
      excludeTags: ['pork', 'scallion', 'garlic'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [12, 18], availability: 'common', shortName: '炒肉拌面'
    },
    {
      id: 'noodle-016', name: '鸡蛋面', category: 'noodles',
      description: '煎蛋卧在清汤面上，配几根青菜。',
      ingredients: ['碱面', '鸡蛋', '青菜', '葱花', '清汤'],
      excludeTags: ['egg', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'soup', price: [7, 11], availability: 'common', shortName: '鸡蛋面'
    },
    {
      id: 'noodle-017', name: '清汤面', category: 'noodles',
      description: '只有汤、面和葱花，胃不舒服时的选择。',
      ingredients: ['碱面', '清汤', '青菜', '葱花'],
      excludeTags: ['scallion'],
      vegetarian: false,
      spice: 0, soup: 'soup', price: [6, 9], availability: 'common', shortName: '清汤面'
    },
    {
      id: 'noodle-018', name: '凉面', category: 'noodles',
      description: '面过凉水，拌黄瓜丝、花生碎和蒜水。',
      ingredients: ['碱面', '黄瓜丝', '花生碎', '蒜水', '辣椒油'],
      excludeTags: ['peanut', 'garlic'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [7, 11], availability: 'common', shortName: '凉面'
    },
    {
      id: 'noodle-019', name: '腊肉面', category: 'noodles',
      description: '腊肉切薄片，肥的部分透明，汤里有烟熏味。',
      ingredients: ['碱面', '腊肉', '辣椒', '葱花', '蒜'],
      excludeTags: ['pork', 'scallion', 'garlic'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [13, 19], availability: 'common', shortName: '腊肉面'
    },
    {
      id: 'noodle-020', name: '肉酱拌面', category: 'noodles',
      description: '肉酱给得足，拌开以后每根面都发亮。',
      ingredients: ['碱面', '猪肉酱', '葱花', '辣椒'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [9, 14], availability: 'common', shortName: '肉酱面'
    },
    {
      id: 'noodle-021', name: '小炒黄牛肉面', category: 'noodles',
      description: '黄牛肉切小片，小米椒和香菜一起下锅。',
      ingredients: ['碱面', '黄牛肉', '小米椒', '香菜', '蒜'],
      excludeTags: ['beef', 'cilantro', 'garlic'],
      vegetarian: false,
      spice: 4, soup: 'dry', price: [18, 26], availability: 'less-common', shortName: '黄牛肉面'
    },
    {
      id: 'noodle-022', name: '番茄牛腩面', category: 'noodles',
      description: '牛腩炖到软，番茄汤浓，适合不想吃辣的时候。',
      ingredients: ['碱面', '牛腩', '番茄', '葱花'],
      excludeTags: ['beef', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [15, 22], availability: 'less-common', shortName: '牛腩面'
    },

    {
      id: 'noodle-023', name: '青菜面', category: 'noodles',
      description: '素汤打底，青菜和几片香菇，清清爽爽一碗。',
      ingredients: ['碱面', '青菜', '香菇', '素汤', '葱花'],
      excludeTags: ['scallion'],
      vegetarian: true,
      spice: 0, soup: 'soup', price: [7, 11], availability: 'common', shortName: '青菜面'
    },
    {
      id: 'noodle-024', name: '香菇面', category: 'noodles',
      description: '香菇片煸出香味，素汤煮面，汤色清亮。',
      ingredients: ['碱面', '香菇', '青菜', '素汤', '葱花'],
      excludeTags: ['scallion'],
      vegetarian: true,
      spice: 0, soup: 'soup', price: [8, 12], availability: 'common', shortName: '香菇面'
    },
    {
      id: 'noodle-025', name: '麻酱拌面', category: 'noodles',
      description: '芝麻酱调得稠，拌开以后每根面都挂酱。',
      ingredients: ['碱面', '芝麻酱', '黄瓜丝', '蒜水'],
      excludeTags: ['garlic'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [8, 12], availability: 'common', shortName: '麻酱面'
    },
    {
      id: 'noodle-026', name: '番茄素面', category: 'noodles',
      description: '番茄和香菇一起煮，不放蛋，汤是酸甜的。',
      ingredients: ['碱面', '番茄', '香菇', '青菜', '素汤'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'soup', price: [8, 12], availability: 'common', shortName: '番茄素面'
    },
    {
      id: 'noodle-027', name: '菌菇面', category: 'noodles',
      description: '平菇、香菇和青菜，素汤煮出来有菌子的鲜。',
      ingredients: ['碱面', '平菇', '香菇', '青菜', '素汤'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'soup', price: [9, 14], availability: 'common', shortName: '菌菇面'
    },
    {
      id: 'noodle-028', name: '鸡汤面', category: 'noodles',
      description: '清鸡汤下面，鸡肉丝铺在上面，不辣。',
      ingredients: ['碱面', '鸡汤', '鸡肉丝', '葱花'],
      excludeTags: ['chicken', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'soup', price: [12, 18], availability: 'common', shortName: '鸡汤面'
    },
    {
      id: 'noodle-029', name: '鸡丝面', category: 'noodles',
      description: '鸡丝撕得细，汤里放姜，冬天吃着暖。',
      ingredients: ['碱面', '鸡丝', '鸡汤', '葱花', '姜'],
      excludeTags: ['chicken', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [11, 16], availability: 'common', shortName: '鸡丝面'
    },
    {
      id: 'noodle-030', name: '虾仁面', category: 'noodles',
      description: '几只虾仁卧在清汤面上，鲜味都进了汤里。',
      ingredients: ['碱面', '虾仁', '青菜', '清汤', '葱花'],
      excludeTags: ['seafood', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [18, 28], availability: 'less-common', shortName: '虾仁面'
    },

    /* ── 米饭 ───────────────────────────────────────────── */
    {
      id: 'rice-001', name: '农家小炒肉盖饭', category: 'rice',
      description: '螺丝椒配五花肉，油汁拌饭，湖南人的日常。',
      ingredients: ['米饭', '辣椒', '五花肉', '大蒜'],
      excludeTags: ['pork', 'garlic'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [15, 22], availability: 'common', shortName: '小炒肉饭'
    },
    {
      id: 'rice-002', name: '黄焖鸡米饭', category: 'rice',
      description: '鸡腿肉焖得入味，汤汁泡饭，砂锅端上来。',
      ingredients: ['米饭', '鸡腿肉', '青椒', '香菇', '姜蒜'],
      excludeTags: ['garlic', 'chicken'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [16, 22], availability: 'common', shortName: '黄焖鸡'
    },
    {
      id: 'rice-003', name: '卤肉饭', category: 'rice',
      description: '卤肉切丁浇在饭上，配半个卤蛋和青菜。',
      ingredients: ['米饭', '卤五花肉', '卤蛋', '青菜'],
      excludeTags: ['pork', 'egg'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [14, 20], availability: 'common', shortName: '卤肉饭'
    },
    {
      id: 'rice-004', name: '豆豉蒸排骨饭', category: 'rice',
      description: '排骨和豆豉一起蒸，盘底的汁最下饭。',
      ingredients: ['米饭', '排骨', '豆豉', '辣椒'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [16, 22], availability: 'common', shortName: '蒸排骨'
    },
    {
      id: 'rice-005', name: '干豆角蒸腊肉饭', category: 'rice',
      description: '腊肉铺在干豆角上蒸，咸香都渗进饭里。',
      ingredients: ['米饭', '腊肉', '干豆角', '辣椒'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [16, 23], availability: 'common', shortName: '蒸腊肉'
    },
    {
      id: 'rice-006', name: '蒸蛋拌饭', category: 'rice',
      description: '一碗嫩蒸蛋浇上酱油，拌进热饭里。',
      ingredients: ['米饭', '鸡蛋羹', '酱油', '葱花'],
      excludeTags: ['egg', 'scallion'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [8, 12], availability: 'common', shortName: '蒸蛋饭'
    },
    {
      id: 'rice-007', name: '梅菜扣肉饭', category: 'rice',
      description: '五花肉蒸到入口即化，梅干菜吸饱了油。',
      ingredients: ['米饭', '五花肉', '梅干菜'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [15, 22], availability: 'common', shortName: '扣肉饭'
    },
    {
      id: 'rice-008', name: '红烧肉饭', category: 'rice',
      description: '带皮五花肉烧得亮，配一份青菜解腻。',
      ingredients: ['米饭', '红烧五花肉', '青菜'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [16, 23], availability: 'common', shortName: '红烧肉饭'
    },
    {
      id: 'rice-009', name: '啤酒鸭饭', category: 'rice',
      description: '鸭肉用啤酒焖，辣味不重，汤汁浓。',
      ingredients: ['米饭', '鸭肉', '青椒', '姜'],
      excludeTags: [],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [18, 26], availability: 'less-common', shortName: '啤酒鸭'
    },
    {
      id: 'rice-010', name: '永州血鸭饭', category: 'rice',
      description: '鸭血裹住鸭肉，颜色深，辣得直接，永州做法。',
      ingredients: ['米饭', '鸭血', '鸭肉', '辣椒', '姜'],
      excludeTags: ['offal'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [18, 26], availability: 'regional', shortName: '血鸭饭'
    },
    {
      id: 'rice-011', name: '香干回锅肉饭', category: 'rice',
      description: '香干和五花肉一起回锅，蒜苗提味。',
      ingredients: ['米饭', '香干', '五花肉', '蒜苗', '辣椒'],
      excludeTags: ['pork', 'garlic'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [14, 20], availability: 'common', shortName: '回锅肉饭'
    },
    {
      id: 'rice-012', name: '鱼香肉丝饭', category: 'rice',
      description: '酸甜带辣，木耳和胡萝卜丝切得细。',
      ingredients: ['米饭', '猪肉丝', '木耳', '胡萝卜', '泡椒'],
      excludeTags: ['pork', 'garlic'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [14, 19], availability: 'common', shortName: '鱼香肉丝'
    },
    {
      id: 'rice-013', name: '宫保鸡丁饭', category: 'rice',
      description: '鸡丁和花生米，干辣椒炒香，微甜。',
      ingredients: ['米饭', '鸡丁', '花生米', '干辣椒'],
      excludeTags: ['peanut', 'garlic', 'chicken'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [14, 20], availability: 'common', shortName: '宫保鸡丁'
    },
    {
      id: 'rice-014', name: '土豆烧牛肉饭', category: 'rice',
      description: '土豆烧到边缘化开，牛肉块炖得软。',
      ingredients: ['米饭', '牛肉', '土豆', '辣椒'],
      excludeTags: ['beef'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [16, 23], availability: 'common', shortName: '土豆牛肉'
    },
    {
      id: 'rice-015', name: '青椒肉丝饭', category: 'rice',
      description: '家常做法，青椒脆，肉丝嫩，汁不多。',
      ingredients: ['米饭', '青椒', '猪肉丝'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [12, 18], availability: 'common', shortName: '青椒肉丝'
    },
    {
      id: 'rice-016', name: '番茄炒蛋饭', category: 'rice',
      description: '番茄汁水多，拌饭正好，不辣。',
      ingredients: ['米饭', '番茄', '鸡蛋', '葱'],
      excludeTags: ['egg', 'scallion'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [10, 15], availability: 'common', shortName: '番茄炒蛋'
    },
    {
      id: 'rice-017', name: '酸豆角肉末饭', category: 'rice',
      description: '酸豆角炒肉末，酸辣下饭，几口就吃完。',
      ingredients: ['米饭', '酸豆角', '猪肉末', '辣椒'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [11, 16], availability: 'common', shortName: '酸豆角饭'
    },
    {
      id: 'rice-018', name: '腊味合蒸饭', category: 'rice',
      description: '腊肉、腊肠、腊鱼一起蒸，咸香很重。',
      ingredients: ['米饭', '腊肉', '腊肠', '腊鱼'],
      excludeTags: ['pork', 'seafood'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [18, 26], availability: 'regional', shortName: '腊味合蒸'
    },
    {
      id: 'rice-019', name: '粉蒸肉饭', category: 'rice',
      description: '五花肉裹米粉蒸透，底下垫着红薯。',
      ingredients: ['米饭', '五花肉', '米粉', '辣椒'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [15, 21], availability: 'common', shortName: '粉蒸肉饭'
    },
    {
      id: 'rice-020', name: '农家一碗香', category: 'rice',
      description: '五花肉、鸡蛋、青椒炒成一碗，名字就很实在。',
      ingredients: ['米饭', '五花肉', '鸡蛋', '青椒', '豆豉'],
      excludeTags: ['pork', 'egg'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [14, 20], availability: 'common', shortName: '一碗香'
    },
    {
      id: 'rice-021', name: '卜豆角炒肉饭', category: 'rice',
      description: '卜豆角脆生生的，肉末炒得干香。',
      ingredients: ['米饭', '卜豆角', '猪肉末', '辣椒'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [12, 17], availability: 'common', shortName: '卜豆角饭'
    },
    {
      id: 'rice-022', name: '辣椒炒鸡饭', category: 'rice',
      description: '鸡肉切小块和螺丝椒同炒，辣味压得住饭。',
      ingredients: ['米饭', '鸡肉', '螺丝椒', '蒜'],
      excludeTags: ['garlic', 'chicken'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [14, 20], availability: 'common', shortName: '辣炒鸡饭'
    },
    {
      id: 'rice-023', name: '手撕包菜饭', category: 'rice',
      description: '包菜用手撕，配几片五花肉和干辣椒。',
      ingredients: ['米饭', '包菜', '五花肉片', '干辣椒', '蒜'],
      excludeTags: ['pork', 'garlic'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [10, 15], availability: 'common', shortName: '手撕包菜'
    },
    {
      id: 'rice-024', name: '小炒黄牛肉盖饭', category: 'rice',
      description: '黄牛肉大火快炒，小米椒和香菜一起入口。',
      ingredients: ['米饭', '黄牛肉', '小米椒', '香菜', '蒜'],
      excludeTags: ['beef', 'cilantro', 'garlic'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [18, 26], availability: 'common', shortName: '黄牛肉饭'
    },
    {
      id: 'rice-025', name: '酸辣鸡杂饭', category: 'rice',
      description: '鸡杂切得小，酸辣椒炒，口感脆。',
      ingredients: ['米饭', '鸡杂', '酸辣椒', '蒜'],
      excludeTags: ['offal', 'garlic', 'chicken'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [14, 20], availability: 'less-common', shortName: '鸡杂饭'
    },
    {
      id: 'rice-026', name: '青椒炒蛋饭', category: 'rice',
      description: '青椒和鸡蛋炒得蓬松，简单的一顿。',
      ingredients: ['米饭', '青椒', '鸡蛋'],
      excludeTags: ['egg'],
      vegetarian: true,
      spice: 1, soup: 'dry', price: [10, 15], availability: 'common', shortName: '青椒炒蛋'
    },

    {
      id: 'rice-027', name: '虎皮青椒盖饭', category: 'rice',
      description: '青椒煎到起皮，蒜和酱油一烧，最下饭的素菜。',
      ingredients: ['米饭', '青椒', '蒜', '酱油', '醋'],
      excludeTags: ['garlic'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [10, 15], availability: 'common', shortName: '虎皮青椒'
    },
    {
      id: 'rice-028', name: '土豆丝盖饭', category: 'rice',
      description: '土豆丝切得细，醋溜过，脆生生的。',
      ingredients: ['米饭', '土豆丝', '青椒', '干辣椒', '醋'],
      excludeTags: [],
      vegetarian: true,
      spice: 1, soup: 'dry', price: [9, 14], availability: 'common', shortName: '土豆丝饭'
    },
    {
      id: 'rice-029', name: '剁椒蒸豆腐饭', category: 'rice',
      description: '豆腐铺剁椒上锅蒸，汁水拌饭很够味。',
      ingredients: ['米饭', '豆腐', '剁椒', '葱花', '蒜'],
      excludeTags: ['garlic', 'scallion'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [9, 14], availability: 'common', shortName: '蒸豆腐'
    },
    {
      id: 'rice-030', name: '蒸茄子饭', category: 'rice',
      description: '茄子蒸软，浇上剁椒和蒜，油不多。',
      ingredients: ['米饭', '茄子', '剁椒', '蒜', '葱花'],
      excludeTags: ['garlic', 'scallion'],
      vegetarian: true,
      spice: 1, soup: 'dry', price: [9, 14], availability: 'common', shortName: '蒸茄子'
    },
    {
      id: 'rice-031', name: '蒸南瓜饭', category: 'rice',
      description: '南瓜蒸到粉糯，自带甜味，配白饭刚好。',
      ingredients: ['米饭', '南瓜'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [7, 11], availability: 'common', shortName: '蒸南瓜'
    },
    {
      id: 'rice-032', name: '蒜蓉青菜饭', category: 'rice',
      description: '青菜大火快炒，蒜蓉多一点，清爽的一顿。',
      ingredients: ['米饭', '青菜', '蒜', '油'],
      excludeTags: ['garlic'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [8, 12], availability: 'common', shortName: '蒜蓉青菜'
    },
    {
      id: 'rice-033', name: '豆角茄子饭', category: 'rice',
      description: '豆角和茄子一起烧，软烂入味，家常做法。',
      ingredients: ['米饭', '豆角', '茄子', '辣椒', '蒜'],
      excludeTags: ['garlic'],
      vegetarian: true,
      spice: 1, soup: 'dry', price: [10, 15], availability: 'common', shortName: '豆角茄子'
    },
    {
      id: 'rice-034', name: '香干青椒饭', category: 'rice',
      description: '香干切片和青椒同炒，豆香和辣味都实在。',
      ingredients: ['米饭', '香干', '青椒', '蒜'],
      excludeTags: ['garlic'],
      vegetarian: true,
      spice: 1, soup: 'dry', price: [10, 15], availability: 'common', shortName: '香干青椒'
    },
    {
      id: 'rice-035', name: '鸡丝粥', category: 'rice',
      description: '白粥熬到开花，鸡丝和姜丝最后放，清淡。',
      ingredients: ['大米', '鸡丝', '鸡汤', '姜', '葱花'],
      excludeTags: ['chicken', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'soup', price: [8, 13], availability: 'common', shortName: '鸡丝粥'
    },
    {
      id: 'rice-036', name: '鸡汤泡饭', category: 'rice',
      description: '热鸡汤浇进饭里，鸡肉丝和青菜浮在上面。',
      ingredients: ['米饭', '鸡汤', '鸡肉丝', '青菜', '葱花'],
      excludeTags: ['chicken', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'soup', price: [10, 16], availability: 'common', shortName: '鸡汤泡饭'
    },
    {
      id: 'rice-037', name: '瓦罐鸡汤饭', category: 'rice',
      description: '小瓦罐炖的鸡汤，配一碗白饭，汤要喝完。',
      ingredients: ['米饭', '鸡肉', '红枣', '姜', '枸杞'],
      excludeTags: ['chicken'],
      vegetarian: false,
      spice: 0, soup: 'soup', price: [16, 26], availability: 'common', shortName: '瓦罐鸡汤'
    },
    {
      id: 'rice-038', name: '白切鸡饭', category: 'rice',
      description: '鸡皮爽脆，蘸姜蓉酱油，配油盐饭。',
      ingredients: ['米饭', '白切鸡', '姜蓉', '葱花'],
      excludeTags: ['chicken', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [18, 26], availability: 'common', shortName: '白切鸡饭'
    },
    {
      id: 'rice-039', name: '鸡腿饭', category: 'rice',
      description: '卤鸡腿一只，浇卤汁，配青菜和酸菜。',
      ingredients: ['米饭', '卤鸡腿', '青菜'],
      excludeTags: ['chicken'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [13, 19], availability: 'common', shortName: '鸡腿饭'
    },
    {
      id: 'rice-040', name: '香菇滑鸡饭', category: 'rice',
      description: '鸡块和香菇焖得滑嫩，汁多，拌饭正好。',
      ingredients: ['米饭', '鸡肉', '香菇', '姜', '葱花'],
      excludeTags: ['chicken', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [14, 20], availability: 'common', shortName: '香菇滑鸡'
    },
    {
      id: 'rice-041', name: '东安鸡饭', category: 'rice',
      description: '永州做法，米醋和辣椒烧鸡，酸辣开胃。',
      ingredients: ['米饭', '鸡肉', '米醋', '辣椒', '姜'],
      excludeTags: ['chicken'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [18, 26], availability: 'regional', shortName: '东安鸡饭'
    },
    {
      id: 'rice-042', name: '口味虾盖饭', category: 'rice',
      description: '剥好的小龙虾肉连辣汁浇在饭上，价格不低。',
      ingredients: ['米饭', '小龙虾', '辣椒', '花椒', '蒜', '紫苏'],
      excludeTags: ['seafood', 'garlic'],
      vegetarian: false,
      spice: 4, soup: 'dry', price: [38, 68], availability: 'less-common', shortName: '口味虾饭'
    },
    {
      id: 'rice-043', name: '基围虾粥', category: 'rice',
      description: '虾壳熬粥底，虾仁最后放，鲜甜。',
      ingredients: ['大米', '基围虾', '姜', '葱花'],
      excludeTags: ['seafood', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'soup', price: [25, 40], availability: 'regional', shortName: '虾粥'
    },
    {
      id: 'rice-044', name: '白灼基围虾配饭', category: 'rice',
      description: '虾白灼，蘸姜醋汁，配一碗饭和一碟青菜。',
      ingredients: ['米饭', '基围虾', '姜', '酱油'],
      excludeTags: ['seafood'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [35, 55], availability: 'less-common', shortName: '白灼虾饭'
    },

    /* ── 米粉 ───────────────────────────────────────────── */
    {
      id: 'ricenoodle-001', name: '长沙肉丝米粉', category: 'rice-noodles',
      description: '扁粉配骨汤，肉丝码子现炒，早上七点就排队。',
      ingredients: ['米粉', '猪骨汤', '猪肉丝', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [9, 14], availability: 'common', shortName: '长沙米粉'
    },
    {
      id: 'ricenoodle-002', name: '常德牛肉粉', category: 'rice-noodles',
      description: '圆粉，牛肉和牛骨汤，红油自己加。',
      ingredients: ['圆粉', '牛肉', '牛骨汤', '辣椒油', '葱花'],
      excludeTags: ['beef', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [12, 18], availability: 'common', shortName: '牛肉粉'
    },
    {
      id: 'ricenoodle-003', name: '酸辣粉', category: 'rice-noodles',
      description: '红薯粉滑，花生碎和香菜浮在红汤上。',
      ingredients: ['红薯粉', '辣椒油', '醋', '花生碎', '香菜', '蒜水'],
      excludeTags: ['peanut', 'cilantro', 'garlic'],
      vegetarian: true,
      spice: 3, soup: 'soup', price: [8, 13], availability: 'common', shortName: '酸辣粉'
    },
    {
      id: 'ricenoodle-004', name: '拌粉', category: 'rice-noodles',
      description: '粉烫好沥干，酱油、辣椒和蒜水拌匀。',
      ingredients: ['米粉', '酱油', '辣椒', '葱花', '蒜水'],
      excludeTags: ['scallion', 'garlic'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [8, 12], availability: 'common', shortName: '拌粉'
    },
    {
      id: 'ricenoodle-005', name: '烫粉', category: 'rice-noodles',
      description: '清汤里烫一把粉，加肉片和青菜，口味淡。',
      ingredients: ['米粉', '清汤', '猪肉片', '青菜', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [8, 13], availability: 'common', shortName: '烫粉'
    },
    {
      id: 'ricenoodle-006', name: '猪脚粉', category: 'rice-noodles',
      description: '猪脚炖得黏嘴，汤上飘一层油光。',
      ingredients: ['米粉', '猪脚', '猪骨汤', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [14, 20], availability: 'common', shortName: '猪脚粉'
    },
    {
      id: 'ricenoodle-007', name: '肥肠粉', category: 'rice-noodles',
      description: '肥肠爆得干香，辣椒和蒜味都重。',
      ingredients: ['米粉', '肥肠', '辣椒', '葱花', '蒜'],
      excludeTags: ['pork', 'offal', 'scallion', 'garlic'],
      vegetarian: false,
      spice: 3, soup: 'soup', price: [14, 20], availability: 'common', shortName: '肥肠粉'
    },
    {
      id: 'ricenoodle-008', name: '三鲜粉', category: 'rice-noodles',
      description: '肉片、猪肝、木耳和蛋皮，一碗很满。',
      ingredients: ['米粉', '猪骨汤', '猪肉片', '猪肝', '木耳', '蛋皮'],
      excludeTags: ['pork', 'offal', 'egg'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [11, 17], availability: 'common', shortName: '三鲜粉'
    },
    {
      id: 'ricenoodle-009', name: '酸豆角肉末粉', category: 'rice-noodles',
      description: '酸豆角炒肉末盖在粉上，汤都变酸。',
      ingredients: ['米粉', '酸豆角', '猪肉末', '辣椒', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [9, 14], availability: 'common', shortName: '酸豆角粉'
    },
    {
      id: 'ricenoodle-010', name: '麻辣牛肉粉', category: 'rice-noodles',
      description: '花椒和辣椒油给得狠，牛肉片薄而入味。',
      ingredients: ['米粉', '牛肉', '辣椒油', '花椒', '葱花'],
      excludeTags: ['beef', 'scallion'],
      vegetarian: false,
      spice: 3, soup: 'soup', price: [13, 19], availability: 'common', shortName: '麻辣牛肉'
    },
    {
      id: 'ricenoodle-011', name: '牛杂粉', category: 'rice-noodles',
      description: '牛肚牛肠炖在一起，汤浓，配姜丝。',
      ingredients: ['米粉', '牛杂', '辣椒', '葱花', '姜'],
      excludeTags: ['beef', 'offal', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [13, 19], availability: 'common', shortName: '牛杂粉'
    },
    {
      id: 'ricenoodle-012', name: '猪肝粉', category: 'rice-noodles',
      description: '猪肝现烫，嫩得很，汤里有胡椒味。',
      ingredients: ['米粉', '猪肝', '猪骨汤', '葱花', '姜'],
      excludeTags: ['pork', 'offal', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [12, 17], availability: 'common', shortName: '猪肝粉'
    },
    {
      id: 'ricenoodle-013', name: '鸡蛋肉丝粉', category: 'rice-noodles',
      description: '荷包蛋加肉丝，汤清，适合早上吃。',
      ingredients: ['米粉', '鸡蛋', '猪肉丝', '葱花'],
      excludeTags: ['egg', 'pork', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [9, 14], availability: 'common', shortName: '蛋肉粉'
    },
    {
      id: 'ricenoodle-014', name: '青菜粉', category: 'rice-noodles',
      description: '只有青菜和清汤，最素的一碗粉。',
      ingredients: ['米粉', '清汤', '青菜', '葱花'],
      excludeTags: ['scallion'],
      vegetarian: false,
      spice: 0, soup: 'soup', price: [6, 10], availability: 'common', shortName: '青菜粉'
    },
    {
      id: 'ricenoodle-015', name: '筒子骨粉', category: 'rice-noodles',
      description: '筒子骨熬的汤发白，喝汤比吃粉还重要。',
      ingredients: ['米粉', '筒子骨', '猪骨汤', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'soup', price: [10, 16], availability: 'common', shortName: '筒骨粉'
    },
    {
      id: 'ricenoodle-016', name: '酸菜肉丝粉', category: 'rice-noodles',
      description: '酸菜切段，肉丝滑嫩，汤酸得刚好。',
      ingredients: ['米粉', '酸菜', '猪肉丝', '辣椒'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [9, 14], availability: 'common', shortName: '酸菜粉'
    },
    {
      id: 'ricenoodle-017', name: '干拌粉', category: 'rice-noodles',
      description: '粉拌酱油、辣椒和花生碎，干香，不带汤。',
      ingredients: ['米粉', '酱油', '辣椒', '葱花', '蒜水', '花生碎'],
      excludeTags: ['scallion', 'garlic', 'peanut'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [8, 12], availability: 'common', shortName: '干拌粉'
    },
    {
      id: 'ricenoodle-018', name: '牛肉拌粉', category: 'rice-noodles',
      description: '牛肉片堆在粉上，拌开以后碗底全是油。',
      ingredients: ['米粉', '牛肉', '辣椒', '葱花', '蒜水'],
      excludeTags: ['beef', 'scallion', 'garlic'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [12, 18], availability: 'common', shortName: '牛肉拌粉'
    },
    {
      id: 'ricenoodle-019', name: '红油米粉', category: 'rice-noodles',
      description: '一勺红油铺满，花生碎和香菜提香。',
      ingredients: ['米粉', '红油', '花生碎', '香菜', '葱花'],
      excludeTags: ['peanut', 'cilantro', 'scallion'],
      vegetarian: true,
      spice: 3, soup: 'soup', price: [8, 12], availability: 'less-common', shortName: '红油米粉'
    },
    {
      id: 'ricenoodle-020', name: '砂锅粉', category: 'rice-noodles',
      description: '砂锅端上桌还在滚，肉片、青菜和鹌鹑蛋。',
      ingredients: ['米粉', '猪骨汤', '猪肉片', '青菜', '鹌鹑蛋', '葱花'],
      excludeTags: ['pork', 'egg', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [12, 18], availability: 'common', shortName: '砂锅粉'
    },

    {
      id: 'ricenoodle-021', name: '素汤粉', category: 'rice-noodles',
      description: '素汤煮粉，青菜和香菇码在上面，早上吃很轻。',
      ingredients: ['米粉', '素汤', '青菜', '香菇', '葱花'],
      excludeTags: ['scallion'],
      vegetarian: true,
      spice: 0, soup: 'soup', price: [7, 11], availability: 'common', shortName: '素汤粉'
    },
    {
      id: 'ricenoodle-022', name: '凉拌米粉', category: 'rice-noodles',
      description: '粉过凉水，拌黄瓜丝、花生碎和辣椒油。',
      ingredients: ['米粉', '黄瓜丝', '花生碎', '蒜水', '辣椒油'],
      excludeTags: ['peanut', 'garlic'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [8, 12], availability: 'common', shortName: '凉拌米粉'
    },
    {
      id: 'ricenoodle-023', name: '酸辣粉丝', category: 'rice-noodles',
      description: '细粉丝吸饱酸辣汤，花生碎和香菜提香。',
      ingredients: ['粉丝', '辣椒油', '醋', '花生碎', '香菜', '蒜水'],
      excludeTags: ['peanut', 'cilantro', 'garlic'],
      vegetarian: true,
      spice: 3, soup: 'soup', price: [8, 13], availability: 'common', shortName: '酸辣粉丝'
    },
    {
      id: 'ricenoodle-024', name: '香菇青菜粉', category: 'rice-noodles',
      description: '香菇和青菜铺在粉上，素汤清甜。',
      ingredients: ['米粉', '香菇', '青菜', '素汤', '葱花'],
      excludeTags: ['scallion'],
      vegetarian: true,
      spice: 0, soup: 'soup', price: [8, 12], availability: 'common', shortName: '香菇菜粉'
    },
    {
      id: 'ricenoodle-025', name: '榨菜粉', category: 'rice-noodles',
      description: '榨菜切丝，汤里带一点咸鲜和辣。',
      ingredients: ['米粉', '榨菜', '辣椒', '葱花'],
      excludeTags: ['scallion'],
      vegetarian: true,
      spice: 1, soup: 'soup', price: [7, 11], availability: 'common', shortName: '榨菜粉'
    },
    {
      id: 'ricenoodle-026', name: '豆芽拌粉', category: 'rice-noodles',
      description: '豆芽和黄瓜丝垫底，粉拌醋和辣椒油，爽口。',
      ingredients: ['米粉', '豆芽', '黄瓜丝', '辣椒油', '醋'],
      excludeTags: [],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [7, 11], availability: 'common', shortName: '豆芽拌粉'
    },
    {
      id: 'ricenoodle-027', name: '鸡汤米粉', category: 'rice-noodles',
      description: '鸡汤冲开米粉，鸡丝和姜末，汤要趁热喝。',
      ingredients: ['米粉', '鸡汤', '鸡肉丝', '葱花', '姜'],
      excludeTags: ['chicken', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'soup', price: [12, 18], availability: 'common', shortName: '鸡汤米粉'
    },
    {
      id: 'ricenoodle-028', name: '鸡丝粉', category: 'rice-noodles',
      description: '鸡丝撕得细，粉滑，汤面上浮一点油花。',
      ingredients: ['米粉', '鸡丝', '鸡汤', '青菜', '葱花'],
      excludeTags: ['chicken', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [11, 16], availability: 'common', shortName: '鸡丝粉'
    },
    {
      id: 'ricenoodle-029', name: '小龙虾拌粉', category: 'rice-noodles',
      description: '剥好的小龙虾肉和辣油拌进粉里，夏天限定。',
      ingredients: ['米粉', '小龙虾肉', '辣椒油', '蒜', '葱花', '紫苏'],
      excludeTags: ['seafood', 'garlic', 'scallion'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [28, 45], availability: 'less-common', shortName: '龙虾拌粉'
    },

    /* ── 饺子馄饨 ───────────────────────────────────────── */
    {
      id: 'dumpling-001', name: '猪肉白菜饺', category: 'dumplings',
      description: '最常见的一馅，白菜挤干水，肉馅带汁。',
      ingredients: ['饺子皮', '猪肉', '白菜', '葱姜'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [12, 18], availability: 'common', shortName: '白菜饺'
    },
    {
      id: 'dumpling-002', name: '韭菜鸡蛋饺', category: 'dumplings',
      description: '韭菜切得细，鸡蛋炒碎，素馅里最香的。',
      ingredients: ['饺子皮', '韭菜', '鸡蛋', '香油'],
      excludeTags: ['egg'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [10, 16], availability: 'common', shortName: '韭菜饺'
    },
    {
      id: 'dumpling-003', name: '玉米猪肉饺', category: 'dumplings',
      description: '玉米粒咬开是甜的，小孩也能吃。',
      ingredients: ['饺子皮', '猪肉', '玉米粒', '葱'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [11, 17], availability: 'common', shortName: '玉米饺'
    },
    {
      id: 'dumpling-004', name: '香菇猪肉饺', category: 'dumplings',
      description: '香菇味重，肉馅偏瘦，煮出来很香。',
      ingredients: ['饺子皮', '猪肉', '香菇', '葱'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [11, 17], availability: 'common', shortName: '香菇饺'
    },
    {
      id: 'dumpling-005', name: '芹菜猪肉饺', category: 'dumplings',
      description: '芹菜脆，咬起来有声，适合配醋。',
      ingredients: ['饺子皮', '猪肉', '芹菜'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [11, 17], availability: 'common', shortName: '芹菜饺'
    },
    {
      id: 'dumpling-006', name: '牛肉饺', category: 'dumplings',
      description: '牛肉馅加洋葱，汁水多，味道偏重。',
      ingredients: ['饺子皮', '牛肉', '洋葱', '姜'],
      excludeTags: ['beef'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [14, 20], availability: 'less-common', shortName: '牛肉饺'
    },
    {
      id: 'dumpling-007', name: '煎饺', category: 'dumplings',
      description: '底部煎出锅巴，一咬先脆后软。',
      ingredients: ['饺子皮', '猪肉', '白菜', '葱', '油'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [12, 18], availability: 'common', shortName: '煎饺'
    },
    {
      id: 'dumpling-008', name: '锅贴', category: 'dumplings',
      description: '长条形，两头开口，底脆馅香。',
      ingredients: ['饺子皮', '猪肉', '韭菜', '葱'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [12, 18], availability: 'common', shortName: '锅贴'
    },
    {
      id: 'dumpling-009', name: '鲜肉馄饨', category: 'dumplings',
      description: '汤里有紫菜和虾皮，馄饨皮薄得透光。',
      ingredients: ['馄饨皮', '猪肉', '葱', '紫菜', '虾皮'],
      excludeTags: ['pork', 'scallion', 'seafood'],
      vegetarian: false,
      spice: 0, soup: 'soup', price: [8, 13], availability: 'common', shortName: '鲜肉馄饨'
    },
    {
      id: 'dumpling-010', name: '虾仁馄饨', category: 'dumplings',
      description: '整只虾仁包进去，汤清淡，鲜味足。',
      ingredients: ['馄饨皮', '虾仁', '猪肉', '葱'],
      excludeTags: ['seafood', 'pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'soup', price: [14, 20], availability: 'common', shortName: '虾仁馄饨'
    },
    {
      id: 'dumpling-011', name: '荠菜馄饨', category: 'dumplings',
      description: '荠菜切碎拌肉，春天吃最合适。',
      ingredients: ['馄饨皮', '猪肉', '荠菜'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 0, soup: 'soup', price: [10, 15], availability: 'common', shortName: '荠菜馄饨'
    },
    {
      id: 'dumpling-012', name: '酸汤馄饨', category: 'dumplings',
      description: '汤底带酸辣，馄饨泡在里面，开胃。',
      ingredients: ['馄饨皮', '猪肉', '酸汤', '葱花', '蒜'],
      excludeTags: ['pork', 'scallion', 'garlic'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [10, 15], availability: 'less-common', shortName: '酸汤馄饨'
    },
    {
      id: 'dumpling-013', name: '小馄饨', category: 'dumplings',
      description: '皮多肉少，一口一个，汤里放虾皮。',
      ingredients: ['馄饨皮', '猪肉', '葱花', '紫菜', '虾皮'],
      excludeTags: ['pork', 'scallion', 'seafood'],
      vegetarian: false,
      spice: 0, soup: 'soup', price: [6, 10], availability: 'common', shortName: '小馄饨'
    },
    {
      id: 'dumpling-014', name: '蒸饺', category: 'dumplings',
      description: '皮稍厚，蒸出来筋道，配辣椒碟。',
      ingredients: ['饺子皮', '猪肉', '白菜', '葱'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [12, 18], availability: 'common', shortName: '蒸饺'
    },
    {
      id: 'dumpling-015', name: '三鲜饺', category: 'dumplings',
      description: '猪肉、虾仁和韭菜，三种鲜味包在一起。',
      ingredients: ['饺子皮', '猪肉', '虾仁', '韭菜'],
      excludeTags: ['pork', 'seafood'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [13, 19], availability: 'common', shortName: '三鲜饺'
    },
    {
      id: 'dumpling-016', name: '冬笋猪肉饺', category: 'dumplings',
      description: '冬笋切丁，咬起来脆，冬天才有的馅。',
      ingredients: ['饺子皮', '猪肉', '冬笋', '葱'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [12, 18], availability: 'regional', shortName: '冬笋饺'
    },

    {
      id: 'dumpling-017', name: '素饺', category: 'dumplings',
      description: '白菜、香菇和粉丝，素馅也能包得有汁水。',
      ingredients: ['饺子皮', '白菜', '香菇', '粉丝', '香油'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [10, 15], availability: 'common', shortName: '素饺'
    },
    {
      id: 'dumpling-018', name: '香菇青菜饺', category: 'dumplings',
      description: '香菇和青菜切碎，清清爽爽的一口。',
      ingredients: ['饺子皮', '香菇', '青菜', '香油'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [10, 16], availability: 'common', shortName: '香菇菜饺'
    },
    {
      id: 'dumpling-019', name: '西葫芦鸡蛋饺', category: 'dumplings',
      description: '西葫芦擦丝挤水，鸡蛋炒碎，馅心很嫩。',
      ingredients: ['饺子皮', '西葫芦', '鸡蛋', '香油'],
      excludeTags: ['egg'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [10, 16], availability: 'common', shortName: '西葫芦饺'
    },
    {
      id: 'dumpling-020', name: '荠菜鸡蛋饺', category: 'dumplings',
      description: '荠菜切得细，鸡蛋拌进去，春天常吃。',
      ingredients: ['饺子皮', '荠菜', '鸡蛋', '香油'],
      excludeTags: ['egg'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [11, 17], availability: 'common', shortName: '荠菜蛋饺'
    },
    {
      id: 'dumpling-021', name: '鸡汤馄饨', category: 'dumplings',
      description: '馄饨下在清鸡汤里，皮薄，汤面撒葱花。',
      ingredients: ['馄饨皮', '猪肉馅', '鸡汤', '葱花', '姜'],
      excludeTags: ['chicken', 'pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'soup', price: [10, 16], availability: 'common', shortName: '鸡汤馄饨'
    },
    {
      id: 'dumpling-022', name: '虾仁蒸饺', category: 'dumplings',
      description: '虾仁和一点猪肉，蒸出来皮半透明。',
      ingredients: ['饺子皮', '虾仁', '猪肉', '笋丁'],
      excludeTags: ['seafood', 'pork'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [16, 24], availability: 'less-common', shortName: '虾仁蒸饺'
    },

    /* ── 包点 ───────────────────────────────────────────── */
    {
      id: 'bun-001', name: '鲜肉包', category: 'buns',
      description: '发面松软，肉馅带一点汤汁，早上两个就够。',
      ingredients: ['面粉', '猪肉', '葱', '姜'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [4, 7], availability: 'common', shortName: '肉包'
    },
    {
      id: 'bun-002', name: '菜包', category: 'buns',
      description: '青菜香菇馅，油不多，吃着清爽。',
      ingredients: ['面粉', '青菜', '香菇', '香油'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [3, 6], availability: 'common', shortName: '菜包'
    },
    {
      id: 'bun-003', name: '豆沙包', category: 'buns',
      description: '红豆沙细腻偏甜，当早饭或下午的点心。',
      ingredients: ['面粉', '红豆沙'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [3, 5], availability: 'common', shortName: '豆沙包'
    },
    {
      id: 'bun-004', name: '奶黄包', category: 'buns',
      description: '掰开流心，奶味和蛋黄味都重。',
      ingredients: ['面粉', '蛋黄', '牛奶', '黄油'],
      excludeTags: ['egg'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [4, 6], availability: 'common', shortName: '奶黄包'
    },
    {
      id: 'bun-005', name: '叉烧包', category: 'buns',
      description: '叉烧馅甜咸，包子皮裂开三瓣。',
      ingredients: ['面粉', '叉烧肉', '蚝油'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [5, 8], availability: 'common', shortName: '叉烧包'
    },
    {
      id: 'bun-006', name: '小笼包', category: 'buns',
      description: '皮薄，一笼八个，先咬口再吸汤。',
      ingredients: ['面粉', '猪肉', '葱姜', '皮冻'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [10, 16], availability: 'common', shortName: '小笼包'
    },
    {
      id: 'bun-007', name: '灌汤包', category: 'buns',
      description: '汤多，皮兜得住，趁热吃。',
      ingredients: ['面粉', '猪肉', '皮冻', '姜'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [10, 16], availability: 'common', shortName: '灌汤包'
    },
    {
      id: 'bun-008', name: '糯米烧卖', category: 'buns',
      description: '糯米拌猪油和肉丁，一个就很顶。',
      ingredients: ['面皮', '糯米', '猪肉丁', '香菇', '猪油'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [6, 10], availability: 'common', shortName: '烧卖'
    },
    {
      id: 'bun-009', name: '葱油饼', category: 'buns',
      description: '层层起酥，葱香重，刚出锅最好吃。',
      ingredients: ['面粉', '葱', '猪油'],
      excludeTags: ['scallion', 'pork'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [5, 8], availability: 'common', shortName: '葱油饼'
    },
    {
      id: 'bun-010', name: '韭菜盒子', category: 'buns',
      description: '韭菜鸡蛋粉丝馅，边缘烙得焦脆。',
      ingredients: ['面粉', '韭菜', '鸡蛋', '粉丝'],
      excludeTags: ['egg'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [6, 10], availability: 'common', shortName: '韭菜盒子'
    },
    {
      id: 'bun-011', name: '手抓饼', category: 'buns',
      description: '一层一层撕着吃，可以加蛋加生菜。',
      ingredients: ['面粉', '葱油'],
      excludeTags: ['scallion'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [6, 10], availability: 'common', shortName: '手抓饼'
    },
    {
      id: 'bun-012', name: '鸡蛋灌饼', category: 'buns',
      description: '饼皮鼓起灌入蛋液，刷酱夹生菜。',
      ingredients: ['面粉', '鸡蛋', '葱', '生菜'],
      excludeTags: ['egg', 'scallion'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [7, 11], availability: 'common', shortName: '灌饼'
    },
    {
      id: 'bun-013', name: '银丝卷', category: 'buns',
      description: '里面是一丝一丝的甜面，松软不腻。',
      ingredients: ['面粉', '猪油', '糖'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [4, 7], availability: 'common', shortName: '银丝卷'
    },
    {
      id: 'bun-014', name: '馒头', category: 'buns',
      description: '只有麦香，配什么都行。',
      ingredients: ['面粉', '酵母'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [2, 4], availability: 'common', shortName: '馒头'
    },
    {
      id: 'bun-015', name: '花卷', category: 'buns',
      description: '葱花和油卷进去，咸香，一层层撕。',
      ingredients: ['面粉', '葱', '油'],
      excludeTags: ['scallion'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [2, 4], availability: 'common', shortName: '花卷'
    },
    {
      id: 'bun-016', name: '流沙包', category: 'buns',
      description: '咸蛋黄馅，热的会流，甜中带咸。',
      ingredients: ['面粉', '咸蛋黄', '黄油', '糖'],
      excludeTags: ['egg'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [5, 8], availability: 'less-common', shortName: '流沙包'
    },
    {
      id: 'bun-017', name: '生煎包', category: 'buns',
      description: '底煎得金黄，撒芝麻和葱花，咬开有汤。',
      ingredients: ['面粉', '猪肉', '葱', '芝麻'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [10, 15], availability: 'common', shortName: '生煎包'
    },

    {
      id: 'bun-018', name: '香菇青菜包', category: 'buns',
      description: '青菜香菇馅，油放得少，吃着不腻。',
      ingredients: ['面粉', '香菇', '青菜', '香油'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [3, 6], availability: 'common', shortName: '香菇菜包'
    },
    {
      id: 'bun-019', name: '雪菜包', category: 'buns',
      description: '雪菜切碎拌香干，咸鲜，配粥很好。',
      ingredients: ['面粉', '雪菜', '香干', '油'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [3, 6], availability: 'common', shortName: '雪菜包'
    },
    {
      id: 'bun-020', name: '粉丝包', category: 'buns',
      description: '粉丝和青菜做馅，咬开有点汤汁。',
      ingredients: ['面粉', '粉丝', '青菜', '油'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [3, 6], availability: 'common', shortName: '粉丝包'
    },
    {
      id: 'bun-021', name: '糖三角', category: 'buns',
      description: '三角形的甜包子，红糖化了会流出来。',
      ingredients: ['面粉', '红糖'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [2, 5], availability: 'common', shortName: '糖三角'
    },
    {
      id: 'bun-022', name: '烧饼', category: 'buns',
      description: '炉壁烤的芝麻烧饼，外壳脆，里面软。',
      ingredients: ['面粉', '芝麻', '油'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [3, 6], availability: 'common', shortName: '烧饼'
    },

    /* ── 炒饭炒面 ───────────────────────────────────────── */
    {
      id: 'fried-001', name: '蛋炒饭', category: 'fried',
      description: '猪油炒的饭粒粒分明，只放蛋和葱花。',
      ingredients: ['米饭', '鸡蛋', '葱花', '猪油'],
      excludeTags: ['egg', 'scallion', 'pork'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [8, 12], availability: 'common', shortName: '蛋炒饭'
    },
    {
      id: 'fried-002', name: '扬州炒饭', category: 'fried',
      description: '虾仁、火腿、青豆和蛋，颜色好看。',
      ingredients: ['米饭', '鸡蛋', '虾仁', '火腿', '青豆', '葱花'],
      excludeTags: ['egg', 'seafood', 'pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [12, 18], availability: 'common', shortName: '扬州炒饭'
    },
    {
      id: 'fried-003', name: '酱油炒饭', category: 'fried',
      description: '酱油上色，锅气重，简单但考验火候。',
      ingredients: ['米饭', '鸡蛋', '酱油', '葱花'],
      excludeTags: ['egg', 'scallion'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [8, 12], availability: 'common', shortName: '酱油炒饭'
    },
    {
      id: 'fried-004', name: '腊肉炒饭', category: 'fried',
      description: '腊肉丁煸出油，饭里都是烟熏味。',
      ingredients: ['米饭', '腊肉', '鸡蛋', '葱花', '辣椒'],
      excludeTags: ['pork', 'egg', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [12, 17], availability: 'common', shortName: '腊肉炒饭'
    },
    {
      id: 'fried-005', name: '酸菜肉丝炒饭', category: 'fried',
      description: '酸菜切碎和肉丝一起炒，酸香开胃。',
      ingredients: ['米饭', '酸菜', '猪肉丝', '鸡蛋'],
      excludeTags: ['pork', 'egg'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [11, 16], availability: 'common', shortName: '酸菜炒饭'
    },
    {
      id: 'fried-006', name: '牛肉炒饭', category: 'fried',
      description: '牛肉末炒散，米饭带一点酱色。',
      ingredients: ['米饭', '牛肉', '鸡蛋', '葱花'],
      excludeTags: ['beef', 'egg', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [14, 20], availability: 'common', shortName: '牛肉炒饭'
    },
    {
      id: 'fried-007', name: '外婆菜炒饭', category: 'fried',
      description: '外婆菜咸香带辣，配蛋炒饭正好。',
      ingredients: ['米饭', '外婆菜', '猪肉末', '鸡蛋', '辣椒'],
      excludeTags: ['pork', 'egg'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [11, 16], availability: 'common', shortName: '外婆菜饭'
    },
    {
      id: 'fried-008', name: '炒米粉', category: 'fried',
      description: '米粉炒得干爽，豆芽和蛋碎混在里面。',
      ingredients: ['米粉', '猪肉丝', '鸡蛋', '豆芽', '葱花'],
      excludeTags: ['pork', 'egg', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [10, 15], availability: 'common', shortName: '炒米粉'
    },
    {
      id: 'fried-009', name: '肉丝炒粉', category: 'fried',
      description: '肉丝和青菜大火炒，粉不断，油不多。',
      ingredients: ['米粉', '猪肉丝', '青菜', '辣椒', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [10, 16], availability: 'common', shortName: '肉丝炒粉'
    },
    {
      id: 'fried-010', name: '炒面', category: 'fried',
      description: '碱面先煮后炒，配肉丝和青菜。',
      ingredients: ['碱面', '猪肉丝', '青菜', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [10, 15], availability: 'common', shortName: '炒面'
    },
    {
      id: 'fried-011', name: '牛肉炒面', category: 'fried',
      description: '牛肉片和青椒，面炒得带焦边。',
      ingredients: ['碱面', '牛肉', '青椒', '葱花'],
      excludeTags: ['beef', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [14, 20], availability: 'common', shortName: '牛肉炒面'
    },
    {
      id: 'fried-012', name: '鸡蛋炒面', category: 'fried',
      description: '鸡蛋先炒散再下面，最家常的一盘。',
      ingredients: ['碱面', '鸡蛋', '青菜', '葱花'],
      excludeTags: ['egg', 'scallion'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [9, 14], availability: 'common', shortName: '蛋炒面'
    },
    {
      id: 'fried-013', name: '香辣鸡丁炒饭', category: 'fried',
      description: '鸡丁和干辣椒炒香，饭粒带辣味。',
      ingredients: ['米饭', '鸡丁', '鸡蛋', '干辣椒', '蒜'],
      excludeTags: ['egg', 'garlic', 'chicken'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [13, 18], availability: 'common', shortName: '鸡丁炒饭'
    },
    {
      id: 'fried-014', name: '咸蛋黄炒饭', category: 'fried',
      description: '咸蛋黄压碎裹住饭粒，沙沙的口感。',
      ingredients: ['米饭', '咸蛋黄', '葱花'],
      excludeTags: ['egg', 'scallion'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [14, 19], availability: 'less-common', shortName: '蛋黄炒饭'
    },
    {
      id: 'fried-015', name: '腊肠炒饭', category: 'fried',
      description: '腊肠切薄片，甜咸的油渗进饭里。',
      ingredients: ['米饭', '腊肠', '鸡蛋', '葱花'],
      excludeTags: ['pork', 'egg', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [12, 17], availability: 'common', shortName: '腊肠炒饭'
    },

    {
      id: 'fried-016', name: '素炒米粉', category: 'fried',
      description: '豆芽和青菜大火炒，不放肉，锅气要足。',
      ingredients: ['米粉', '豆芽', '青菜', '酱油', '葱花'],
      excludeTags: ['scallion'],
      vegetarian: true,
      spice: 1, soup: 'dry', price: [9, 14], availability: 'common', shortName: '素炒米粉'
    },
    {
      id: 'fried-017', name: '素炒面', category: 'fried',
      description: '青菜、豆芽和香菇，面炒得干香。',
      ingredients: ['碱面', '青菜', '豆芽', '香菇', '酱油'],
      excludeTags: [],
      vegetarian: true,
      spice: 1, soup: 'dry', price: [9, 14], availability: 'common', shortName: '素炒面'
    },
    {
      id: 'fried-018', name: '青菜炒饭', category: 'fried',
      description: '青菜切碎和蛋一起炒，颜色清亮。',
      ingredients: ['米饭', '青菜', '香菇', '鸡蛋', '葱花'],
      excludeTags: ['egg', 'scallion'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [9, 13], availability: 'common', shortName: '青菜炒饭'
    },
    {
      id: 'fried-019', name: '番茄蛋炒饭', category: 'fried',
      description: '番茄炒出汁再下饭，粒粒带一点酸甜。',
      ingredients: ['米饭', '番茄', '鸡蛋', '葱花'],
      excludeTags: ['egg', 'scallion'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [10, 15], availability: 'common', shortName: '番茄炒饭'
    },
    {
      id: 'fried-020', name: '虾仁炒饭', category: 'fried',
      description: '虾仁、鸡蛋和青豆，油亮但不腻。',
      ingredients: ['米饭', '虾仁', '鸡蛋', '青豆', '葱花'],
      excludeTags: ['seafood', 'egg', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [18, 26], availability: 'less-common', shortName: '虾仁炒饭'
    },

    /* ── 小吃 ───────────────────────────────────────────── */
    {
      id: 'snack-001', name: '臭豆腐', category: 'snacks',
      description: '长沙黑色臭豆腐，戳开灌辣椒水和蒜水。',
      ingredients: ['臭豆腐', '辣椒油', '蒜水', '香菜', '葱花'],
      excludeTags: ['garlic', 'cilantro', 'scallion'],
      vegetarian: true,
      spice: 3, soup: 'dry', price: [6, 10], availability: 'common', shortName: '臭豆腐'
    },
    {
      id: 'snack-002', name: '糖油粑粑', category: 'snacks',
      description: '糯米团在糖油里滚过，外脆里糯，很甜。',
      ingredients: ['糯米粉', '红糖', '油'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [4, 7], availability: 'common', shortName: '糖油粑粑'
    },
    {
      id: 'snack-003', name: '口味虾', category: 'snacks',
      description: '小龙虾用辣椒、花椒和紫苏焖，夏天配啤酒。',
      ingredients: ['小龙虾', '辣椒', '花椒', '蒜', '姜', '紫苏'],
      excludeTags: ['seafood', 'garlic'],
      vegetarian: false,
      spice: 4, soup: 'dry', price: [40, 80], availability: 'common', shortName: '口味虾'
    },
    {
      id: 'snack-004', name: '米豆腐', category: 'snacks',
      description: '米豆腐切块，浇辣椒油、蒜水和花生碎。',
      ingredients: ['米豆腐', '辣椒油', '葱花', '蒜水', '花生碎'],
      excludeTags: ['garlic', 'scallion', 'peanut'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [6, 10], availability: 'common', shortName: '米豆腐'
    },
    {
      id: 'snack-005', name: '卤藕', category: 'snacks',
      description: '藕片卤得入味，脆中带粉，辣味在后。',
      ingredients: ['莲藕', '卤水', '辣椒'],
      excludeTags: [],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [8, 15], availability: 'common', shortName: '卤藕'
    },
    {
      id: 'snack-006', name: '炸串', category: 'snacks',
      description: '藕片、香干、火腿肠下锅炸，刷辣酱。',
      ingredients: ['藕片', '香干', '火腿肠', '辣椒粉', '蒜蓉酱'],
      excludeTags: ['pork', 'garlic'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [10, 20], availability: 'common', shortName: '炸串'
    },
    {
      id: 'snack-007', name: '烤红薯', category: 'snacks',
      description: '铁桶烤的，掰开冒热气，甜得流糖。',
      ingredients: ['红薯'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [5, 9], availability: 'common', shortName: '烤红薯'
    },
    {
      id: 'snack-008', name: '糖炒栗子', category: 'snacks',
      description: '砂子炒的栗子，壳脆，仁是粉的。',
      ingredients: ['板栗', '糖'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [10, 18], availability: 'common', shortName: '糖炒栗子'
    },
    {
      id: 'snack-009', name: '鸡蛋饼', category: 'snacks',
      description: '面糊摊开打一个蛋，刷酱卷起来。',
      ingredients: ['面粉', '鸡蛋', '葱花'],
      excludeTags: ['egg', 'scallion'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [5, 9], availability: 'common', shortName: '鸡蛋饼'
    },
    {
      id: 'snack-010', name: '刮凉粉', category: 'snacks',
      description: '凉粉刮成条，醋、辣椒油和蒜水一拌。',
      ingredients: ['凉粉', '辣椒油', '醋', '蒜水', '花生碎'],
      excludeTags: ['garlic', 'peanut'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [5, 8], availability: 'common', shortName: '刮凉粉'
    },
    {
      id: 'snack-011', name: '冰凉粉', category: 'snacks',
      description: '冰粉配红糖水、花生碎和葡萄干，解辣。',
      ingredients: ['冰粉', '红糖水', '花生碎', '葡萄干'],
      excludeTags: ['peanut'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [5, 9], availability: 'common', shortName: '冰粉'
    },
    {
      id: 'snack-012', name: '甜酒冲蛋', category: 'snacks',
      description: '甜酒煮开冲蛋花，早上或夜里都合适。',
      ingredients: ['甜酒', '鸡蛋', '枸杞'],
      excludeTags: ['egg'],
      vegetarian: true,
      spice: 0, soup: 'soup', price: [6, 10], availability: 'common', shortName: '甜酒冲蛋'
    },
    {
      id: 'snack-013', name: '绿豆沙', category: 'snacks',
      description: '绿豆煮到起沙，冰镇过更解暑。',
      ingredients: ['绿豆', '糖'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'soup', price: [5, 9], availability: 'common', shortName: '绿豆沙'
    },
    {
      id: 'snack-014', name: '银耳莲子羹', category: 'snacks',
      description: '银耳炖得糯，莲子粉，甜度不高。',
      ingredients: ['银耳', '莲子', '红枣', '冰糖'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'soup', price: [6, 10], availability: 'common', shortName: '银耳羹'
    },
    {
      id: 'snack-015', name: '烤肠', category: 'snacks',
      description: '路边滚烤的香肠，划开几刀，撒辣椒粉。',
      ingredients: ['香肠'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [3, 6], availability: 'common', shortName: '烤肠'
    },
    {
      id: 'snack-016', name: '铁板豆腐', category: 'snacks',
      description: '豆腐在铁板上煎到两面黄，撒辣椒和蒜蓉。',
      ingredients: ['豆腐', '辣椒粉', '葱花', '蒜蓉'],
      excludeTags: ['garlic', 'scallion'],
      vegetarian: true,
      spice: 3, soup: 'dry', price: [6, 10], availability: 'common', shortName: '铁板豆腐'
    },
    {
      id: 'snack-017', name: '嗦螺', category: 'snacks',
      description: '田螺和辣椒、紫苏一起煮，边嗦边聊天。',
      ingredients: ['田螺', '辣椒', '紫苏', '蒜', '姜'],
      excludeTags: ['seafood', 'garlic'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [15, 25], availability: 'common', shortName: '嗦螺'
    },
    {
      id: 'snack-018', name: '葱油粑粑', category: 'snacks',
      description: '米浆加葱花炸成圈，外壳脆，里面空。',
      ingredients: ['面粉', '葱', '油'],
      excludeTags: ['scallion'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [3, 5], availability: 'common', shortName: '葱油粑粑'
    },
    {
      id: 'snack-019', name: '水煮玉米', category: 'snacks',
      description: '整根煮的甜玉米，走路时啃一根。',
      ingredients: ['玉米'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [3, 6], availability: 'common', shortName: '水煮玉米'
    },
    {
      id: 'snack-020', name: '麻辣烫', category: 'snacks',
      description: '自选菜和丸子，按签子算钱，汤底麻辣。',
      ingredients: ['蔬菜', '豆制品', '肉类', '辣椒', '蒜'],
      excludeTags: ['garlic'],
      vegetarian: false,
      spice: 3, soup: 'soup', price: [15, 30], availability: 'common', shortName: '麻辣烫'
    },
    {
      id: 'snack-021', name: '豆腐脑', category: 'snacks',
      description: '豆花嫩得一碰就散，浇酱油、榨菜和辣椒油。',
      ingredients: ['豆腐脑', '酱油', '榨菜', '葱花', '辣椒油'],
      excludeTags: ['scallion'],
      vegetarian: true,
      spice: 1, soup: 'soup', price: [4, 7], availability: 'common', shortName: '豆腐脑'
    },
    {
      id: 'snack-022', name: '糍粑', category: 'snacks',
      description: '糯米打的糍粑，裹黄豆粉和红糖，软糯。',
      ingredients: ['糯米', '黄豆粉', '红糖'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [4, 7], availability: 'common', shortName: '糍粑'
    },
    {
      id: 'snack-023', name: '烤玉米', category: 'snacks',
      description: '整根玉米在炭上烤，表皮焦，粒还是甜的。',
      ingredients: ['玉米'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [4, 7], availability: 'common', shortName: '烤玉米'
    },
    {
      id: 'snack-024', name: '茶叶蛋', category: 'snacks',
      description: '卤了一夜的蛋，壳裂开，茶色渗进去。',
      ingredients: ['鸡蛋', '茶叶', '酱油', '八角'],
      excludeTags: ['egg'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [2, 4], availability: 'common', shortName: '茶叶蛋'
    },
    {
      id: 'snack-025', name: '南瓜饼', category: 'snacks',
      description: '南瓜泥和糯米粉压成饼，煎到两面金黄。',
      ingredients: ['南瓜', '糯米粉', '糖', '油'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [5, 9], availability: 'common', shortName: '南瓜饼'
    },
    {
      id: 'snack-026', name: '素春卷', category: 'snacks',
      description: '韭菜、香菇和粉丝做馅，炸得酥脆。',
      ingredients: ['春卷皮', '韭菜', '香菇', '粉丝', '油'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [6, 10], availability: 'common', shortName: '素春卷'
    },
    {
      id: 'snack-027', name: '凉拌藕丁', category: 'snacks',
      description: '藕丁焯过水，拌辣椒油、醋和蒜水，脆。',
      ingredients: ['莲藕', '辣椒油', '醋', '蒜水', '葱花'],
      excludeTags: ['garlic', 'scallion'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [6, 10], availability: 'common', shortName: '凉拌藕丁'
    },
    {
      id: 'snack-028', name: '油条', category: 'snacks',
      description: '刚出锅的油条，掰开有热气，配豆浆。',
      ingredients: ['面粉', '油', '碱'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [2, 4], availability: 'common', shortName: '油条'
    },
    /* ── 扩充：更多日常选择 ───────────────────────────── */
    /* 面食 · 续 */
    {
      id: 'noodle-031', name: '辣椒炒蛋面', category: 'noodles',
      description: '青椒和鸡蛋现炒，浇在刚出锅的碱面上，锅气比汤更明显。',
      ingredients: ['碱面', '鸡蛋', '青椒', '葱花'],
      excludeTags: ['egg', 'scallion'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [9, 14], availability: 'common', shortName: '辣椒蛋面'
    },
    {
      id: 'noodle-032', name: '木耳肉丝面', category: 'noodles',
      description: '木耳脆，肉丝滑，汤里带一点胡椒。',
      ingredients: ['碱面', '猪肉丝', '木耳', '葱花', '胡椒'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [9, 14], availability: 'common', shortName: '木耳肉丝'
    },
    {
      id: 'noodle-033', name: '香干肉丝面', category: 'noodles',
      description: '香干切细条，和肉丝一起炒，咸香耐嚼。',
      ingredients: ['碱面', '猪肉丝', '香干', '青椒', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [9, 14], availability: 'common', shortName: '香干肉丝'
    },
    {
      id: 'noodle-034', name: '榨菜肉丝面', category: 'noodles',
      description: '榨菜咸脆，肉丝上浆，清汤也够味。',
      ingredients: ['碱面', '猪肉丝', '榨菜', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [8, 13], availability: 'common', shortName: '榨菜肉丝'
    },
    {
      id: 'noodle-035', name: '酸菜牛肉面', category: 'noodles',
      description: '酸菜先炒干水汽，牛肉片薄，汤酸辣。',
      ingredients: ['碱面', '牛肉', '酸菜', '辣椒', '葱花'],
      excludeTags: ['beef', 'scallion'],
      vegetarian: false,
      spice: 3, soup: 'soup', price: [13, 19], availability: 'common', shortName: '酸菜牛肉'
    },
    {
      id: 'noodle-036', name: '红烧牛肉面', category: 'noodles',
      description: '牛肉块炖到入味，汤色深，面要略宽。',
      ingredients: ['碱面', '牛肉', '牛骨汤', '辣椒', '葱花'],
      excludeTags: ['beef', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [14, 20], availability: 'common', shortName: '红烧牛肉'
    },
    {
      id: 'noodle-037', name: '牛杂面', category: 'noodles',
      description: '牛肚牛肠一起炖，汤厚，撒一把香菜。',
      ingredients: ['碱面', '牛肚', '牛肠', '香菜', '辣椒'],
      excludeTags: ['beef', 'offal', 'cilantro'],
      vegetarian: false,
      spice: 3, soup: 'soup', price: [15, 22], availability: 'common', shortName: '牛杂面'
    },
    {
      id: 'noodle-038', name: '猪肝面', category: 'noodles',
      description: '猪肝现烫，嫩到带一点粉，汤里放姜丝。',
      ingredients: ['碱面', '猪肝', '姜丝', '葱花', '猪骨汤'],
      excludeTags: ['pork', 'offal', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [10, 16], availability: 'common', shortName: '猪肝面'
    },
    {
      id: 'noodle-039', name: '鸡杂面', category: 'noodles',
      description: '鸡胗鸡肠爆炒，酸辣口，适合重口味。',
      ingredients: ['碱面', '鸡胗', '鸡肠', '辣椒', '蒜', '葱花'],
      excludeTags: ['chicken', 'offal', 'garlic', 'scallion'],
      vegetarian: false,
      spice: 3, soup: 'soup', price: [12, 18], availability: 'common', shortName: '鸡杂面'
    },
    {
      id: 'noodle-040', name: '鸡蛋肉丝面', category: 'noodles',
      description: '一个煎蛋加一勺肉丝，最家常的搭配。',
      ingredients: ['碱面', '猪肉丝', '鸡蛋', '葱花', '猪骨汤'],
      excludeTags: ['pork', 'egg', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [9, 14], availability: 'common', shortName: '蛋肉丝面'
    },
    {
      id: 'noodle-041', name: '肉丸面', category: 'noodles',
      description: '手打肉丸弹牙，清汤里漂几片青菜。',
      ingredients: ['碱面', '猪肉丸', '青菜', '葱花', '猪骨汤'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [10, 15], availability: 'common', shortName: '肉丸面'
    },
    {
      id: 'noodle-042', name: '酸辣鸡杂面', category: 'noodles',
      description: '鸡杂和酸豆角一起炒，酸辣直接。',
      ingredients: ['碱面', '鸡杂', '酸豆角', '辣椒', '葱花'],
      excludeTags: ['chicken', 'offal', 'scallion'],
      vegetarian: false,
      spice: 3, soup: 'soup', price: [12, 18], availability: 'common', shortName: '酸辣鸡杂'
    },
    {
      id: 'noodle-043', name: '冬笋腊肉面', category: 'noodles',
      description: '冬笋脆，腊肉咸香，汤里不用再放盐。',
      ingredients: ['碱面', '腊肉', '冬笋', '葱花', '猪骨汤'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [13, 19], availability: 'regional', shortName: '冬笋腊肉'
    },
    {
      id: 'noodle-044', name: '香肠面', category: 'noodles',
      description: '香肠切片煎出油，汤面立刻变香。',
      ingredients: ['碱面', '香肠', '葱花', '猪骨汤'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [10, 15], availability: 'common', shortName: '香肠面'
    },
    /* 米饭 · 续 */
    {
      id: 'rice-045', name: '木耳肉丝饭', category: 'rice',
      description: '木耳和肉丝快炒，汁收得紧，拌饭刚好。',
      ingredients: ['米饭', '猪肉丝', '木耳', '青椒', '酱油'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [13, 18], availability: 'common', shortName: '木耳肉丝'
    },
    {
      id: 'rice-046', name: '香干肉丝饭', category: 'rice',
      description: '香干吸汁，肉丝嫩，青椒提一点辣。',
      ingredients: ['米饭', '猪肉丝', '香干', '青椒'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [13, 18], availability: 'common', shortName: '香干肉丝'
    },
    {
      id: 'rice-047', name: '酸菜牛肉饭', category: 'rice',
      description: '酸菜脆爽，牛肉片滑，酸辣下饭。',
      ingredients: ['米饭', '牛肉', '酸菜', '辣椒'],
      excludeTags: ['beef'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [16, 22], availability: 'common', shortName: '酸菜牛肉'
    },
    {
      id: 'rice-048', name: '红烧牛肉饭', category: 'rice',
      description: '牛肉炖得软，汤汁浓，配一碗白饭。',
      ingredients: ['米饭', '牛肉', '酱油', '八角', '辣椒'],
      excludeTags: ['beef'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [17, 23], availability: 'common', shortName: '红烧牛肉'
    },
    {
      id: 'rice-049', name: '牛杂饭', category: 'rice',
      description: '牛肚牛肠炖到入味，汤多，适合拌饭。',
      ingredients: ['米饭', '牛肚', '牛肠', '辣椒', '香菜'],
      excludeTags: ['beef', 'offal', 'cilantro'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [17, 24], availability: 'common', shortName: '牛杂饭'
    },
    {
      id: 'rice-050', name: '猪脚饭', category: 'rice',
      description: '猪脚炖到脱骨，皮糯，卤汁浇饭。',
      ingredients: ['米饭', '猪脚', '酱油', '冰糖', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [16, 22], availability: 'common', shortName: '猪脚饭'
    },
    {
      id: 'rice-051', name: '肥肠饭', category: 'rice',
      description: '肥肠洗得干净，爆炒后带一点焦香。',
      ingredients: ['米饭', '猪大肠', '青椒', '蒜', '辣椒'],
      excludeTags: ['pork', 'offal', 'garlic'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [17, 24], availability: 'common', shortName: '肥肠饭'
    },
    {
      id: 'rice-052', name: '猪肝饭', category: 'rice',
      description: '猪肝现炒，嫩，配青椒和一点酱油。',
      ingredients: ['米饭', '猪肝', '青椒', '姜', '酱油'],
      excludeTags: ['pork', 'offal'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [14, 19], availability: 'common', shortName: '猪肝饭'
    },
    {
      id: 'rice-053', name: '腊肠饭', category: 'rice',
      description: '腊肠切片蒸出油，饭粒吸满腊味。',
      ingredients: ['米饭', '腊肠', '青菜'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [14, 19], availability: 'common', shortName: '腊肠饭'
    },
    {
      id: 'rice-054', name: '辣子鸡饭', category: 'rice',
      description: '鸡块炸过再炒，干香，辣椒比鸡多。',
      ingredients: ['米饭', '鸡肉', '干辣椒', '花椒', '蒜'],
      excludeTags: ['chicken', 'garlic'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [17, 23], availability: 'common', shortName: '辣子鸡'
    },
    {
      id: 'rice-055', name: '口水鸡饭', category: 'rice',
      description: '白切鸡淋红油，麻香里带一点甜。',
      ingredients: ['米饭', '鸡肉', '红油', '花椒', '花生', '葱花'],
      excludeTags: ['chicken', 'peanut', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [16, 22], availability: 'common', shortName: '口水鸡'
    },
    {
      id: 'rice-056', name: '麻婆豆腐饭', category: 'rice',
      description: '豆腐嫩，肉末少，麻辣汁裹住饭粒。',
      ingredients: ['米饭', '豆腐', '猪肉末', '豆瓣酱', '花椒', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [12, 17], availability: 'common', shortName: '麻婆豆腐'
    },
    {
      id: 'rice-057', name: '家常豆腐饭', category: 'rice',
      description: '豆腐煎过，配肉片和青椒，咸鲜。',
      ingredients: ['米饭', '豆腐', '猪肉片', '青椒', '酱油'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [13, 18], availability: 'common', shortName: '家常豆腐'
    },
    {
      id: 'rice-058', name: '红烧豆腐饭', category: 'rice',
      description: '豆腐先煎后烧，汁浓，没有肉也下饭。',
      ingredients: ['米饭', '豆腐', '酱油', '青椒', '蒜'],
      excludeTags: ['garlic'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [10, 15], availability: 'common', shortName: '红烧豆腐'
    },
    {
      id: 'rice-059', name: '茄子煲饭', category: 'rice',
      description: '茄子煲到软烂，肉末和蒜香都在汁里。',
      ingredients: ['米饭', '茄子', '猪肉末', '蒜', '辣椒'],
      excludeTags: ['pork', 'garlic'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [13, 18], availability: 'common', shortName: '茄子煲'
    },
    {
      id: 'rice-060', name: '干锅花菜饭', category: 'rice',
      description: '花菜煸到边缘焦黄，五花肉片提香。',
      ingredients: ['米饭', '花菜', '五花肉', '辣椒', '蒜'],
      excludeTags: ['pork', 'garlic'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [14, 19], availability: 'common', shortName: '干锅花菜'
    },
    {
      id: 'rice-061', name: '干锅土豆片饭', category: 'rice',
      description: '土豆片煎香，和腊肉一起炒，越嚼越香。',
      ingredients: ['米饭', '土豆', '腊肉', '辣椒', '蒜'],
      excludeTags: ['pork', 'garlic'],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [13, 18], availability: 'common', shortName: '干锅土豆'
    },
    {
      id: 'rice-062', name: '韭菜炒蛋饭', category: 'rice',
      description: '韭菜切段，鸡蛋炒得蓬松，简单但香。',
      ingredients: ['米饭', '韭菜', '鸡蛋'],
      excludeTags: ['egg'],
      vegetarian: true,
      spice: 1, soup: 'dry', price: [10, 14], availability: 'common', shortName: '韭菜炒蛋'
    },
    {
      id: 'rice-063', name: '芹菜香干饭', category: 'rice',
      description: '芹菜脆，香干韧，清清爽爽的一碗。',
      ingredients: ['米饭', '芹菜', '香干', '辣椒'],
      excludeTags: [],
      vegetarian: true,
      spice: 1, soup: 'dry', price: [10, 14], availability: 'common', shortName: '芹菜香干'
    },
    {
      id: 'rice-064', name: '豆角肉末饭', category: 'rice',
      description: '豆角切丁，肉末煸香，拌饭很稳。',
      ingredients: ['米饭', '豆角', '猪肉末', '辣椒', '蒜'],
      excludeTags: ['pork', 'garlic'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [12, 17], availability: 'common', shortName: '豆角肉末'
    },
    {
      id: 'rice-065', name: '蒜苗炒肉饭', category: 'rice',
      description: '蒜苗段和肉片一起爆炒，香味冲。',
      ingredients: ['米饭', '蒜苗', '猪肉片', '辣椒'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [14, 19], availability: 'common', shortName: '蒜苗炒肉'
    },
    {
      id: 'rice-066', name: '莴笋炒肉饭', category: 'rice',
      description: '莴笋片脆，肉片嫩，汁不多。',
      ingredients: ['米饭', '莴笋', '猪肉片', '辣椒'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [13, 18], availability: 'common', shortName: '莴笋炒肉'
    },
    {
      id: 'rice-067', name: '土豆烧排骨饭', category: 'rice',
      description: '排骨炖到脱骨，土豆吸满汤，厚实。',
      ingredients: ['米饭', '排骨', '土豆', '酱油', '辣椒'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [18, 25], availability: 'common', shortName: '土豆排骨'
    },
    {
      id: 'rice-068', name: '芋头蒸排骨饭', category: 'rice',
      description: '芋头粉糯，排骨蒸出油，咸香。',
      ingredients: ['米饭', '排骨', '芋头', '豆豉', '辣椒'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [18, 25], availability: 'regional', shortName: '芋头排骨'
    },
    {
      id: 'rice-069', name: '腊味煲仔饭', category: 'rice',
      description: '腊肉腊肠铺在饭上，锅底一层焦脆。',
      ingredients: ['米饭', '腊肉', '腊肠', '青菜', '酱油'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [18, 25], availability: 'common', shortName: '腊味煲仔'
    },
    {
      id: 'rice-070', name: '猪油拌饭', category: 'rice',
      description: '一勺猪油化开，淋酱油，撒葱花，简单直接。',
      ingredients: ['米饭', '猪油', '酱油', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [6, 10], availability: 'common', shortName: '猪油拌饭'
    },
    /* 米粉 · 续 */
    {
      id: 'ricenoodle-030', name: '木耳肉丝粉', category: 'rice-noodles',
      description: '木耳脆，肉丝滑，骨汤打底，早上很常见。',
      ingredients: ['米粉', '猪肉丝', '木耳', '葱花', '猪骨汤'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [9, 14], availability: 'common', shortName: '木耳肉丝'
    },
    {
      id: 'ricenoodle-031', name: '香干肉丝粉', category: 'rice-noodles',
      description: '香干切条，和肉丝一起盖在粉上。',
      ingredients: ['米粉', '猪肉丝', '香干', '青椒', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [9, 14], availability: 'common', shortName: '香干肉丝'
    },
    {
      id: 'ricenoodle-032', name: '榨菜肉丝粉', category: 'rice-noodles',
      description: '榨菜咸脆，肉丝嫩，汤清但够味。',
      ingredients: ['米粉', '猪肉丝', '榨菜', '葱花', '猪骨汤'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [8, 13], availability: 'common', shortName: '榨菜肉丝'
    },
    {
      id: 'ricenoodle-033', name: '酸菜牛肉粉', category: 'rice-noodles',
      description: '酸菜炒香，牛肉片薄，汤酸辣。',
      ingredients: ['米粉', '牛肉', '酸菜', '辣椒', '葱花'],
      excludeTags: ['beef', 'scallion'],
      vegetarian: false,
      spice: 3, soup: 'soup', price: [13, 19], availability: 'common', shortName: '酸菜牛肉'
    },
    {
      id: 'ricenoodle-034', name: '红烧牛肉粉', category: 'rice-noodles',
      description: '牛肉块炖软，汤色深，米粉滑。',
      ingredients: ['米粉', '牛肉', '牛骨汤', '辣椒', '葱花'],
      excludeTags: ['beef', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [14, 20], availability: 'common', shortName: '红烧牛肉'
    },
    {
      id: 'ricenoodle-035', name: '牛肚粉', category: 'rice-noodles',
      description: '牛肚炖到软弹，汤里带一点胡椒。',
      ingredients: ['米粉', '牛肚', '牛骨汤', '胡椒', '香菜'],
      excludeTags: ['beef', 'offal', 'cilantro'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [15, 21], availability: 'common', shortName: '牛肚粉'
    },
    {
      id: 'ricenoodle-036', name: '排骨粉', category: 'rice-noodles',
      description: '排骨炖出油，汤厚，米粉吸味。',
      ingredients: ['米粉', '排骨', '猪骨汤', '葱花', '辣椒'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'soup', price: [13, 19], availability: 'common', shortName: '排骨粉'
    },
    {
      id: 'ricenoodle-037', name: '鸡杂粉', category: 'rice-noodles',
      description: '鸡胗鸡肠爆炒，盖在汤粉上，酸辣。',
      ingredients: ['米粉', '鸡杂', '辣椒', '酸豆角', '葱花'],
      excludeTags: ['chicken', 'offal', 'scallion'],
      vegetarian: false,
      spice: 3, soup: 'soup', price: [12, 18], availability: 'common', shortName: '鸡杂粉'
    },
    {
      id: 'ricenoodle-038', name: '酸辣鸡杂粉', category: 'rice-noodles',
      description: '酸辣味更重，鸡杂切得碎，拌粉吃。',
      ingredients: ['米粉', '鸡杂', '酸豆角', '辣椒', '蒜'],
      excludeTags: ['chicken', 'offal', 'garlic'],
      vegetarian: false,
      spice: 3, soup: 'soup', price: [12, 18], availability: 'common', shortName: '酸辣鸡杂'
    },
    {
      id: 'ricenoodle-039', name: '肉丸粉', category: 'rice-noodles',
      description: '手打肉丸弹，汤清，粉滑。',
      ingredients: ['米粉', '猪肉丸', '青菜', '葱花', '猪骨汤'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [10, 15], availability: 'common', shortName: '肉丸粉'
    },
    {
      id: 'ricenoodle-040', name: '卤粉', category: 'rice-noodles',
      description: '米粉过卤水，配花生、酸豆角和葱花。',
      ingredients: ['米粉', '卤水', '花生', '酸豆角', '葱花'],
      excludeTags: ['pork', 'peanut', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [8, 13], availability: 'common', shortName: '卤粉'
    },
    {
      id: 'ricenoodle-041', name: '牛肉卤粉', category: 'rice-noodles',
      description: '卤牛肉切片，卤汁拌粉，咸香。',
      ingredients: ['米粉', '卤牛肉', '卤水', '花生', '葱花'],
      excludeTags: ['beef', 'peanut', 'scallion'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [12, 18], availability: 'common', shortName: '牛肉卤粉'
    },
    {
      id: 'ricenoodle-042', name: '猪油拌粉', category: 'rice-noodles',
      description: '猪油、酱油、葱花拌开，最简单的香。',
      ingredients: ['米粉', '猪油', '酱油', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [6, 10], availability: 'common', shortName: '猪油拌粉'
    },
    {
      id: 'ricenoodle-043', name: '葱油拌粉', category: 'rice-noodles',
      description: '葱油熬香，淋在热粉上，不腻。',
      ingredients: ['米粉', '葱油', '酱油', '葱花'],
      excludeTags: ['scallion'],
      vegetarian: false,
      spice: 0, soup: 'dry', price: [7, 11], availability: 'common', shortName: '葱油拌粉'
    },
    {
      id: 'ricenoodle-044', name: '酸豆角拌粉', category: 'rice-noodles',
      description: '酸豆角切碎，拌上辣椒油，酸辣开胃。',
      ingredients: ['米粉', '酸豆角', '辣椒油', '蒜'],
      excludeTags: ['garlic'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [8, 12], availability: 'common', shortName: '酸豆角拌'
    },
    {
      id: 'ricenoodle-045', name: '剁椒拌粉', category: 'rice-noodles',
      description: '剁椒铺满，拌开以后每一根粉都带辣。',
      ingredients: ['米粉', '剁椒', '蒜', '葱花'],
      excludeTags: ['garlic', 'scallion'],
      vegetarian: true,
      spice: 3, soup: 'dry', price: [8, 12], availability: 'common', shortName: '剁椒拌粉'
    },
    {
      id: 'ricenoodle-046', name: '外婆菜拌粉', category: 'rice-noodles',
      description: '外婆菜咸香，带一点嚼劲，拌粉很合适。',
      ingredients: ['米粉', '外婆菜', '辣椒', '蒜'],
      excludeTags: ['garlic'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [9, 13], availability: 'common', shortName: '外婆菜拌'
    },
    {
      id: 'ricenoodle-047', name: '霉豆腐拌粉', category: 'rice-noodles',
      description: '霉豆腐化在热粉里，咸鲜，味道很冲。',
      ingredients: ['米粉', '霉豆腐', '辣椒油', '葱花'],
      excludeTags: ['scallion'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [8, 12], availability: 'regional', shortName: '霉豆腐拌'
    },
    /* 饺子馄饨 · 续 */
    {
      id: 'dumpling-023', name: '韭菜猪肉饺', category: 'dumplings',
      description: '韭菜切得细，猪肉带一点肥，汁水足。',
      ingredients: ['饺子皮', '猪肉', '韭菜'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [10, 15], availability: 'common', shortName: '韭菜猪肉'
    },
    {
      id: 'dumpling-024', name: '大葱猪肉饺', category: 'dumplings',
      description: '大葱甜，猪肉香，咬开有汤。',
      ingredients: ['饺子皮', '猪肉', '大葱'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [10, 15], availability: 'common', shortName: '大葱猪肉'
    },
    {
      id: 'dumpling-025', name: '莲藕猪肉饺', category: 'dumplings',
      description: '莲藕切小丁，脆，和猪肉馅很搭。',
      ingredients: ['饺子皮', '猪肉', '莲藕'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [11, 16], availability: 'common', shortName: '莲藕猪肉'
    },
    {
      id: 'dumpling-026', name: '酸菜猪肉饺', category: 'dumplings',
      description: '酸菜挤干水，猪肉馅不腻，酸香。',
      ingredients: ['饺子皮', '猪肉', '酸菜'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [10, 15], availability: 'common', shortName: '酸菜猪肉'
    },
    {
      id: 'dumpling-027', name: '香菇鲜肉馄饨', category: 'dumplings',
      description: '香菇末混进肉馅，汤里放紫菜和虾皮。',
      ingredients: ['馄饨皮', '猪肉', '香菇', '紫菜', '虾皮'],
      excludeTags: ['pork', 'seafood'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [8, 13], availability: 'common', shortName: '香菇馄饨'
    },
    {
      id: 'dumpling-028', name: '芹菜鲜肉馄饨', category: 'dumplings',
      description: '芹菜脆，肉馅细，清汤。',
      ingredients: ['馄饨皮', '猪肉', '芹菜', '葱花'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [8, 13], availability: 'common', shortName: '芹菜馄饨'
    },
    {
      id: 'dumpling-029', name: '鸡肉馄饨', category: 'dumplings',
      description: '鸡肉馅更瘦，汤里放一点胡椒。',
      ingredients: ['馄饨皮', '鸡肉', '葱花', '胡椒'],
      excludeTags: ['chicken', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'soup', price: [8, 13], availability: 'common', shortName: '鸡肉馄饨'
    },
    {
      id: 'dumpling-030', name: '玉米蔬菜饺', category: 'dumplings',
      description: '玉米粒甜，配青菜和香菇，清淡。',
      ingredients: ['饺子皮', '玉米', '青菜', '香菇'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [9, 14], availability: 'common', shortName: '玉米蔬菜'
    },
    /* 包点 · 续 */
    {
      id: 'bun-023', name: '酱肉包', category: 'buns',
      description: '酱肉丁肥瘦相间，包子皮吸了汁。',
      ingredients: ['面粉', '猪肉', '黄豆酱', '葱'],
      excludeTags: ['pork', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [3, 6], availability: 'common', shortName: '酱肉包'
    },
    {
      id: 'bun-024', name: '梅干菜肉包', category: 'buns',
      description: '梅干菜泡开切碎，和肉末一起炒。',
      ingredients: ['面粉', '猪肉末', '梅干菜'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [3, 6], availability: 'common', shortName: '梅干菜包'
    },
    {
      id: 'bun-025', name: '榨菜肉丝包', category: 'buns',
      description: '榨菜脆，肉丝少，咸鲜。',
      ingredients: ['面粉', '猪肉丝', '榨菜'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [3, 6], availability: 'common', shortName: '榨菜肉包'
    },
    {
      id: 'bun-026', name: '香菇肉包', category: 'buns',
      description: '香菇丁和肉末，馅心带一点汤。',
      ingredients: ['面粉', '猪肉末', '香菇'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [3, 6], availability: 'common', shortName: '香菇肉包'
    },
    {
      id: 'bun-027', name: '白菜肉包', category: 'buns',
      description: '白菜剁碎挤水，猪肉馅清爽。',
      ingredients: ['面粉', '猪肉末', '白菜'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [2, 5], availability: 'common', shortName: '白菜肉包'
    },
    {
      id: 'bun-028', name: '萝卜丝肉包', category: 'buns',
      description: '白萝卜丝炒过，带一点胡椒香。',
      ingredients: ['面粉', '猪肉末', '白萝卜', '胡椒'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [2, 5], availability: 'common', shortName: '萝卜丝包'
    },
    {
      id: 'bun-029', name: '粉丝肉包', category: 'buns',
      description: '粉丝吸汁，肉末不多，口感软。',
      ingredients: ['面粉', '猪肉末', '粉丝'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [2, 5], availability: 'common', shortName: '粉丝肉包'
    },
    {
      id: 'bun-030', name: '酸菜包', category: 'buns',
      description: '酸菜切碎炒香，没有肉也很够味。',
      ingredients: ['面粉', '酸菜', '辣椒'],
      excludeTags: [],
      vegetarian: true,
      spice: 1, soup: 'dry', price: [2, 5], availability: 'common', shortName: '酸菜包'
    },
    {
      id: 'bun-031', name: '豆干包', category: 'buns',
      description: '豆干丁和青椒，咸香有嚼劲。',
      ingredients: ['面粉', '豆干', '青椒'],
      excludeTags: [],
      vegetarian: true,
      spice: 1, soup: 'dry', price: [2, 5], availability: 'common', shortName: '豆干包'
    },
    {
      id: 'bun-032', name: '芝麻包', category: 'buns',
      description: '黑芝麻磨碎，糖不多，馅心流油。',
      ingredients: ['面粉', '黑芝麻', '糖'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [2, 5], availability: 'common', shortName: '芝麻包'
    },
    {
      id: 'bun-033', name: '花生包', category: 'buns',
      description: '花生碎带颗粒，甜度克制。',
      ingredients: ['面粉', '花生', '糖'],
      excludeTags: ['peanut'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [2, 5], availability: 'common', shortName: '花生包'
    },
    {
      id: 'bun-034', name: '红糖馒头', category: 'buns',
      description: '红糖和面，颜色深，越嚼越甜。',
      ingredients: ['面粉', '红糖'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [1, 3], availability: 'common', shortName: '红糖馒头'
    },
    {
      id: 'bun-035', name: '南瓜馒头', category: 'buns',
      description: '南瓜蒸熟和面，带一点自然的甜。',
      ingredients: ['面粉', '南瓜'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [1, 3], availability: 'common', shortName: '南瓜馒头'
    },
    {
      id: 'bun-036', name: '发糕', category: 'buns',
      description: '米浆发酵后蒸，松软，带一点酒香。',
      ingredients: ['米粉', '糖', '酵母'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [2, 4], availability: 'common', shortName: '发糕'
    },
    /* 炒饭炒面 · 续 */
    {
      id: 'fried-021', name: '火腿炒饭', category: 'fried',
      description: '火腿丁煎香，饭粒分明，简单。',
      ingredients: ['米饭', '火腿', '鸡蛋', '葱花'],
      excludeTags: ['pork', 'egg', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [10, 15], availability: 'common', shortName: '火腿炒饭'
    },
    {
      id: 'fried-022', name: '鸡肉炒饭', category: 'fried',
      description: '鸡丁先炒，饭里带一点酱油色。',
      ingredients: ['米饭', '鸡肉', '鸡蛋', '青椒', '酱油'],
      excludeTags: ['chicken', 'egg'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [12, 17], availability: 'common', shortName: '鸡肉炒饭'
    },
    {
      id: 'fried-023', name: '酸豆角炒饭', category: 'fried',
      description: '酸豆角切碎，和肉末一起炒，酸辣。',
      ingredients: ['米饭', '酸豆角', '猪肉末', '辣椒'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [11, 16], availability: 'common', shortName: '酸豆角饭'
    },
    {
      id: 'fried-024', name: '酸菜炒饭', category: 'fried',
      description: '酸菜炒干水汽，饭粒带酸香。',
      ingredients: ['米饭', '酸菜', '鸡蛋', '葱花'],
      excludeTags: ['egg', 'scallion'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [10, 14], availability: 'common', shortName: '酸菜炒饭'
    },
    {
      id: 'fried-025', name: '青椒肉丝炒饭', category: 'fried',
      description: '青椒和肉丝现炒，锅气足。',
      ingredients: ['米饭', '猪肉丝', '青椒', '酱油'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [12, 17], availability: 'common', shortName: '青椒肉丝'
    },
    {
      id: 'fried-026', name: '木耳肉丝炒饭', category: 'fried',
      description: '木耳脆，肉丝嫩，口感有层次。',
      ingredients: ['米饭', '猪肉丝', '木耳', '青椒'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [12, 17], availability: 'common', shortName: '木耳肉丝'
    },
    {
      id: 'fried-027', name: '香干炒饭', category: 'fried',
      description: '香干丁和青椒，素炒也香。',
      ingredients: ['米饭', '香干', '青椒', '葱花'],
      excludeTags: ['scallion'],
      vegetarian: true,
      spice: 1, soup: 'dry', price: [10, 14], availability: 'common', shortName: '香干炒饭'
    },
    {
      id: 'fried-028', name: '肉丝炒面', category: 'fried',
      description: '碱面先煮后炒，肉丝和青菜一起。',
      ingredients: ['碱面', '猪肉丝', '青菜', '酱油'],
      excludeTags: ['pork'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [11, 16], availability: 'common', shortName: '肉丝炒面'
    },
    {
      id: 'fried-029', name: '腊肉炒粉', category: 'fried',
      description: '腊肉煸出油，米粉炒得干香。',
      ingredients: ['米粉', '腊肉', '青椒', '蒜'],
      excludeTags: ['pork', 'garlic'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [13, 18], availability: 'common', shortName: '腊肉炒粉'
    },
    {
      id: 'fried-030', name: '鸡蛋炒粉', category: 'fried',
      description: '鸡蛋炒散，米粉根根分明，不油腻。',
      ingredients: ['米粉', '鸡蛋', '青菜', '葱花'],
      excludeTags: ['egg', 'scallion'],
      vegetarian: true,
      spice: 1, soup: 'dry', price: [9, 14], availability: 'common', shortName: '鸡蛋炒粉'
    },
    /* 小吃 · 续 */
    {
      id: 'snack-029', name: '卤鸡爪', category: 'snacks',
      description: '卤到脱骨，胶质厚，微辣。',
      ingredients: ['鸡爪', '卤水', '辣椒'],
      excludeTags: ['chicken'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [8, 14], availability: 'common', shortName: '卤鸡爪'
    },
    {
      id: 'snack-030', name: '卤鸭掌', category: 'snacks',
      description: '鸭掌筋多，卤得入味，越啃越香。',
      ingredients: ['鸭掌', '卤水', '辣椒'],
      excludeTags: [],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [8, 14], availability: 'common', shortName: '卤鸭掌'
    },
    {
      id: 'snack-031', name: '酱板鸭', category: 'snacks',
      description: '风干后再卤，肉紧，辣味透。',
      ingredients: ['鸭', '卤水', '辣椒', '香料'],
      excludeTags: [],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [18, 32], availability: 'regional', shortName: '酱板鸭'
    },
    {
      id: 'snack-032', name: '鸭脖', category: 'snacks',
      description: '卤鸭脖切段，麻辣，适合慢慢啃。',
      ingredients: ['鸭脖', '卤水', '花椒', '辣椒'],
      excludeTags: [],
      vegetarian: false,
      spice: 3, soup: 'dry', price: [8, 15], availability: 'common', shortName: '鸭脖'
    },
    {
      id: 'snack-033', name: '卤蛋', category: 'snacks',
      description: '鸡蛋卤到颜色发深，咸香。',
      ingredients: ['鸡蛋', '卤水', '酱油'],
      excludeTags: ['egg'],
      vegetarian: true,
      spice: 0, soup: 'dry', price: [2, 4], availability: 'common', shortName: '卤蛋'
    },
    {
      id: 'snack-034', name: '炸土豆', category: 'snacks',
      description: '土豆块炸到外脆里粉，撒辣椒粉。',
      ingredients: ['土豆', '辣椒粉', '孜然'],
      excludeTags: [],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [5, 9], availability: 'common', shortName: '炸土豆'
    },
    {
      id: 'snack-035', name: '炸藕盒', category: 'snacks',
      description: '两片藕夹肉馅，裹糊炸，脆。',
      ingredients: ['莲藕', '猪肉末', '面粉', '鸡蛋'],
      excludeTags: ['pork', 'egg'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [6, 10], availability: 'common', shortName: '炸藕盒'
    },
    {
      id: 'snack-036', name: '煎豆腐', category: 'snacks',
      description: '豆腐煎到两面金黄，淋辣椒酱油。',
      ingredients: ['豆腐', '辣椒', '酱油', '葱花'],
      excludeTags: ['scallion'],
      vegetarian: true,
      spice: 1, soup: 'dry', price: [5, 9], availability: 'common', shortName: '煎豆腐'
    },
    {
      id: 'snack-037', name: '铁板土豆', category: 'snacks',
      description: '铁板煎土豆片，边缘焦，蒜香重。',
      ingredients: ['土豆', '蒜', '辣椒', '葱花'],
      excludeTags: ['garlic', 'scallion'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [6, 10], availability: 'common', shortName: '铁板土豆'
    },
    {
      id: 'snack-038', name: '烤面筋', category: 'snacks',
      description: '面筋刷酱烤，外焦里韧。',
      ingredients: ['面筋', '辣椒酱', '孜然'],
      excludeTags: [],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [4, 8], availability: 'common', shortName: '烤面筋'
    },
    {
      id: 'snack-039', name: '红豆沙', category: 'snacks',
      description: '红豆煮烂，糖不多，温着喝。',
      ingredients: ['红豆', '糖'],
      excludeTags: [],
      vegetarian: true,
      spice: 0, soup: 'soup', price: [4, 7], availability: 'common', shortName: '红豆沙'
    },
    {
      id: 'snack-040', name: '凉拌黄瓜', category: 'snacks',
      description: '黄瓜拍裂，蒜和醋一拌，清脆。',
      ingredients: ['黄瓜', '蒜', '醋', '辣椒油'],
      excludeTags: ['garlic'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [4, 7], availability: 'common', shortName: '拌黄瓜'
    },
    {
      id: 'snack-041', name: '凉拌木耳', category: 'snacks',
      description: '木耳焯过，拌蒜、醋和香菜。',
      ingredients: ['木耳', '蒜', '醋', '香菜'],
      excludeTags: ['garlic', 'cilantro'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [5, 9], availability: 'common', shortName: '拌木耳'
    },
    {
      id: 'snack-042', name: '凉拌豆干', category: 'snacks',
      description: '豆干切丝，拌辣椒油和蒜，耐嚼。',
      ingredients: ['豆干', '蒜', '辣椒油', '葱花'],
      excludeTags: ['garlic', 'scallion'],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [5, 9], availability: 'common', shortName: '拌豆干'
    },
    {
      id: 'snack-043', name: '酸辣萝卜', category: 'snacks',
      description: '萝卜片泡得酸辣，脆生生。',
      ingredients: ['白萝卜', '辣椒', '醋', '糖'],
      excludeTags: [],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [3, 6], availability: 'common', shortName: '酸辣萝卜'
    },
    {
      id: 'snack-044', name: '泡菜', category: 'snacks',
      description: '包菜和萝卜泡酸，带一点辣。',
      ingredients: ['包菜', '萝卜', '辣椒', '醋'],
      excludeTags: [],
      vegetarian: true,
      spice: 2, soup: 'dry', price: [3, 6], availability: 'common', shortName: '泡菜'
    },
    {
      id: 'snack-045', name: '烤鸡翅', category: 'snacks',
      description: '鸡翅腌过，烤到皮焦，撒辣椒粉。',
      ingredients: ['鸡翅', '辣椒粉', '孜然'],
      excludeTags: ['chicken'],
      vegetarian: false,
      spice: 2, soup: 'dry', price: [7, 12], availability: 'common', shortName: '烤鸡翅'
    },
    {
      id: 'snack-046', name: '炸鸡柳', category: 'snacks',
      description: '鸡胸肉切条，裹粉炸，外酥里嫩。',
      ingredients: ['鸡胸肉', '面粉', '辣椒粉'],
      excludeTags: ['chicken'],
      vegetarian: false,
      spice: 1, soup: 'dry', price: [7, 12], availability: 'common', shortName: '炸鸡柳'
    }
  ];

  root.FOODS = FOODS;
  if (typeof module !== 'undefined' && module.exports) module.exports = FOODS;
})(typeof window !== 'undefined' ? window : globalThis);
