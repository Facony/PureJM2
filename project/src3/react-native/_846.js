/*!
 * module 846
 * deps: [1,481]
 */
export default function __module_846__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.slideInRight = e.slideInLeft = e.slideInUp = e.slideInDown = void 0;
var t = n(r(d[1]));
function l(n, l) {
  return {
    from: (0, t.default)({}, n, l),
    to: (0, t.default)({}, n, 0)
  };
}
var s = l('translateY', -100);
e.slideInDown = s;
var o = l('translateY', 100);
e.slideInUp = o;
var f = l('translateX', -100);
e.slideInLeft = f;
var v = l('translateX', 100);
e.slideInRight = v;
}
