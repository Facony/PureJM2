/*!
 * module 670
 * deps: [1,58,662]
 */
export default function __module_670__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    u = (function (b, c) {
      if (!c && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var h = o(c);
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
  function o(b) {
    if ("function" != typeof WeakMap) return null;
    var c = new WeakMap(),
      h = new WeakMap();
    return (o = function (j) {
      return j ? h : c;
    })(b);
  }
  var f = {
      status: [],
      isLoading: false,
    },
    l = function () {
      var b = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : f,
        c = arguments.length > 1 ? arguments[1] : void 0;
      switch (c.type) {
        case u.LOAD_LOGOUT_INFO:
          return n.default({}, b, {
            isLoading: c.isLoading,
          });
        case u.GET_LOGOUT_INFO:
          return n.default({}, b, {
            isLoading: false,
            status: c.status,
          });
        default:
          return b;
      }
    };
  e.default = l;
}
