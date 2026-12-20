/*!
 * module 750
 * deps: [1,155,156,157,159,162,746,751,752,227]
 */
export default function __module_750__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createAnimatedStartClock = function (t) {
  return new k(t);
};
var n = t(r(d[1])),
  c = t(r(d[2])),
  o = t(r(d[3])),
  u = t(r(d[4])),
  l = t(r(d[5])),
  f = t(r(d[6])),
  s = t(r(d[7])),
  v = r(d[8]),
  y = t(r(d[9]));
function h() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var k = function (t) {
  (0, o.default)(p, t);
  var f,
    k,
    _ = (f = p, k = h(), function () {
      var t,
        n = (0, l.default)(f);
      if (k) {
        var c = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, c);
      } else t = n.apply(this, arguments);
      return (0, u.default)(this, t);
    });
  function p(t) {
    var c;
    return (0, n.default)(this, p), (0, y.default)(t instanceof s.default || t instanceof v.AnimatedParam, "Reanimated: Animated.startClock argument should be of type AnimatedClock but got " + t), (c = _.call(this, {
      type: 'clockStart',
      clock: t
    }))._clockNode = t, c;
  }
  return (0, c.default)(p, [{
    key: "toString",
    value: function () {
      return "AnimatedStartClock, id: " + this.__nodeID;
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      return this._clockNode.start(), 0;
    }
  }]), p;
}(f.default);

}
