/*!
 * module 766
 * deps: [1,155,156,157,159,162,746,227,745]
 */
export default function __module_766__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createAnimatedAlways = function (t) {
  return new v(t);
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  l = t(r(d[5])),
  c = t(r(d[6])),
  s = t(r(d[7])),
  y = r(d[8]);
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
var v = function (t) {
  (0, o.default)(w, t);
  var v,
    _,
    p = (v = w, _ = h(), function () {
      var t,
        n = (0, l.default)(v);
      if (_) {
        var u = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function w(t) {
    var u;
    return (0, n.default)(this, w), (0, s.default)(t instanceof c.default, "Reanimated: Animated.always node argument should be of type AnimatedNode but got " + t), (u = p.call(this, {
      type: 'always',
      what: t
    }, [t]))._what = t, u;
  }
  return (0, u.default)(w, [{
    key: "toString",
    value: function () {
      return "AnimatedAlways, id: " + this.__nodeID;
    }
  }, {
    key: "update",
    value: function () {
      this.__getValue();
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      return (0, y.val)(this._what), 0;
    }
  }]), w;
}(c.default);

}
