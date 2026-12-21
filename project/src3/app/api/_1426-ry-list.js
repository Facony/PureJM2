/*!
 * module 1426
 * deps: [1,648,662]
 */
export default function __module_1426__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.removeHistory = e.history = void 0);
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
  (e.history = function (b, h, j, k) {
    return function (l) {
      return (
        l(f(j, k)),
        n.default.fetchGet(
          b,
          h,
          function (p) {
            return l(c(p.data));
          },
          function (p) {
            return l(c([]));
          }
        )
      );
    };
  }),
    (e.removeHistory = function (b, h, j, k) {
      return function (l) {
        return (
          l(s(j)),
          n.default.fetchPost(
            b,
            h,
            function (p) {
              return l(y(p));
            },
            function (p) {
              return l(y([]));
            }
          )
        );
      };
    });
  var f = function (b, h) {
      return {
        type: o.LOAD_HISTORY_LIST,
        isLoading: b,
        isLoadMore: h,
      };
    },
    c = function (b) {
      return {
        type: o.GET_HISTORY_LIST,
        historyList: b,
      };
    },
    s = function (b) {
      return {
        type: o.LOAD_REMOVE_HISTORY_LIST,
        isRemoveHistoryLoading: b,
      };
    },
    y = function (b) {
      return {
        type: o.GET_REMOVE_HISTORY_LIST,
        removeHistoryResult: b,
      };
    };
}
