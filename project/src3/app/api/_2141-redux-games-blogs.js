/*!
 * module 2141
 * deps: [1,648,662]
 */
export default function __module_2141__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.game = e.blog = e.blogs = void 0);
  var n = t(r(d[1])),
    u = (function (b, h) {
      if (!h && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var j = o(h);
      if (j && j.has(b)) return j.get(b);
      var k = {},
        q = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var s in b)
        if ("default" !== s && Object.prototype.hasOwnProperty.call(b, s)) {
          var v = q ? Object.getOwnPropertyDescriptor(b, s) : null;
          v && (v.get || v.set) ? Object.defineProperty(k, s, v) : (k[s] = b[s]);
        }
      (k.default = b), j && j.set(b, k);
      return k;
    })(r(d[2]));
  function o(b) {
    if ("function" != typeof WeakMap) return null;
    var h = new WeakMap(),
      j = new WeakMap();
    return (o = function (k) {
      return k ? j : h;
    })(b);
  }
  (e.blogs = function (b, h, j) {
    var k = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    return function (q) {
      return (
        q(f(j, k)),
        n.default.fetchGet(
          b,
          h,
          function (s) {
            return q(c(s.data));
          },
          function (s) {
            q(c(s));
          }
        )
      );
    };
  }),
    (e.blog = function (b, h, j) {
      return (
        arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        function (k) {
          return (
            k(l(j)),
            n.default.fetchGet(
              b,
              h,
              function (q) {
                return k(p(q.data));
              },
              function (q) {
                k(p(q));
              }
            )
          );
        }
      );
    }),
    (e.game = function (b, h, j) {
      return (
        arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        function (k) {
          return (
            k(O(j)),
            n.default.fetchGet(
              b,
              h,
              function (q) {
                return k(_(q.data));
              },
              function (q) {
                k(_(q));
              }
            )
          );
        }
      );
    });
  var f = function (b, h) {
      return {
        type: u.LOAD_BLOGS_LIST,
        isLoading: b,
        isLoadMore: h,
      };
    },
    c = function (b) {
      return {
        type: u.GET_BLOGS_LIST,
        blogs: b,
      };
    },
    l = function (b) {
      return {
        type: u.LOAD_BLOG_INFO,
        isBlogLoading: b,
      };
    },
    p = function (b) {
      return {
        type: u.GET_BLOG_INFO,
        blog: b,
      };
    },
    O = function (b) {
      return {
        type: u.LOAD_GAME_INFO,
        isGameLoading: b,
      };
    },
    _ = function (b) {
      return {
        type: u.GET_GAME_INFO,
        game: b,
      };
    };
}
