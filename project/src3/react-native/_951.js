/*!
 * module 951
 * deps: [1,862,872]
 */
export default function __module_951__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.TEmptyCtor = e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = function (t) {
    this.initialize(t);
  };
e.TEmptyCtor = u, (u.prototype = new o.default('empty', 'TEmpty')).matchContentModel = function (t) {
  return t === n.default.none;
};
var f = u;
e.default = f;
}
