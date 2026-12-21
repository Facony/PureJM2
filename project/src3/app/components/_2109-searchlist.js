/*!
 * module 2109
 * deps: [1,648,662]
 */
export default function __module_2109__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.randomRecommend = e.hotTags = e.search = void 0);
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
        q = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var v in b)
        if ("default" !== v && Object.prototype.hasOwnProperty.call(b, v)) {
          var w = q ? Object.getOwnPropertyDescriptor(b, v) : null;
          w && (w.get || w.set) ? Object.defineProperty(k, v, w) : (k[v] = b[v]);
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
  (e.search = function (b, h, j, k) {
    var q = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    return h && "" === h.search_query
      ? function (v) {
          v(f(true, k, q)), v(c([]));
        }
      : function (v) {
          return (
            v(f(j, k, q)),
            n.default.fetchGet(
              b,
              h,
              function (w) {
                return v(c(w.data));
              },
              function (w) {
                return v(c([]));
              }
            )
          );
        };
  }),
    (e.hotTags = function (b, h) {
      return function (j) {
        return (
          j(s(h)),
          n.default.fetchGet(
            b,
            {},
            function (k) {
              return j(_(k.data));
            },
            function (k) {
              return j(_([]));
            }
          )
        );
      };
    }),
    (e.randomRecommend = function (b, h, j) {
      return function (k) {
        return (
          k(p(j)),
          n.default.fetchGet(
            b,
            h,
            function (q) {
              return k(l(q.data));
            },
            function (q) {
              return k(l([]));
            }
          )
        );
      };
    });
  var f = function (b, h) {
      var j = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      return {
        type: o.LOAD_SEARCH_LIST,
        isLoading: b,
        isLoadMore: h,
        isRefreshing: j,
      };
    },
    c = function (b) {
      return {
        type: o.GET_SEARCH_LIST,
        isLoading: false,
        searchList: b,
      };
    },
    s = function (b) {
      return {
        type: o.LOAD_HOT_TAGS_LIST,
        isHotTagsLoading: b,
      };
    },
    _ = function (b) {
      return {
        type: o.GET_HOT_TAGS_LIST,
        hotTagsList: b,
      };
    },
    p = function (b) {
      return {
        type: o.LOAD_RANDOM_ROCOMMEND_LIST,
        isRandomRecommendLoading: b,
      };
    },
    l = function (b) {
      return {
        type: o.GET_RANDOM_RECOMMEND_LIST,
        randomRecommendList: b,
      };
    };
}
