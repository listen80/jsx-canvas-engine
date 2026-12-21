// JSX-on-Canvas 引擎统一出口：默认导出 Engine 类，其余为工具/常量命名导出。
// 游戏侧通过 importmap 把裸说明符 "Engine" 映射到产物 engine.js：
//   import Engine, { FONT_FAMILY, clone, calcLength, setStorage, getStorage, findPath } from "Engine";
export {
  default,
  FONT_FAMILY,
  clone,
  calcLength,
  setStorage,
  getStorage,
  findPath,
} from "./Engine/index.js";
