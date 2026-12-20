/*!
 * module 1937
 * deps: [1,69]
 */
export default function __module_1937__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ImageSourceType = void 0;
var u = t(r(d[1])),
  f = u.default.oneOfType([u.default.shape({
    uri: u.default.string,
    headers: u.default.objectOf(u.default.string)
  }), u.default.number, u.default.string, u.default.arrayOf(u.default.shape({
    uri: u.default.string,
    width: u.default.number,
    height: u.default.number,
    headers: u.default.objectOf(u.default.string)
  }))]);
e.ImageSourceType = f;
}
