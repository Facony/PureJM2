/*!
 * module 765
 * deps: [1,748,749,756,766,743]
 */
export default function __module_765__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.evaluateOnce = function (t) {
  var v = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    h = arguments.length > 2 ? arguments[2] : void 0;
  Array.isArray(v) || (v = [v]);
  for (var f = new n.default(0), u = (0, o.createAnimatedCond)(f, 0, (0, _.createAnimatedCall)([t, (0, l.createAnimatedSet)(f, 1)], function () {
      h && h();
      for (var t = 0; t < v.length; t++) v[t].__removeChild(A), A.__detach();
    })), A = (0, c.createAnimatedAlways)(u), y = 0; y < v.length; y++) v[y].__addChild(A), A.__attach();
};
var n = t(r(d[1])),
  l = r(d[2]),
  _ = r(d[3]),
  c = r(d[4]),
  o = r(d[5]);
}
