/*!
 * module 1599
 * deps: []
 */
export default function __module_1599__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var t = {
    getRandom: function (b, c) {
      var f = c - b,
        h = Math.random();
      return b + Math.round(f * h);
    },
  };
  e.default = t;
}
