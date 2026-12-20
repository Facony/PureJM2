/*!
 * module 1010
 * deps: [1,1000,1002]
 */
export default function __module_1010__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var u = t(r(d[1])),
  n = t(r(d[2])),
  f = u.default.raw(function (t) {
    return t.toString();
  }).withMaxLengthComputer((0, n.default)(10, !1)).withNegative('-');
e.default = f;
}
