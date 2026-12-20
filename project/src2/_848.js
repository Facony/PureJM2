/*!
 * module 848
 * deps: [1,481,2]
 */
export default function __module_848__(g,r,i,a,m,e,d) {
var o = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.zoomInRight = e.zoomInLeft = e.zoomInUp = e.zoomInDown = e.zoomIn = void 0;
var t = o(r(d[1])),
  n = r(d[2]);
function l(o, l) {
  var c = Math.min(1, Math.max(-1, l));
  return {
    easing: n.Easing.bezier(.175, .885, .32, 1),
    0: (0, t.default)({
      opacity: 0,
      scale: .1
    }, o, -1e3 * c),
    .6: (0, t.default)({
      opacity: 1,
      scale: .457
    }, o, l),
    1: (0, t.default)({
      scale: 1
    }, o, 0)
  };
}
e.zoomIn = {
  from: {
    opacity: 0,
    scale: .3
  },
  .5: {
    opacity: 1
  },
  to: {
    opacity: 1,
    scale: 1
  }
};
var c = l('translateY', 60);
e.zoomInDown = c;
var s = l('translateY', -60);
e.zoomInUp = s;
var z = l('translateX', 10);
e.zoomInLeft = z;
var I = l('translateX', -10);
e.zoomInRight = I;
}
