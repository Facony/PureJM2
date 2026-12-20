/*!
 * module 1443
 * deps: [1,58,481,1433]
 */
export default function __module_1443__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createVariations = function (t, n, f, l) {
  return c.default.reduce(n, function (n, c) {
    var v = c ? t + "-" + c : t,
      h = c ? "" + f + o(c) : f;
    return n[v] = (0, u.default)({}, h, l), n;
  }, {});
}, e.createSharedStyle = function (t) {
  var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  return c.default.reduce(t, function (t, c) {
    return t[c] = (0, n.default)({}, u, o[c]), t;
  }, {});
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  c = t(r(d[3]));
function o(t) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}
}
