/*!
 * module 731
 * deps: [1,648,662]
 */
export default function __module_731__(g, r, i, a, m, e, d) {
  var n = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.moveFolder =
      e.deleteFolder =
      e.editFolder =
      e.addFolder =
      e.setMemberInfo =
      e.login =
        void 0);
  var t = n(r(d[1])),
    o = (function (b, h) {
      if (!h && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var j = u(h);
      if (j && j.has(b)) return j.get(b);
      var k = {},
        q = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var v in b)
        if ("default" !== v && Object.prototype.hasOwnProperty.call(b, v)) {
          var w = q ? Object.getOwnPropertyDescriptor(b, v) : null;
          w && (w.get || w.set) ? Object.defineProperty(k, v, w) : (k[v] = b[v]);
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
  (e.login = function (b, h, j) {
    return function (k) {
      return (
        k(f(j)),
        new Promise(function (q, v) {
          t.default.fetchPost(
            b,
            h,
            function (w) {
              k(c(w)), q(w);
            },
            function (w) {
              k(c([])), v(w);
            }
          );
        })
      );
    };
  }),
    (e.setMemberInfo = function (b) {
      return function (h) {
        return (
          h(f(true)),
          setTimeout(function () {
            return h(c(b));
          }, 500)
        );
      };
    });
  var f = function (b) {
      return {
        type: o.LOAD_MEMBER_INFO,
        isLoading: b,
      };
    },
    c = function (b) {
      return {
        type: o.GET_MEMBER_INFO,
        memberInfo: b,
      };
    };
  e.addFolder = function (b, h, j) {
    return function (k) {
      return (
        k(l(j)),
        t.default.fetchPost(
          b,
          h,
          function (q) {
            return k(E(q));
          },
          function (q) {
            return k(E([]));
          }
        )
      );
    };
  };
  var l = function (b) {
      return {
        type: o.LOAD_ADD_FOLDER,
        isAddFolderLoading: b,
      };
    },
    E = function (b) {
      return {
        type: o.GET_ADD_FOLDER,
        addFolderInfo: b,
      };
    };
  e.editFolder = function (b, h, j) {
    return function (k) {
      return (
        k(p(j)),
        t.default.fetchPost(
          b,
          h,
          function (q) {
            return k(F(q));
          },
          function (q) {
            return k(F([]));
          }
        )
      );
    };
  };
  var p = function (b) {
      return {
        type: o.LOAD_EDIT_FOLDER,
        isEditFolderLoading: b,
      };
    },
    F = function (b) {
      return {
        type: o.GET_EDIT_FOLDER,
        editFolderInfo: b,
      };
    };
  e.deleteFolder = function (b, h, j) {
    return function (k) {
      return (
        k(O(j)),
        t.default.fetchPost(
          b,
          h,
          function (q) {
            return k(_(q));
          },
          function (q) {
            return k(_([]));
          }
        )
      );
    };
  };
  var O = function (b) {
      return {
        type: o.LOAD_DELETE_FOLDER,
        isDeleteFolderLoading: b,
      };
    },
    _ = function (b) {
      return {
        type: o.GET_DELETE_FOLDER,
        deleteFolderInfo: b,
      };
    };
  e.moveFolder = function (b, h, j) {
    return function (k) {
      return (
        k(D(j)),
        t.default.fetchPost(
          b,
          h,
          function (q) {
            return k(s(q));
          },
          function (q) {
            return k(s([]));
          }
        )
      );
    };
  };
  var D = function (b) {
      return {
        type: o.LOAD_MOVE_FOLDER,
        isMoveFolderLoading: b,
      };
    },
    s = function (b) {
      return {
        type: o.GET_MOVE_FOLDER,
        moveFolderInfo: b,
      };
    };
}
