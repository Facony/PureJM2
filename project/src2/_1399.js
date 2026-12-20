/*!
 * module 1399
 * deps: [1,1400,859]
 */
export default function __module_1399__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function t(o, c) {
  var l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
  var v = '';
  if ((0, u.isDomElement)(o)) {
    var s = o.children.reduce(function (n, u) {
      var f = t(u, c, l + 1);
      return "" + n + f;
    }, '');
    v = "" + f(o.tagName, o.attribs) + s + "</" + o.tagName + ">";
  } else if ((0, u.isDomText)(o)) {
    var h = (0, n.default)(o.data);
    v = h;
  }
  'function' == typeof c && c(o, l, v);
  return v;
};
var n = t(r(d[1])),
  u = r(d[2]);
function f(t, u) {
  var f = [];
  return Object.keys(u).forEach(function (t) {
    f.push(t + "=\"" + (0, n.default)("" + u[t]) + "\"");
  }), "<" + t + (f.length ? ' ' : '') + f.join(' ') + ">";
}
}
