/*!
 * module 755
 * deps: [1,459,155,156,157,159,162,227,2,745,744,756,746]
 */
export default function __module_755__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createAnimatedDebug = function (t, n) {
  return n;
};
t(r(d[1]));
var n = t(r(d[2])),
  u = t(r(d[3])),
  o = t(r(d[4])),
  f = t(r(d[5])),
  l = t(r(d[6])),
  c = t(r(d[7])),
  s = (r(d[8]), r(d[9])),
  v = (r(d[10]), r(d[11]), t(r(d[12])));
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
!function (t) {
  (0, o.default)(b, t);
  var h,
    _,
    p = (h = b, _ = y(), function () {
      var t,
        n = (0, l.default)(h);
      if (_) {
        var u = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function b(t, u) {
    var o;
    return (0, n.default)(this, b), (0, c.default)('string' == typeof t, "Reanimated: Animated.debug node first argument should be of type string but got " + t), (0, c.default)(u instanceof v.default, "Reanimated: Animated.debug node second argument should be of type AnimatedNode but got " + u), (o = p.call(this, {
      type: 'debug',
      message: t,
      value: u
    }, [u]))._message = t, o._value = u, o;
  }
  (0, u.default)(b, [{
    key: "toString",
    value: function () {
      return "AnimatedDebug, id: " + this.__nodeID;
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      var t = (0, s.val)(this._value);
      return console.log(this._message, t), t;
    }
  }]);
}(v.default);

}
