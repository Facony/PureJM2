/*!
 * module 1869
 * deps: [55]
 */
export default function __module_1869__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  // 全局主列表滚动引用：供各页面滚动到顶部等操作共享。
  var mainScrollHandler = r(d[0]).createRef();
  e.setMainScrollHandler = function (handler) {
    mainScrollHandler.current = handler;
  };
  e.mainScrollHandler = mainScrollHandler;
}