/*!
 * module 665
 * deps: [1,58,662]
 */
export default function __module_665__(g, r, i, a, m, e, d) {
  var o = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = o(r(d[1])),
    t = (function (b, c) {
      if (!c && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var h = l(c);
      if (h && h.has(b)) return h.get(b);
      var j = {},
        k = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var p in b)
        if ("default" !== p && Object.prototype.hasOwnProperty.call(b, p)) {
          var q = k ? Object.getOwnPropertyDescriptor(b, p) : null;
          q && (q.get || q.set) ? Object.defineProperty(j, p, q) : (j[p] = b[p]);
        }
      (j.default = b), h && h.set(b, j);
      return j;
    })(r(d[2]));
  function l(b) {
    if ("function" != typeof WeakMap) return null;
    var c = new WeakMap(),
      h = new WeakMap();
    return (l = function (j) {
      return j ? h : c;
    })(b);
  }
  var f = {
      memberInfo: {},
      isLoading: false,
      isLogin: false,
      addFolderInfo: [],
      editFolderInfo: [],
      deleteFolderInfo: [],
      moveFolderInfo: [],
      isAddFolderLoading: false,
      isEditFolderLoading: false,
      isDeleteFolderLoading: false,
      isMoveFolderLoading: false,
    },
    u = function () {
      var b = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : f,
        c = arguments.length > 1 ? arguments[1] : void 0;
      switch (c.type) {
        case t.LOAD_MEMBER_INFO:
          return n.default({}, b, {
            isLoading: c.isLoading,
          });
        case t.GET_MEMBER_INFO:
          return n.default({}, b, {
            isLoading: false,
            memberInfo:
              200 !== c.memberInfo.code
                ? {
                    errorMsg: c.memberInfo.errorMsg,
                  }
                : c.memberInfo.data,
            isLogin: 200 === c.memberInfo.code,
          });
        case t.LOAD_ADD_FOLDER:
          return n.default({}, b, {
            isAddFolderLoading: c.isAddFolderLoading,
          });
        case t.GET_ADD_FOLDER:
          return n.default({}, b, {
            isAddFolderLoading: false,
            addFolderInfo: c.addFolderInfo,
          });
        case t.LOAD_EDIT_FOLDER:
          return n.default({}, b, {
            isEditFolderLoading: c.isEditFolderLoading,
          });
        case t.GET_EDIT_FOLDER:
          return n.default({}, b, {
            isEditFolderLoading: false,
            editFolderInfo: c.editFolderInfo,
          });
        case t.LOAD_DELETE_FOLDER:
          return n.default({}, b, {
            isDeleteFolderLoading: c.isDeleteFolderLoading,
          });
        case t.GET_DELETE_FOLDER:
          return n.default({}, b, {
            isDeleteFolderLoading: false,
            deleteFolderInfo: c.deleteFolderInfo,
          });
        case t.LOAD_MOVE_FOLDER:
          return n.default({}, b, {
            isMoveFolderLoading: c.isMoveFolderLoading,
          });
        case t.GET_MOVE_FOLDER:
          return n.default({}, b, {
            isMoveFolderLoading: false,
            moveFolderInfo: c.moveFolderInfo,
          });
        default:
          return b;
      }
    };
  e.default = u;
}
