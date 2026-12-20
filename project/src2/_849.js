/*!
 * module 849
 * deps: [1,481,2]
 */
export default function __module_849__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.zoomOutRight = e.zoomOutLeft = e.zoomOutUp = e.zoomOutDown = e.zoomOut = void 0;
var o = t(r(d[1])),
  u = r(d[2]);
function c(t, c) {
  var l = Math.min(1, Math.max(-1, c));
  return {
    easing: u.Easing.bezier(.175, .885, .32, 1),
    0: (0, o.default)({
      opacity: 1,
      scale: 1
    }, t, 0),
    .4: (0, o.default)({
      opacity: 1,
      scale: .457
    }, t, c),
    1: (0, o.default)({
      opacity: 0,
      scale: .1
    }, t, -1e3 * l)
  };
}
e.zoomOut = {
  from: {
    opacity: 1,
    scale: 1
  },
  .5: {
    opacity: 1,
    scale: .3
  },
  to: {
    opacity: 0,
    scale: 0
  }
};
var l = c('translateY', 60);
e.zoomOutDown = l;
var n = c('translateY', -60);
e.zoomOutUp = n;
var s = c('translateX', 10);
e.zoomOutLeft = s;
var z = c('translateX', -10);
e.zoomOutRight = z;
}
