/*!
 * module 671
 * deps: [1,58,662]
 */
export default function __module_671__(g, r, i, a, m, e, d) {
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
      forumList: [],
      isLoading: true,
      isLoadMore: false,
      isRefreshing: false,
      isCommentResultLoading: false,
      commentResult: null,
      voteData: null,
      isVoteLoading: false,
    },
    f = function () {
      var b = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : s,
        c = arguments.length > 1 ? arguments[1] : void 0;
      switch (c.type) {
        case o.LOAD_FORUM_LIST:
          return n.default({}, b, {
            isLoading: c.isLoading,
            isLoadMore: c.isLoadMore,
            isRefreshing: c.isRefreshing,
          });
        case o.GET_FORUM_LIST:
          return n.default({}, b, {
            isLoading: false,
            isRefreshing: false,
            forumList: c.forumList,
          });
        case o.LOAD_COMMENT_DATA:
          return n.default({}, b, {
            isCommentResultLoading: c.isCommentResultLoading,
          });
        case o.GET_COMMENT_DATA:
          return n.default({}, b, {
            isCommentResultLoading: false,
            commentResult: c.commentResult,
          });
        case o.LOAD_FORUM_VOTE_DATA:
          return n.default({}, b, {
            isVoteLoading: c.isVoteLoading,
          });
        case o.GET_FORUM_VOTE_DATA:
          return n.default({}, b, {
            isVoteLoading: false,
            voteData: c.voteData,
          });
        default:
          return b;
      }
    };
  e.default = f;
}
