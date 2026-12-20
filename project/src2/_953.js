/*!
 * module 953
 * deps: [1,954,980]
 */
export default function __module_953__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n) {
  var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    f = new o.default(u);
  return new t.Parser(f, u).end(n), f.root;
};
var t = r(d[1]),
  o = n(r(d[2]));
}
