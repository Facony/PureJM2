/*!
 * module 756
 * deps: [1,155,156,556,157,159,162,227,757,745,746]
 */
export default function __module_756__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createAnimatedCall = function (t, n) {
  return new k(t, n);
};
var n = t(r(d[1])),
  l = t(r(d[2])),
  u = t(r(d[3])),
  o = t(r(d[4])),
  c = t(r(d[5])),
  f = t(r(d[6])),
  s = t(r(d[7])),
  _ = t(r(d[8])),
  h = r(d[9]),
  v = t(r(d[10]));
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
var p = new Map();
function R(t) {
  var n = p.get(t.id);
  n && n._callback(t.args);
}
var k = function (t) {
  (0, o.default)(C, t);
  var k,
    A,
    b = (k = C, A = y(), function () {
      var t,
        n = (0, f.default)(k);
      if (A) {
        var l = (0, f.default)(this).constructor;
        t = Reflect.construct(n, arguments, l);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function C(t, l) {
    var u;
    return (0, n.default)(this, C), (0, s.default)(t.every(function (t) {
      return t instanceof v.default;
    }), "Reanimated: Animated.call node args should be an array with elements of type AnimatedNode. One or more of them are not AnimatedNodes"), (u = b.call(this, {
      type: 'call',
      input: t
    }, t))._callback = l, u._args = t, u;
  }
  return (0, l.default)(C, [{
    key: "toString",
    value: function () {
      return "AnimatedCall, id: " + this.__nodeID;
    }
  }, {
    key: "__attach",
    value: function () {
      (0, u.default)((0, f.default)(C.prototype), "__attach", this).call(this), p.set(this.__nodeID, this), 1 === p.size && _.default.addListener('onReanimatedCall', R);
    }
  }, {
    key: "__detach",
    value: function () {
      p.delete(this.__nodeID), 0 === p.size && _.default.removeAllListeners('onReanimatedCall'), (0, u.default)((0, f.default)(C.prototype), "__detach", this).call(this);
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      return this._callback(this._args.map(h.val)), 0;
    }
  }]), C;
}(v.default);

}
