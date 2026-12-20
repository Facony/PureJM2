/*!
 * module 1440
 * deps: [1,1433,1441]
 */
export default function __module_1440__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.resolveComponentStyle = function (t) {
  var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    f = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    u = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
    l = (arguments.length > 4 && arguments[4], (0, n.default)(f, u[t]));
  o.forEach(function (t, o) {
    l = (0, n.default)(l, f["" + t]);
  }), o.forEach(function (o, f) {
    l = (0, n.default)(l, u["" + t + o]);
  });
  var c = (0, n.default)(l, u[t]);
  return o.forEach(function (t, o) {
    c = (0, n.default)(c, l["" + t]);
  }), o.forEach(function (o, f) {
    c = (0, n.default)(c, u["" + t + o]);
  }), c;
};
t(r(d[1]));
var n = t(r(d[2]));
}
