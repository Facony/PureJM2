/*!
 * module 675
 * deps: [1,58,662]
 */
export default function __module_675__(g, r, i, a, m, e, d) {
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
      var h = u(c);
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
  function u(b) {
    if ("function" != typeof WeakMap) return null;
    var c = new WeakMap(),
      h = new WeakMap();
    return (u = function (j) {
      return j ? h : c;
    })(b);
  }
  var s = {
      videos: [],
      isLoading: false,
      isLoadMore: false,
      video: {},
      isVideoLoading: false,
    },
    f = function () {
      var b = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : s,
        c = arguments.length > 1 ? arguments[1] : void 0;
      switch (c.type) {
        case n.LOAD_VIDEOS_LIST:
          return o.default({}, b, {
            isLoading: c.isLoading,
            isLoadMore: c.isLoadMore,
          });
        case n.GET_VIDEOS_LIST:
          var h = c.videos,
            j = o.default({}, b.videos);
          return (
            b.isLoadMore ? (j.list = j.list.concat(h.list)) : (j = h),
            o.default({}, b, {
              isLoading: false,
              videos: j,
            })
          );
        case n.LOAD_VIDEO_INFO:
          return o.default({}, b, {
            isVideoLoading: c.isVideoLoading,
          });
        case n.GET_VIDEO_INFO:
          return o.default({}, b, {
            isVideoLoading: false,
            video: c.video,
          });
        default:
          return b;
      }
    };
  e.default = f;
}
