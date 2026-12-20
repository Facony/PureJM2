/*!
 * module 1001
 * deps: []
 */
export default function __module_1001__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = function t(f, n, o, u) {
  var v = f - Number(u);
  if (!(v < 0)) {
    if (v < o) return String.fromCharCode(n + v);
    var l = v % o;
    return t((v - l - o) / o + 1, n, o, u) + String.fromCharCode(n + l);
  }
};
e.default = t;
}
