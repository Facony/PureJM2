/*!
 * module 1628
 * deps: [825,740]
 */
export default function __module_1628__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var t = (function (b, c) {
    if (!c && b && b.__esModule) return b;
    if (null === b || ("object" != typeof b && "function" != typeof b))
      return {
        default: b,
      };
    var f = n(c);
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
  })(r(d[0]));
  function n(b) {
    if ("function" != typeof WeakMap) return null;
    var c = new WeakMap(),
      f = new WeakMap();
    return (n = function (h) {
      return h ? f : c;
    })(b);
  }
  r(d[1]).exp;
  var o = {
    fomatFloat: function (b, c) {
      var f = "";
      return b < 1000
        ? b
        : ((f = "K"),
          (b /= 1000) > 100 && ((b /= 100), (f = "M")),
          Math.round(b * Math.pow(10, c)) / Math.pow(10, c) + f);
    },
    modifyData: function (b) {
      var c = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3,
        f = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 6,
        h = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
        j = c,
        k = f,
        l = [],
        p = [];
      return (
        b &&
          b.forEach(function (q, s) {
            s % j == 0 && 0 != s && (l.push(p), (p = [])),
              h.length > 0 &&
                s % k == 0 &&
                0 != s &&
                (l.push({
                  type: "banner",
                  info: h,
                }),
                (p = [])),
              p.push(q);
          }),
        l.push(p),
        l
      );
    },
    redirectToScreen: function (b) {
      var c = b.split("/");
      c.length;
      var f = c[2],
        h = {};
      c.splice(0, 3);
      var j = c;
      j.forEach(function (k, l) {
        k && j[l + 1] && (h[k] = j[l + 1]);
      }),
        t.navigate(f, h);
    },
  };
  e.default = o;
}
