/*!
 * module 847
 * deps: [1,481]
 */
export default function __module_847__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.slideOutRight = e.slideOutLeft = e.slideOutUp = e.slideOutDown = void 0;
var l = t(r(d[1]));
function u(t, u) {
  return {
    from: (0, l.default)({}, t, 0),
    to: (0, l.default)({}, t, u)
  };
}
var s = u('translateY', 100);
e.slideOutDown = s;
var n = u('translateY', -100);
e.slideOutUp = n;
var o = u('translateX', -100);
e.slideOutLeft = o;
var O = u('translateX', 100);
e.slideOutRight = O;
}
