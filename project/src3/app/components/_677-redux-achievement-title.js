/*!
 * module 677
 * deps: [1,58,662]
 */
export default function __module_677__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = (function (b, c) {
      if (!c && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var f = s(c);
      if (f && f.has(b)) return f.get(b);
      var h = {},
        j = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var k in b)
        if ("default" !== k && Object.prototype.hasOwnProperty.call(b, k)) {
          var p = j ? Object.getOwnPropertyDescriptor(b, k) : null;
          p && (p.get || p.set) ? Object.defineProperty(h, k, p) : (h[k] = b[k]);
        }
      (h.default = b), f && f.set(b, h);
      return h;
    })(r(d[2]));
  function s(b) {
    if ("function" != typeof WeakMap) return null;
    var c = new WeakMap(),
      f = new WeakMap();
    return (s = function (h) {
      return h ? f : c;
    })(b);
  }
  var l = {
      achievementList: [],
      isLoading: true,
      isRefreshing: false,
      isSetTitleLoading: false,
      setTitleInfo: [],
      buyTitleInfo: [],
    },
    u = function () {
      var b,
        c = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : l,
        f = arguments.length > 1 ? arguments[1] : void 0;
      switch (f.type) {
        case o.LOAD_ACHIEVEMENT_LIST:
          return n.default({}, c, {
            isLoading: f.isLoading,
            isRefreshing: f.isRefreshing,
          });
        case o.GET_ACHIEVEMENT_LIST:
          var h = f.achievementList.list,
            j = {
              total: null == (b = f.achievementList.list) ? void 0 : b.length,
              list: h,
            };
          return (
            c.isLoadMore && (j.list = c.achievementList.list.concat(h)),
            n.default({}, c, {
              isLoading: false,
              isRefreshing: false,
              achievementList: j,
            })
          );
        case o.LOAD_SET_TITLE:
          return n.default({}, c, {
            isSetTitleLoading: f.isSetTitleLoading,
          });
        case o.GET_SET_TITLE:
          return n.default({}, c, {
            isSetTitleLoading: false,
            setTitleInfo: f.setTitleInfo,
          });
        case o.LOAD_BUY_TITLE:
          return n.default({}, c, {
            isBuyTitleLoading: f.isBuyTitleLoading,
          });
        case o.GET_BUY_TITLE:
          return n.default({}, c, {
            isBuyTitleLoading: false,
            buyTitleInfo: f.buyTitleInfo,
          });
        default:
          return c;
      }
    };
  e.default = u;
}
