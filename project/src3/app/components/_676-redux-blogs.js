/*!
 * module 676
 * deps: [1,58,662]
 */
export default function __module_676__(g, r, i, a, m, e, d) {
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
      var f = l(c);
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
  function l(b) {
    if ("function" != typeof WeakMap) return null;
    var c = new WeakMap(),
      f = new WeakMap();
    return (l = function (h) {
      return h ? f : c;
    })(b);
  }
  var u = {
      blogs: [],
      isLoading: false,
      isLoadMore: false,
      blog: {},
      isBlogLoading: true,
      isGameLoading: true,
      game: {},
    },
    s = function () {
      var b = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : u,
        c = arguments.length > 1 ? arguments[1] : void 0;
      switch (c.type) {
        case n.LOAD_BLOGS_LIST:
          return o.default({}, b, {
            isLoading: c.isLoading,
            isLoadMore: c.isLoadMore,
          });
        case n.GET_BLOGS_LIST:
          var f = c.blogs,
            h = o.default({}, b.blogs);
          return (
            b.isLoadMore ? (h.list = h.list.concat(f.list)) : (h = f),
            o.default({}, b, {
              isLoading: false,
              blogs: h,
            })
          );
        case n.LOAD_BLOG_INFO:
          return o.default({}, b, {
            isBlogLoading: c.isBlogLoading,
          });
        case n.GET_BLOG_INFO:
          return o.default({}, b, {
            isBlogLoading: false,
            blog: c.blog,
          });
        case n.LOAD_GAME_INFO:
          return o.default({}, b, {
            isGameLoading: c.isGameLoading,
          });
        case n.GET_GAME_INFO:
          return o.default({}, b, {
            isGameLoading: false,
            game: c.game,
          });
        default:
          return b;
      }
    };
  e.default = s;
}
