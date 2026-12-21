/*!
 * module 2102
 * deps: [1,648,662]
 */
export default function __module_2102__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.detail = void 0);
  var n = t(r(d[1])),
    u = (function (b, h) {
      if (!h && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var j = o(h);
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
  function o(b) {
    if ("function" != typeof WeakMap) return null;
    var h = new WeakMap(),
      j = new WeakMap();
    return (o = function (k) {
      return k ? j : h;
    })(b);
  }
  e.detail = function (b, h, j) {
    return function (k) {
      return (
        k(f(j)),
        n.default.fetchGet(
          b,
          h,
          function (l) {
            return k(c(l.data));
          },
          function (l) {
            return k(c([]));
          }
        )
      );
    };
  };
  var f = function (b) {
      return {
        type: u.LOAD_COMBICK_DETIAL_LIST,
        isLoading: b,
      };
    },
    c = function (b) {
      return {
        type: u.GET_COMBICK_DETIAL_LIST,
        detailList: b,
      };
    };
}
