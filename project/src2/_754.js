/*!
 * module 754
 * deps: [1,155,156,157,159,162,746]
 */
export default function __module_754__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createAnimatedClockTest = function (t) {
  return new s(t);
};
var n = t(r(d[1])),
  c = t(r(d[2])),
  u = t(r(d[3])),
  o = t(r(d[4])),
  l = t(r(d[5]));
function f() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var s = function (t) {
  (0, u.default)(_, t);
  var s,
    v,
    y = (s = _, v = f(), function () {
      var t,
        n = (0, l.default)(s);
      if (v) {
        var c = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, c);
      } else t = n.apply(this, arguments);
      return (0, o.default)(this, t);
    });
  function _(t) {
    var c;
    return (0, n.default)(this, _), (c = y.call(this, {
      type: 'clockTest',
      clock: t
    }))._clockNode = t, c;
  }
  return (0, c.default)(_, [{
    key: "toString",
    value: function () {
      return "AnimatedClockTest, id: " + this.__nodeID;
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      return this._clockNode.isStarted() ? 1 : 0;
    }
  }]), _;
}(t(r(d[6])).default);

}
