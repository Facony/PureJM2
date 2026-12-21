/*!
 * module 1868
 * deps: [1,648,662]
 */
export default function __module_1868__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.categoriesFilter = e.categories = void 0);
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
        p = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var q in b)
        if ("default" !== q && Object.prototype.hasOwnProperty.call(b, q)) {
          var v = p ? Object.getOwnPropertyDescriptor(b, q) : null;
          v && (v.get || v.set) ? Object.defineProperty(k, q, v) : (k[q] = b[q]);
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
  (e.categories = function (b, h, j) {
    return function (k) {
      return (
        k(f(j)),
        n.default.fetchGet(
          b,
          h,
          function (p) {
            return k(c(p.data));
          },
          function (p) {
            return k(c([]));
          }
        )
      );
    };
  }),
    (e.categoriesFilter = function (b, h, j, k) {
      return "" === b
        ? function (p) {
            p(l(j)), p(s([]));
          }
        : function (p) {
            return (
              p(l(j, k)),
              n.default.fetchGet(
                b,
                h,
                function (q) {
                  return p(s(q.data));
                },
                function (q) {
                  return p(s([]));
                }
              )
            );
          };
    });
  var f = function (b) {
      return {
        type: o.LOAD_CATEGORIES_LIST,
        isLoading: b,
      };
    },
    c = function (b) {
      return {
        type: o.GET_CATEGORIES_LIST,
        categoriesList: b,
      };
    },
    l = function (b) {
      var h = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return {
        type: o.LOAD_CATEGORIES_FILTER_LIST,
        isCategoriesFilterLoadMore: h,
        isCategoriesFilterLoading: b,
      };
    },
    s = function (b) {
      return {
        type: o.GET_CATEGORIES_FILTER_LIST,
        isCategoriesFilterLoading: false,
        categoriesFilterList: b,
      };
    };
}
