/*!
 * module 673
 * deps: [1,58,662]
 */
export default function __module_673__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    n = (function (b, c) {
      if (!c && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var h = s(c);
      if (h && h.has(b)) return h.get(b);
      var j = {},
        k = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var l in b)
        if ("default" !== l && Object.prototype.hasOwnProperty.call(b, l)) {
          var p = k ? Object.getOwnPropertyDescriptor(b, l) : null;
          p && (p.get || p.set) ? Object.defineProperty(j, l, p) : (j[l] = b[l]);
        }
      (j.default = b), h && h.set(b, j);
      return j;
    })(r(d[2]));
  function s(b) {
    if ("function" != typeof WeakMap) return null;
    var c = new WeakMap(),
      h = new WeakMap();
    return (s = function (j) {
      return j ? h : c;
    })(b);
  }
  var u = {
      historyList: [],
      isLoading: false,
      isLoadMore: false,
      isRefreshing: false,
      isRemoveHistoryLoading: false,
      removeHistoryResult: [],
    },
    f = function () {
      var b = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : u,
        c = arguments.length > 1 ? arguments[1] : void 0;
      switch (c.type) {
        case n.LOAD_HISTORY_LIST:
          return o.default({}, b, {
            isLoading: c.isLoading,
            isLoadMore: c.isLoadMore,
            isRefreshing: c.isRefreshing,
          });
        case n.GET_HISTORY_LIST:
          return o.default({}, b, {
            isLoading: false,
            isRefreshing: false,
            historyList: c.historyList,
          });
        case n.LOAD_REMOVE_HISTORY_LIST:
          return o.default({}, b, {
            isRemoveHistoryLoading: c.isRemoveHistoryLoading,
          });
        case n.GET_REMOVE_HISTORY_LIST:
          return o.default({}, b, {
            isRemoveHistoryLoading: false,
            removeHistoryResult: c.removeHistoryResult,
          });
        default:
          return b;
      }
    };
  e.default = f;
}
