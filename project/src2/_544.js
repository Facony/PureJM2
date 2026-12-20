/*!
 * module 544
 * deps: [545,540]
 */
export default function __module_544__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.validateCompound = e.validateStruct = e.default = void 0;
var t = r(d[0]),
  n = r(d[1]),
  o = (0, t.superstruct)({
    types: {
      shortDate: function (t) {
        return 'string' == typeof t && !!t.match(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });
e.default = o;
e.validateStruct = function () {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    n = arguments.length > 1 ? arguments[1] : void 0,
    o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : '';
  try {
    return n(t);
  } catch (t) {
    var u = t.path,
      s = t.reason,
      l = u[0];
    if (void 0 === s) throw new Error(o + " unknown property '" + l + "'.");
    throw t.message = o + " " + t.message, t;
  }
};
e.validateCompound = function () {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    o = arguments.length > 1 ? arguments[1] : void 0,
    u = arguments.length > 2 ? arguments[2] : void 0,
    s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : '';
  if ((0, n.isUndefined)(t[o]) && !(0, n.isUndefined)(t[u]) || !(0, n.isUndefined)(t[o]) && (0, n.isUndefined)(t[u])) throw new Error(s + " if you supply the '" + o + "' parameter, you must also supply the '" + u + "' parameter.");
};
}
