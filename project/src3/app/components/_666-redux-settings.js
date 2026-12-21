/*!
 * module 666
 * deps: [1,58,662]
 */
export default function __module_666__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = (function (b, c) {
      if (!c && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var h = u(c);
      if (h && h.has(b)) return h.get(b);
      var j = {},
        k = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var p in b)
        if ("default" !== p && Object.prototype.hasOwnProperty.call(b, p)) {
          var q = k ? Object.getOwnPropertyDescriptor(b, p) : null;
          q && (q.get || q.set) ? Object.defineProperty(j, p, q) : (j[p] = b[p]);
        }
      (j.default = b), h && h.set(b, j);
      return j;
    })(r(d[2]));
  function u(b) {
    if ("function" != typeof WeakMap) return null;
    var c = new WeakMap(),
      h = new WeakMap();
    return (u = function (j) {
      return j ? h : c;
    })(b);
  }
  var f = {
      info: {},
      isLoading: true,
      lang: "zh_TW",
      darkMode: "0",
    },
    l = function () {
      var b = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : f,
        c = arguments.length > 1 ? arguments[1] : void 0;
      switch (c.type) {
        case o.LOAD_SETTING_INFO:
          return n.default({}, b, {
            isLoading: c.isLoading,
          });
        case o.GET_SETTING_INFO:
          return n.default({}, b, {
            isLoading: false,
            info: c.info,
          });
        case o.SET_SETTING_LANG:
          return n.default({}, b, {
            lang: c.lang,
          });
        case o.SET_SETTING_DARK:
          return n.default({}, b, {
            darkMode: c.darkMode,
          });
        default:
          return b;
      }
    };
  e.default = l;
}
