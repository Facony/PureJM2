/*!
 * module 804
 * deps: [1,662,648]
 */
export default function __module_804__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.moreList = e.latest = e.main = void 0);
  var n = (function (b, h) {
      if (!h && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var j = u(h);
      if (j && j.has(b)) return j.get(b);
      var k = {},
        q = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var v in b)
        if ("default" !== v && Object.prototype.hasOwnProperty.call(b, v)) {
          var w = q ? Object.getOwnPropertyDescriptor(b, v) : null;
          w && (w.get || w.set) ? Object.defineProperty(k, v, w) : (k[v] = b[v]);
        }
      (k.default = b), j && j.set(b, k);
      return k;
    })(r(d[1])),
    o = t(r(d[2]));
  function u(b) {
    if ("function" != typeof WeakMap) return null;
    var h = new WeakMap(),
      j = new WeakMap();
    return (u = function (k) {
      return k ? j : h;
    })(b);
  }
  (e.main = function (b, h, j, k, q) {
    return function (v) {
      return (
        v(f(j, k, q)),
        o.default.fetchGet(
          b,
          h,
          function (w) {
            v(s(w.data));
          },
          function (w) {
            v(s([])), console.info("error" + w);
          }
        )
      );
    };
  }),
    (e.latest = function (b, h, j, k, q) {
      return function (v) {
        return (
          v(c(j, k, q)),
          o.default.fetchGet(
            b,
            h,
            function (w) {
              v(L(w.data));
            },
            function (w) {
              v(L([])), console.info("error" + w);
            }
          )
        );
      };
    }),
    (e.moreList = function (b, h, j, k, q) {
      return function (v) {
        return (
          v(l(j, k, q)),
          o.default.fetchGet(
            b,
            h,
            function (w) {
              v(p(w.data));
            },
            function (w) {
              v(p([])), console.info("error" + w);
            }
          )
        );
      };
    });
  var f = function (b, h, j) {
      return {
        type: n.LOAD_MAIN_LIST,
        isLoading: b,
        isLoadMore: h,
        isRefreshing: j,
      };
    },
    s = function (b) {
      return {
        type: n.GET_MAIN_LIST,
        mainList: b,
      };
    },
    c = function (b, h, j) {
      return {
        type: n.LOAD_LATEST_LIST,
        isLastLoading: b,
        isLastLoadMore: h,
        isLastLoadMoreLoading: h,
        isRefreshing: j,
      };
    },
    L = function (b) {
      return {
        type: n.GET_LATEST_LIST,
        isLastLoadMoreLoading: false,
        latestList: b,
      };
    },
    l = function (b, h, j) {
      return {
        type: n.LOAD_MORE_LIST,
        isMoreListLoading: b,
        isMoreListLoadMore: h,
        isMoreListRefreshing: j,
      };
    },
    p = function (b) {
      return {
        type: n.GET_MORE_LIST,
        isMoreListLoading: false,
        moreList: b,
      };
    };
}
