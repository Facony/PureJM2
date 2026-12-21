/*!
 * module 732
 * deps: [1,648,662]
 */
export default function __module_732__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.notifications = void 0);
  var n = t(r(d[1])),
    o = (function (b, h) {
      if (!h && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var j = u(h);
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
  function u(b) {
    if ("function" != typeof WeakMap) return null;
    var h = new WeakMap(),
      j = new WeakMap();
    return (u = function (k) {
      return k ? j : h;
    })(b);
  }
  e.notifications = function (b, h, j) {
    return function (k) {
      return (
        k(f(j)),
        new Promise(function (l, p) {
          n.default.fetchGet(
            b,
            h,
            function (q) {
              k(c(q.data)), l(q.data);
            },
            function (q) {
              k(c([])), p(q);
            }
          );
        })
      );
    };
  };
  var f = function (b) {
      return {
        type: o.LOAD_UNREAD_NOTIFICATION,
        isLoading: b,
      };
    },
    c = function (b) {
      return {
        type: o.GET_UNREAD_NOTIFICATION,
        notifications: b,
      };
    };
}
