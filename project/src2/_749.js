/*!
 * module 749
 * deps: [1,155,156,157,159,162,746,227,745,744]
 */
export default function __module_749__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createAnimatedSet = function (t, n) {
  return new y(t, (0, h.adapt)(n));
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  l = t(r(d[5])),
  c = t(r(d[6])),
  s = t(r(d[7])),
  v = r(d[8]),
  h = r(d[9]);
function _() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var y = function (t) {
  (0, o.default)(b, t);
  var h,
    y,
    p = (h = b, y = _(), function () {
      var t,
        n = (0, l.default)(h);
      if (y) {
        var u = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function b(t, u) {
    var o;
    return (0, n.default)(this, b), (0, s.default)(t instanceof c.default, "Reanimated: Animated.set first argument should be of type AnimatedNode but got " + t), (0, s.default)(u instanceof c.default, "Reanimated: Animated.set second argument should be of type AnimatedNode, String or Number but got " + u), o = p.call(this, {
      type: 'set',
      what: t,
      value: u
    }, [u]), (0, s.default)(!t._constant, 'Value to be set cannot be constant'), o._what = t, o._value = u, o;
  }
  return (0, u.default)(b, [{
    key: "toString",
    value: function () {
      return "AnimatedSet, id: " + this.__nodeID;
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      var t = (0, v.val)(this._value);
      return this._what.setValue(t), t;
    }
  }]), b;
}(c.default);

}
