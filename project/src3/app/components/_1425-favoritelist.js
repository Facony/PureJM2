/*!
 * module 1425
 * deps: [1,648,662]
 */
export default function __module_1425__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.like = e.addOrRemoveFavorite = e.favorite = void 0);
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
          var w = q ? Object.getOwnPropertyDescriptor(b, s) : null;
          w && (w.get || w.set) ? Object.defineProperty(k, s, w) : (k[s] = b[s]);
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
  e.favorite = function (b, h, j, k) {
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
            return q(c([]));
          }
        )
      );
    };
  };
  var f = function (b, h) {
      return {
        type: u.LOAD_FAVORITE_LIST,
        isLoading: b,
        isLoadMore: h,
      };
    },
    c = function (b) {
      return {
        type: u.GET_FAVORITE_LIST,
        favoriteList: b,
      };
    };
  e.addOrRemoveFavorite = function (b, h, j, k) {
    return function (q) {
      return (
        q(l(j)),
        n.default.fetchPost(
          b,
          h,
          function (s) {
            return q(p(s));
          },
          function (s) {
            return q(p([]));
          }
        )
      );
    };
  };
  var l = function (b) {
      return {
        type: u.LOAD_FAVORITE_ADD_REMOVE,
        isAddOrRemoveLoading: b,
      };
    },
    p = function (b) {
      return {
        type: u.GET_FAVORITE_ADD_REMOVE,
        addOrRemoveResult: b,
      };
    };
  e.like = function (b, h, j) {
    return function (k) {
      return (
        k(O(j)),
        n.default.fetchPost(
          b,
          h,
          function (q) {
            return k(v(q));
          },
          function (q) {
            return k(v([]));
          }
        )
      );
    };
  };
  var O = function (b) {
      return {
        type: u.LOAD_LIKE_DATA,
        isLikeLoading: b,
      };
    },
    v = function (b) {
      return {
        type: u.GET_LIKE_DATA,
        likeResult: b,
      };
    };
}
