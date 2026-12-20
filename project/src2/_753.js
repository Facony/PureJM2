/*!
 * module 753
 * deps: [1,155,156,157,159,162,746,751,752,227]
 */
export default function __module_753__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createAnimatedStopClock = function (t) {
  return new h(t);
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  c = t(r(d[3])),
  u = t(r(d[4])),
  l = t(r(d[5])),
  f = t(r(d[6])),
  s = t(r(d[7])),
  p = r(d[8]),
  v = t(r(d[9]));
function y() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var h = function (t) {
  (0, c.default)(_, t);
  var f,
    h,
    k = (f = _, h = y(), function () {
      var t,
        n = (0, l.default)(f);
      if (h) {
        var o = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, u.default)(this, t);
    });
  function _(t) {
    var o;
    return (0, n.default)(this, _), (0, v.default)(t instanceof s.default || t instanceof p.AnimatedParam, "Reanimated: Animated.stopClock argument should be of type AnimatedClock but got " + t), (o = k.call(this, {
      type: 'clockStop',
      clock: t
    }))._clockNode = t, o;
  }
  return (0, o.default)(_, [{
    key: "toString",
    value: function () {
      return "AnimatedStopClock, id: " + this.__nodeID;
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      return this._clockNode.stop(), 0;
    }
  }]), _;
}(f.default);

}
