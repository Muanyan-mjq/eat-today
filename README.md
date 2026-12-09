# 吃什么

一个安静的湖南日常饮食转盘。白纸、宋体、单朱红，没有图片，没有表情符号。

在线使用：[muanyan-mjq.github.io/eat-today](https://muanyan-mjq.github.io/eat-today/)

## 特点

- **303 道湖南日常**：面食 44、米饭 70、米粉 47、饺子馄饨 30、包点 36、炒饭炒面 30、小吃 46。
- **三步决定**：选分类，选辣度与忌口，定数量，然后转。
- **辣度五档**：不辣、微辣、中辣、重辣、随意，按 `spice` 上限过滤。
- **只吃素**：独立开关，硬性排除肉、禽、海鲜和内脏；鸡蛋可以。
- **十项忌口**：香菜、葱、蒜、花生、海鲜、牛肉、猪肉、鸡肉、鸡蛋、内脏。
- **数量不设固定上限**：滑杆上限跟随当前候选池 N，快捷卡提供 8、12、20、30、50 和“全部”；超过 N 会给出诚实的 shortfall 提示。
- **大转盘**：100、200、300、500 段都走离屏预渲染，密集时自动减少分隔线，只保留稀疏刻度和细楔形高亮。
- **可安装、可离线**：带 manifest 和 Service Worker；直接双击 `index.html` 也能完整使用。

## 本地运行

直接打开 `index.html` 即可。若要让 Service Worker 生效，在项目目录启动一个静态服务器：

```bash
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

没有依赖、没有 CDN、没有构建步骤。所有引用都是相对路径，可以直接放在 GitHub Pages 的子路径下。

## 目录

```text
eat-today/
├── index.html              # 仓库根入口，跳转到 chishenme/
├── .nojekyll
└── chishenme/
    ├── index.html          # 单页应用结构
    ├── style.css           # 设计变量与全部样式
    ├── foods.js            # 菜品数据库（纯数据）
    ├── filter.js           # 筛选、抽选与自检（纯函数）
    ├── wheel.js            # Canvas 转盘与动画
    ├── app.js              # 流程、状态、存储与事件
    ├── tests.html          # 浏览器内自检页
    ├── manifest.json
    ├── sw.js
    ├── icon.svg
    ├── icon-192.png
    ├── icon-512.png
    └── README.md           # 数据字段与实现细节
```

## 数据

当前数据库为 **303 道**：

| 分类 | 数量 |
| --- | ---: |
| 面食 | 44 |
| 米饭 | 70 |
| 米粉 | 47 |
| 饺子馄饨 | 30 |
| 包点 | 36 |
| 炒饭炒面 | 30 |
| 小吃 | 46 |

其中 `vegetarian: true` 106 道，带 `chicken` 标签 28 道，带 `seafood` 标签 17 道。海鲜以虾、蟹、鱼和少量虾皮为主，整体占比约 5.6%，并因 `availability` 权重低于常见菜。

### 字段

```js
{
  id: 'noodle-031',
  name: '酸菜牛肉面',
  category: 'noodles',
  description: '酸菜切段，牛肉片薄，汤里带一点酸。',
  ingredients: ['碱面', '牛肉', '酸菜', '辣椒'],
  excludeTags: ['beef'],
  vegetarian: false,
  spice: 2,
  soup: 'soup',
  price: [13, 19],
  availability: 'common',
  shortName: '酸菜牛肉'
}
```

- `category`：`noodles | rice | rice-noodles | dumplings | buns | fried | snacks`
- `spice`：`0` 不辣，`1` 微辣，`2` 中辣，`3` 重辣，`4` 很辣
- `soup`：`soup` 带汤，`dry` 干拌或干炒
- `availability`：`common | regional | less-common`，影响随机抽选权重
- `excludeTags`：只使用 `cilantro`、`scallion`、`garlic`、`peanut`、`seafood`、`beef`、`pork`、`chicken`、`egg`、`offal`
- `vegetarian`：不含肉、禽、海鲜或内脏时为 `true`；蛋奶可以

素食判断只看配料表里是否出现肉、禽、海鲜或内脏。湖南菜常用猪油、骨汤或肉末提味，遇到这种常见做法会标 `false`。这份标记是保守的“按配料表判断”，不构成饮食承诺；严格素食者点单时仍应向店家确认是否用了猪油或肉汤。

完整的加菜说明、字段规范和实现细节见 [`chishenme/README.md`](chishenme/README.md)。

## 自检

打开 `tests.html`，会检查：

- 303 道菜的字段完整性、分类、辣度、价格、ID 唯一性；
- 十项忌口逐条过滤，确认没有漏出；
- `vegetarian` 与肉类标签一致；
- 只吃素与其它忌口、辣度、分类叠加；
- 数量上限跟随候选池，没有固定 100 上限；
- 300 道合成池的筛选与抽选不重复、不越界；
- 转盘落点在 500 段时仍然精确；
- 500 段转盘能完成离屏预渲染。

当前为 **34 / 34 项通过**。

## 部署

GitHub Pages 从 `main` 分支根目录发布：

- 仓库根 `index.html` 跳转到 `chishenme/`；
- `.nojekyll` 关闭 Jekyll 处理；
- 应用内全部使用相对路径，因此 `/eat-today/` 子路径可直接工作。

修改后提交到 `main`，Pages 会自动重新构建。
