/*!
 * module 674
 * deps: [1,58,662]
 */
export default function __module_674__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = (function (b, h) {
      if (!h && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var j = f(h);
      if (j && j.has(b)) return j.get(b);
      var k = {},
        l = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var p in b)
        if ("default" !== p && Object.prototype.hasOwnProperty.call(b, p)) {
          var q = l ? Object.getOwnPropertyDescriptor(b, p) : null;
          q && (q.get || q.set) ? Object.defineProperty(k, p, q) : (k[p] = b[p]);
        }
      (k.default = b), j && j.set(b, k);
      return k;
    })(r(d[2]));
  function f(b) {
    if ("function" != typeof WeakMap) return null;
    var h = new WeakMap(),
      j = new WeakMap();
    return (f = function (k) {
      return k ? j : h;
    })(b);
  }
  var u = {
      info: [],
      isLoading: false,
      isLoadMore: false,
    },
    c = function () {
      var b = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : u,
        h = arguments.length > 1 ? arguments[1] : void 0;
      switch (h.type) {
        case o.LOAD_GAMES_LIST:
          return n.default({}, b, {
            isLoading: h.isLoading,
            isLoadMore: h.isLoadMore,
          });
        case o.GET_GAMES_LIST:
          var j = h.info,
            k = n.default({}, b.info);
          return (
            b.isLoadMore ? (k.games = k.games.concat(j.games)) : (k = j),
            n.default({}, b, {
              isLoading: false,
              info: k,
            })
          );
        default:
          return b;
      }
    };
  e.default = c;
}
