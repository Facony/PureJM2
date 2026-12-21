/*!
 * module 661
 * deps: [1,58,662]
 */
export default function __module_661__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var s = t(r(d[1])),
    o = (function (b, c) {
      if (!c && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var h = L(c);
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
  function L(b) {
    if ("function" != typeof WeakMap) return null;
    var c = new WeakMap(),
      h = new WeakMap();
    return (L = function (j) {
      return j ? h : c;
    })(b);
  }
  var n = {
      mainList: [],
      latestList: [],
      moreList: [],
      isLoading: true,
      isLoadMore: false,
      isLastLoading: true,
      isLastLoadMore: false,
      isLastLoadMoreLoading: false,
      isRefreshing: false,
      isMoreListLoadMore: false,
      isMoreListLoading: true,
      isMoreListRefreshing: false,
    },
    f = function () {
      var b = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n,
        c = arguments.length > 1 ? arguments[1] : void 0;
      switch (c.type) {
        case o.LOAD_MAIN_LIST:
          return s.default({}, b, {
            isLoading: c.isLoading,
            isLoadMore: c.isLoadMore,
            isRefreshing: c.isRefreshing,
          });
        case o.GET_MAIN_LIST:
          return s.default({}, b, {
            isLoading: false,
            isRefreshing: false,
            mainList: b.isLoadMore ? b.mainList.concat(c.mainList) : c.mainList,
          });
        case o.LOAD_LATEST_LIST:
          return s.default({}, b, {
            isLastLoading: c.isLastLoading,
            isLastLoadMore: c.isLastLoadMore,
            isLastLoadMoreLoading: c.isLastLoadMore,
            isRefreshing: c.isRefreshing,
          });
        case o.GET_LATEST_LIST:
          return s.default({}, b, {
            isLastLoading: false,
            isRefreshing: false,
            isLastLoadMoreLoading: false,
            latestList: b.isLastLoadMore
              ? b.latestList.concat(c.latestList)
              : c.latestList,
          });
        case o.LOAD_MORE_LIST:
          return s.default({}, b, {
            isMoreListLoadMore: c.isMoreListLoadMore,
            isMoreListLoading: c.isMoreListLoading,
            isMoreListRefreshing: c.isMoreListRefreshing,
          });
        case o.GET_MORE_LIST:
          var h = c.moreList,
            j = s.default({}, b.moreList);
          return (
            b.isMoreListLoadMore ? (j.list = j.list.concat(h.list)) : (j = h),
            s.default({}, b, {
              isMoreListLoading: false,
              isMoreListRefreshing: false,
              isMoreListLoading: false,
              moreList: j,
            })
          );
        default:
          return b;
      }
    };
  e.default = f;
}
