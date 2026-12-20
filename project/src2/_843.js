/*!
 * module 843
 * deps: [1,481]
 */
export default function __module_843__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.fadeOutRightBig = e.fadeOutLeftBig = e.fadeOutUpBig = e.fadeOutDownBig = e.fadeOutRight = e.fadeOutLeft = e.fadeOutUp = e.fadeOutDown = e.fadeOut = void 0;
var f = t(r(d[1]));
function u(t, u) {
  return {
    from: (0, f.default)({
      opacity: 1
    }, t, 0),
    to: (0, f.default)({
      opacity: 0
    }, t, u)
  };
}
e.fadeOut = {
  from: {
    opacity: 1
  },
  to: {
    opacity: 0
  }
};
var O = u('translateY', 100);
e.fadeOutDown = O;
var n = u('translateY', -100);
e.fadeOutUp = n;
var o = u('translateX', -100);
e.fadeOutLeft = o;
var l = u('translateX', 100);
e.fadeOutRight = l;
var v = u('translateY', 500);
e.fadeOutDownBig = v;
var p = u('translateY', -500);
e.fadeOutUpBig = p;
var s = u('translateX', -500);
e.fadeOutLeftBig = s;
var B = u('translateX', 500);
e.fadeOutRightBig = B;
}
