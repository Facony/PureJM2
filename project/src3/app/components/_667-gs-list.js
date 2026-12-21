/*!
 * module 667
 * deps: [1,58,662]
 */
export default function __module_667__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = (function (b, f) {
      if (!f && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var h = s(f);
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
    var f = new WeakMap(),
      h = new WeakMap();
    return (s = function (j) {
      return j ? h : f;
    })(b);
  }
  var c = {
      searchList: [],
      isLoading: true,
      isLoadMore: false,
      isRefreshing: false,
      hotTagsList: [],
      randomRecommendList: [],
      isHotTagsLoading: true,
      isRandomRecommendLoading: true,
    },
    u = function () {
      var b,
        f = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : c,
        h = arguments.length > 1 ? arguments[1] : void 0;
      switch (h.type) {
        case o.LOAD_SEARCH_LIST:
          return n.default({}, f, {
            isLoading: h.isLoading,
            isLoadMore: h.isLoadMore,
            isRefreshing: h.isRefreshing,
          });
        case o.GET_SEARCH_LIST:
          var j = null != (b = f.searchList.content) ? b : [],
            k = f.searchList;
          return (
            f.isLoadMore && (k.content = j.concat(h.searchList.content)),
            n.default({}, f, {
              isLoading: false,
              searchList: f.isLoadMore ? k : h.searchList,
              isRefreshing: false,
            })
          );
        case o.LOAD_HOT_TAGS_LIST:
          return n.default({}, f, {
            isHotTagsLoading: h.isHotTagsLoading,
          });
        case o.GET_HOT_TAGS_LIST:
          return n.default({}, f, {
            isHotTagsLoading: false,
            hotTagsList: h.hotTagsList,
          });
        case o.LOAD_RANDOM_ROCOMMEND_LIST:
          return n.default({}, f, {
            isRandomRecommendLoading: h.isRandomRecommendLoading,
          });
        case o.GET_RANDOM_RECOMMEND_LIST:
          return n.default({}, f, {
            isRandomRecommendLoading: false,
            randomRecommendList: h.randomRecommendList,
          });
        default:
          return f;
      }
    };
  e.default = u;
}
