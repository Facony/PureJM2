/*!
 * module 768
 * deps: [1,155,156,157,159,162,227,744,746,745]
 */
export default function __module_768__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createAnimatedConcat = function () {
  for (var t = arguments.length, n = new Array(t), u = 0; u < t; u++) n[u] = arguments[u];
  return new h(n.map(s.adapt));
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  c = t(r(d[5])),
  l = t(r(d[6])),
  s = r(d[7]),
  p = t(r(d[8])),
  y = r(d[9]);
function v() {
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
  (0, o.default)(R, t);
  var s,
    h,
    _ = (s = R, h = v(), function () {
      var t,
        n = (0, c.default)(s);
      if (h) {
        var u = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function R(t) {
    var u;
    return (0, n.default)(this, R), (0, l.default)(t.every(function (t) {
      return t instanceof p.default || 'number' == typeof t || 'string' == typeof t;
    }), "Reanimated: Animated.concat node arguments should be of type AnimatedNode or String or Number. One or more of them are not of that type. Node: " + t), (u = _.call(this, {
      type: 'concat',
      input: t
    }, t))._input = t, u;
  }
  return (0, u.default)(R, [{
    key: "__onEvaluate",
    value: function () {
      return this._input.reduce(function (t, n) {
        return t + (0, y.val)(n);
      }, '');
    }
  }, {
    key: "toString",
    value: function () {
      return "AnimatedConcat, id: " + this.__nodeID;
    }
  }]), R;
}(p.default);

}
