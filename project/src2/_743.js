/*!
 * module 743
 * deps: [1,155,156,157,159,162,227,744,745,746]
 */
export default function __module_743__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createAnimatedCond = function (t, n, o) {
  return new p((0, s.adapt)(t), (0, s.adapt)(n), void 0 === o ? void 0 : (0, s.adapt)(o));
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5])),
  f = t(r(d[6])),
  s = r(d[7]),
  v = r(d[8]),
  h = t(r(d[9]));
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
var p = function (t) {
  (0, u.default)(k, t);
  var s,
    p,
    y = (s = k, p = _(), function () {
      var t,
        n = (0, c.default)(s);
      if (p) {
        var o = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function k(t, o, u) {
    var l;
    return (0, n.default)(this, k), (0, f.default)(t instanceof h.default, "Reanimated: Animated.cond node first argument should be of type AnimatedNode but got " + t), (0, f.default)(o instanceof h.default, "Reanimated: Animated.cond node second argument should be of type AnimatedNode but got " + o), (0, f.default)(u instanceof h.default || void 0 === u, "Reanimated: Animated.cond node third argument should be of type AnimatedNode or should be undefined but got " + u), (l = y.call(this, {
      type: 'cond',
      cond: t,
      ifBlock: o,
      elseBlock: u
    }, [t, o, u]))._condition = t, l._ifBlock = o, l._elseBlock = u, l;
  }
  return (0, o.default)(k, [{
    key: "toString",
    value: function () {
      return "AnimatedCond, id: " + this.__nodeID;
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      return (0, v.val)(this._condition) ? (0, v.val)(this._ifBlock) : void 0 !== this._elseBlock ? (0, v.val)(this._elseBlock) : void 0;
    }
  }]), k;
}(h.default);
}
