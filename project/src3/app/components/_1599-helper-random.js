/*!
 * module 1599
 * deps: []
 */
export default function __module_1599__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  // 通用随机数工具。
  var randomHelper = {
    // 按四舍五入返回 minValue ~ maxValue 之间的随机整数（两端均可能取到）。
    getRandom: function (minValue, maxValue) {
      var range = maxValue - minValue,
        ratio = Math.random();
      return minValue + Math.round(range * ratio);
    },
  };
  e.default = randomHelper;
}