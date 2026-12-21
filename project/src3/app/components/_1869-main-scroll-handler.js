/*!
 * module 1869
 * deps: [55]
 */
export default function __module_1869__(g, r, i, a, m, e, d) {
  function t(b) {
    if ("function" != typeof WeakMap) return null;
    var c = new WeakMap(),
      f = new WeakMap();
    return (t = function (h) {
      return h ? f : c;
    })(b);
  }
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.setMainScrollHandler = function (b) {
      n.current = b;
    }),
    (e.mainScrollHandler = void 0);
  var n = (function (b, c) {
    if (!c && b && b.__esModule) return b;
    if (null === b || ("object" != typeof b && "function" != typeof b))
      return {
        default: b,
      };
    var f = t(c);
    if (f && f.has(b)) return f.get(b);
    var h = {},
      j = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var k in b)
      if ("default" !== k && Object.prototype.hasOwnProperty.call(b, k)) {
        var l = j ? Object.getOwnPropertyDescriptor(b, k) : null;
        l && (l.get || l.set) ? Object.defineProperty(h, k, l) : (h[k] = b[k]);
      }
    (h.default = b), f && f.set(b, h);
    return h;
  })(r(d[0])).createRef();
  e.mainScrollHandler = n;
}
