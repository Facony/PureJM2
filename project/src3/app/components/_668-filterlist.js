/*!
 * module 668
 * deps: [1,58,662]
 */
export default function __module_668__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    n = (function (b, f) {
      if (!f && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var h = s(f);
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
  function s(b) {
    if ("function" != typeof WeakMap) return null;
    var f = new WeakMap(),
      h = new WeakMap();
    return (s = function (j) {
      return j ? h : f;
    })(b);
  }
  var l = {
      categoriesList: [],
      categoriesFilterList: [],
      isLoading: true,
      isCategoriesFilterLoading: true,
      isCategoriesFilterLoadMore: false,
    },
    c = function () {
      var b,
        f,
        h = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : l,
        j = arguments.length > 1 ? arguments[1] : void 0;
      switch (j.type) {
        case n.LOAD_CATEGORIES_LIST:
          return o.default({}, h, {
            isLoading: j.isLoading,
          });
        case n.GET_CATEGORIES_LIST:
          return o.default({}, h, {
            isLoading: false,
            categoriesList: j.isLoadMore
              ? h.categoriesList.concat(j.categoriesList)
              : j.categoriesList,
          });
        case n.LOAD_CATEGORIES_FILTER_LIST:
          return o.default({}, h, {
            isCategoriesFilterLoading: j.isCategoriesFilterLoading,
            isCategoriesFilterLoadMore: null != (b = j.isCategoriesFilterLoadMore) && b,
          });
        case n.GET_CATEGORIES_FILTER_LIST:
          var k = null != (f = h.categoriesFilterList.content) ? f : [],
            p = h.categoriesFilterList;
          return (
            h.isCategoriesFilterLoadMore &&
              (p.content = k.concat(j.categoriesFilterList.content)),
            o.default({}, h, {
              isCategoriesFilterLoading: false,
              categoriesFilterList: h.isCategoriesFilterLoadMore
                ? p
                : j.categoriesFilterList,
            })
          );
        default:
          return h;
      }
    };
  e.default = c;
}
