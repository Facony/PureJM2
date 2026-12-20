/*!
 * module 1510
 * deps: [1433,2]
 */
export default function __module_1510__(g,r,i,a,m,e,d) {
'use_strict';

var t,
  l = r(d[0]),
  f = (t = l) && t.__esModule ? t : {
    default: t
  },
  u = r(d[1]);
m.exports = function (t, l) {
  var n = {},
    s = f.default.clone(t);
  delete s.children;
  var y = t.style;
  if (delete s.style, t ? f.default.assign(n, l, t) : n = l, y) {
    var o = {};
    n.style = {}, Array.isArray(y) ? f.default.forEach(y, function (t) {
      'number' == typeof t ? f.default.merge(o, u.StyleSheet.flatten(t)) : f.default.merge(o, t);
    }) : o = 'number' == typeof y ? u.StyleSheet.flatten(y) : y, f.default.merge(n.style, l.style, o);
  }
  return n;
};

}
