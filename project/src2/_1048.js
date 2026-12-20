/*!
 * module 1048
 * deps: [1,1049]
 */
export default function __module_1048__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t, f) {
  try {
    return f ? (0, u.default)(t).absoluteTo((0, u.default)(f)).href() : (0, u.default)(t).href();
  } catch (u) {
    return t;
  }
};
var u = t(r(d[1]));

}
