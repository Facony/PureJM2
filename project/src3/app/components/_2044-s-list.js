/*!
 * module 2044
 * deps: [1,648,662]
 */
export default function __module_2044__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.video = e.videos = void 0);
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
        l = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var q in b)
        if ("default" !== q && Object.prototype.hasOwnProperty.call(b, q)) {
          var s = l ? Object.getOwnPropertyDescriptor(b, q) : null;
          s && (s.get || s.set) ? Object.defineProperty(k, q, s) : (k[q] = b[q]);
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
  (e.videos = function (b, h, j) {
    var k = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    return function (l) {
      return (
        l(f(j, k)),
        n.default.fetchGet(
          b,
          h,
          function (q) {
            return l(c(q.data));
          },
          function (q) {
            l(c(q));
          }
        )
      );
    };
  }),
    (e.video = function (b, h, j) {
      return (
        arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        function (k) {
          return (
            k(p(j)),
            n.default.fetchGet(
              b,
              h,
              function (l) {
                return k(v(l.data));
              },
              function (l) {
                k(v(l));
              }
            )
          );
        }
      );
    });
  var f = function (b, h) {
      return {
        type: o.LOAD_VIDEOS_LIST,
        isLoading: b,
        isLoadMore: h,
      };
    },
    c = function (b) {
      return {
        type: o.GET_VIDEOS_LIST,
        videos: b,
      };
    },
    p = function (b) {
      return {
        type: o.LOAD_VIDEO_INFO,
        isVideoLoading: b,
      };
    },
    v = function (b) {
      return {
        type: o.GET_VIDEO_INFO,
        video: b,
      };
    };
}
