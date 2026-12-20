/*!
 * module 842
 * deps: [1,481]
 */
export default function __module_842__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.fadeInRightBig = e.fadeInLeftBig = e.fadeInUpBig = e.fadeInDownBig = e.fadeInRight = e.fadeInLeft = e.fadeInUp = e.fadeInDown = e.fadeIn = void 0;
var n = t(r(d[1]));
function f(t, f) {
  return {
    from: (0, n.default)({
      opacity: 0
    }, t, f),
    to: (0, n.default)({
      opacity: 1
    }, t, 0)
  };
}
e.fadeIn = {
  from: {
    opacity: 0
  },
  to: {
    opacity: 1
  }
};
var I = f('translateY', -100);
e.fadeInDown = I;
var o = f('translateY', 100);
e.fadeInUp = o;
var l = f('translateX', -100);
e.fadeInLeft = l;
var v = f('translateX', 100);
e.fadeInRight = v;
var p = f('translateY', -500);
e.fadeInDownBig = p;
var s = f('translateY', 500);
e.fadeInUpBig = s;
var B = f('translateX', -500);
e.fadeInLeftBig = B;
var c = f('translateX', 500);
e.fadeInRightBig = c;
}
