/*!
 * module 2020
 * deps: [1,648,662]
 */
export default function __module_2020__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.buyTitle = e.setTitle = e.achievement = void 0);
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
  e.achievement = function (b, h, j) {
    return function (k) {
      return (
        k(f(j)),
        n.default.fetchGet(
          b,
          h,
          function (q) {
            return k(c(q.data));
          },
          function (q) {
            return k(c([]));
          }
        )
      );
    };
  };
  var f = function (b) {
      return {
        type: u.LOAD_ACHIEVEMENT_LIST,
        isLoading: b,
      };
    },
    c = function (b) {
      return {
        type: u.GET_ACHIEVEMENT_LIST,
        achievementList: b,
      };
    };
  e.setTitle = function (b, h, j) {
    return function (k) {
      return (
        k(l(j)),
        n.default.fetchPost(
          b,
          h,
          function (q) {
            return k(T(q));
          },
          function (q) {
            return k(T([]));
          }
        )
      );
    };
  };
  var l = function (b) {
      return {
        type: u.LOAD_SET_TITLE,
        isSetTitleLoading: b,
      };
    },
    T = function (b) {
      return {
        type: u.GET_SET_TITLE,
        setTitleInfo: b,
      };
    };
  e.buyTitle = function (b, h, j) {
    return function (k) {
      return (
        k(p(j)),
        n.default.fetchPost(
          b,
          h,
          function (q) {
            return k(y(q));
          },
          function (q) {
            return k(y([]));
          }
        )
      );
    };
  };
  var p = function (b) {
      return {
        type: u.LOAD_BUY_TITLE,
        isBuyTitleLoading: b,
      };
    },
    y = function (b) {
      return {
        type: u.GET_BUY_TITLE,
        buyTitleInfo: b,
      };
    };
}
