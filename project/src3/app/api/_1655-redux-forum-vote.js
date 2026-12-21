/*!
 * module 1655
 * deps: [1,648,662]
 */
export default function __module_1655__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.vote = e.comment = e.forum = void 0);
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
  (e.forum = function (b, h, j, k) {
    return function (q) {
      return (
        q(p(j, k)),
        n.default.fetchGet(
          b,
          h,
          function (s) {
            return q(O(s.data));
          },
          function (s) {
            return q(O([]));
          }
        )
      );
    };
  }),
    (e.comment = function (b, h, j) {
      return function (k) {
        return (
          k(_(j)),
          n.default.fetchPost(
            b,
            h,
            function (q) {
              return k(l(q));
            },
            function (q) {
              return k(l([]));
            }
          )
        );
      };
    }),
    (e.vote = function (b, h, j) {
      return function (k) {
        return (
          k(f(j)),
          n.default.fetchPost(
            b,
            h,
            function (q) {
              return k(c(q));
            },
            function (q) {
              return k(c([]));
            }
          )
        );
      };
    });
  var f = function (b) {
      return {
        type: u.LOAD_FORUM_VOTE_DATA,
        isVoteLoading: b,
      };
    },
    c = function (b) {
      return {
        type: u.GET_FORUM_VOTE_DATA,
        voteData: b,
      };
    },
    p = function (b, h) {
      return {
        type: u.LOAD_FORUM_LIST,
        isLoading: b,
        isLoadMore: h,
      };
    },
    O = function (b) {
      return {
        type: u.GET_FORUM_LIST,
        forumList: b,
      };
    },
    _ = function (b) {
      return {
        type: u.LOAD_COMMENT_DATA,
        isCommentResultLoading: b,
      };
    },
    l = function (b) {
      return {
        type: u.GET_COMMENT_DATA,
        commentResult: b,
      };
    };
}
