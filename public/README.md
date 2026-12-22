# jsx-canvas-engine

自研 **JSX-on-Canvas 游戏框架**（ES Module）：JSX 只做描述层，引擎每帧重建 vnode 描述树并按 `key` diff 复用实例，再交给 Canvas 2D 绘制；内置命中检测与冒泡事件、资源/音频分桶加载、粒子层、光照暗角、离屏节点缓存、输入录放与网格 BFS 寻路。

配套示例游戏：[魔塔（jsx-mota）](https://listen80.github.io/jsx-mota/)。

在线工具函数示例：[example.html](https://listen80.github.io/jsx-canvas-engine/example.html)（深拷贝、字符串宽度、本地存储、网格 BFS 寻路的最小演示）。

## 产物与引用方式

引擎以 ESM 单文件发布到 GitHub Pages，游戏通过 importmap 把裸模块说明符 `"Engine"` 映射到产物：

```html
<script type="importmap">
{
  "imports": {
    "Engine": "https://listen80.github.io/jsx-canvas-engine/engine.js"
  }
}
</script>
<script type="module">
  import Engine from "./Game.js";
  // Game.js 内 `import Engine, { ... } from "Engine"` 由浏览器端这里解析
  window.game = new Engine(GameApp);
</script>
```

- 产物地址：`https://listen80.github.io/jsx-canvas-engine/engine.js`
- 本地开发时，游戏侧 importmap 可改指本地引擎 dev 服务（localhost）。

## 接入方式

### 1. 根组件

引擎构造时接收**根组件对象**（不是类）：组件通过 `render()` 返回 JSX 描述树，引擎每帧调用 `render()` 重建并 diff。

```js
// GameApp.js（游戏层，经 Babel 把 JSX 编译成 this.$createElement 调用）
export default {
  onCreate() {
    // 挂载一次：注册全局事件、初始化注册表
    this.$event.registry(commonEvents);
  },

  onKeyDown(e) {
    // 键盘事件由引擎派发到根节点
  },

  render() {
    return (
      <view size={{ width: this.$config.screen.width, height: this.$config.screen.height }}>
        <view text={"Hello Canvas"} />
      </view>
    );
  },
};
```

### 2. 组件生命周期

每个组件实例由引擎注入以下上下文与钩子：

| 成员 | 说明 |
| --- | --- |
| `onCreate()` | 组件实例首次创建，执行挂载副作用 |
| `onUpdate(props, prevProps)` | `key` 命中复用、props 刷新时回调 |
| `render()` | 返回本帧 JSX 描述树（状态变化后由引擎重跑） |
| `onDestroy()` | 组件被销毁，清理注册表/定时器 |
| `props` / `children` | 组件属性与子节点 |
| `$createElement` | JSX pragma 对应的节点构造函数（Babel 注入调用） |
| `createLoop(start, end, step, interval, repeat)` | 帧计数器闭包，用于怪物抽帧等循环动画 |

### 3. 引擎注入的子系统上下文

组件与事件处理器通过混合（mixin）拿到：

| 上下文 | 职责 |
| --- | --- |
| `$config` | 只读运行配置（`title / screen / save / resource`） |
| `$state` | 可变游戏状态与存档 |
| `$loader` | 资源加载器（见下表） |
| `$event` | 事件总线（`on / once / off / emit / registry`） |
| `$sound` | 音频控制器（`play / setEnabled / stopAll / pause`） |
| `$render` | 渲染器：`particles`（粒子层）、`light`（光照源）、`canvas`、`context`、`viewport`、`getImage()` |
| `$eventStream` | 输入事件流（命中检测、冒泡派发、录放控制） |

### 4. 加载器（`$loader`）方法

| 方法 | 说明 |
| --- | --- |
| `getResource(name)` | 取资源桶：`maps / shops / image / sprites / mapping` |
| `loadMap(id)` | 按需加载地图 JSON（命中缓存直接返回） |
| `loadMaps(ids?)` | 批量预载地图，清单缺省取配置楼层表 |
| `loadShop(id)` | 按需加载商店 JSON |
| `loadMapMeta(id)` | 只取地图元信息，不触发进度条 |
| `loadJSON(id)` | 通用 Data 桶 JSON（如 `rules.json`） |
| `getLoading()` | 首屏/换层资源是否仍在加载 |
| `loadImageByName(name, gen, base, key)` | 单图按需加载并去重，失败有冷却重试 |

### 5. 配置契约（`config.json`）

引擎不写死业务字段，只读取以下结构：

| 字段 | 说明 |
| --- | --- |
| `title` | 页面标题 |
| `screen` | `{ width, height, pixelRatio, el }`：逻辑格数、格子像素比、挂载节点选择器 |
| `save` | 初始存档模板，读档时与之合并 |
| `resource.images` | 预载单体图片清单（`Image/<name>.svg`） |
| `resource.sprites` | 图集类型清单（`Sprite/<type>.json` + 单体 SVG 合成图集） |
| `resource.spriteLayout` | 各类型图集几何：`{ cell, frames }` |
| `resource.sounds` | 预载音频清单（`type/name.mp3`） |
| `resource.mapping` | 图元映射表（`Data/<name>.dat`） |
| `resource.fonts` | 主字体 `{ url, load }`，FontFace 注册 |
| `resource.preloadMaps` | 额外预载的过场地图 ID |
| `resource.vectorRasterScale` | SVG 预栅格化倍率，`<=1` 关闭 |

## 引擎工作流程

一帧严格按序执行：

1. **事件收集**：浏览器事件（点击/右键/触摸/键盘）换算成设计坐标，在上一帧节点树上做矩形命中，沿 `offsetParent` 链冒泡派发；
2. **重建描述树**：调用根组件 `render()`，递归生成新 vnode 树；
3. **diff 复用**：按 `creator + props.key` 决定复用实例还是销毁重建；数组按 `key` 匹配，消失的 `key` 触发 `onDestroy`；
4. **渲染**：清屏后递归绘制 `bgColor / bgImage / image / text / border / lineGradient`，子节点偏移累加后统一乘 `pixelRatio` 落笔；粒子层与光照暗角排在地图容器之后、上层 UI 之前。

## 对外导出清单

默认导出 `Engine` 类；命名导出：

| 导出 | 说明 |
| --- | --- |
| `FONT_FAMILY` | 主字体兜底栈（`"ZCOOL KuaiLe", "楷体", sans-serif`） |
| `clone(obj)` | 深拷贝（优先 `structuredClone`，失败退回 JSON 深拷贝） |
| `calcLength(str)` | 字符串宽度（非 ASCII 计 2） |
| `setStorage(key, value)` | `localStorage` JSON 写入 |
| `getStorage(key)` | `localStorage` JSON 读取，失败返回 `null` |
| `findPath(start, dist, grid, width, height)` | 四方向 BFS 寻路，返回带方向标记的路径，无路径返回空数组 |

## 目录结构

```
src/
├── index.js            # 汇总出口：默认 Engine + 命名导出
└── Engine/
    ├── index.js        # Engine 入口：装配各子系统、rAF 主循环、帧异常续帧
    ├── core/
    │   ├── Node.js     # createNode / patchNode：vnode 构造、实例复用与销毁
    │   ├── Render.js   # 节点树 → Canvas 绘制，含对齐/离屏缓存/粒子/光照
    │   ├── Draw.js     # 具体绘制原语：图片/文字/边框/背景/渐变
    │   ├── EventStream.js # 浏览器事件 → 格坐标、命中检测、冒泡派发、录放
    │   ├── Loader.js   # 配置/图片/图集/地图/商店/字体/音频加载与进度
    │   ├── EventEmitter.js # 事件总线 on/once/off/emit/registry
    │   ├── Sound.js    # BGM/SE 分轨、去重、开关、批量预载
    │   └── Particles.js # 轻量加色粒子层
    ├── const/          # 对齐常量、字体名、基础画布样式
    └── utils/          # http(fetch/CSV)、layout(偏移)、object、physics、storage、string、type
```

## 本地构建

```bash
npm install
npm run build     # 输出 docs/engine.js（ES Module 单文件）
npm run preview   # 本地预览 docs/
```

## 说明

- 引擎自身为纯 JavaScript（ESM），不包含 JSX 编译；JSX pragma 由游戏侧 Babel `preset-react` 配置（`pragma: this.$createElement`）。
- 运行环境要求：`fetch`、`Promise`、`requestAnimationFrame`、Canvas 2D；不支持 `file:` 协议直接打开。
