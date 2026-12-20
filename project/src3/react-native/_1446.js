/*!
 * module 1446
 * deps: [1,55,2,1433]
 */
export default function __module_1446__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
t(r(d[1]));
var l = r(d[2]),
  f = t(r(d[3]));
var u = function (t, u) {
  var n = {};
  delete (t = f.default.clone(t)).children;
  var y = t.style;
  if (delete t.style, t ? f.default.merge(n, u, t) : n = u, y) {
    var o = {};
    n.style = {}, Array.isArray(y) ? f.default.forEach(y, function (t) {
      "number" == typeof t ? f.default.merge(o, l.StyleSheet.flatten(t)) : f.default.merge(o, t);
    }) : o = "number" == typeof y ? l.StyleSheet.flatten(y) : y, f.default.merge(n.style, u.style, o);
  }
  return n;
};
e.default = u;
}
