/*!
 * module 832
 * deps: [1,833,834]
 */
export default function __module_832__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t, u) {
  var o = {},
    c = (0, n.default)(u);
  return ('string' == typeof t ? [t] : t).forEach(function (t) {
    o[t] = t in c ? c[t] : (0, f.default)(t, c);
  }), o;
};
var n = t(r(d[1])),
  f = t(r(d[2]));

}
