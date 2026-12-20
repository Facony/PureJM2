/*!
 * module 781
 * deps: [1,155,156,157,159,162,58,2,746,782,783]
 */
export default function __module_781__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createOrReuseStyleNode = function (t, n) {
  (t = s.StyleSheet.flatten(t) || {}).transform && (t = (0, c.default)({}, t, {
    transform: (0, v.createOrReuseTransformNode)(t.transform, n && n._style.transform)
  }));
  var u = p(t);
  if (n && (0, _.default)(u, n._config)) return n;
  return new A(t, u);
}, e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  l = t(r(d[4])),
  o = t(r(d[5])),
  c = t(r(d[6])),
  s = r(d[7]),
  y = t(r(d[8])),
  v = r(d[9]),
  _ = t(r(d[10]));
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
function p(t) {
  var n = {};
  for (var u in t) {
    var f = t[u];
    f instanceof y.default && (n[u] = f.__nodeID);
  }
  return n;
}
var A = function (t) {
  (0, f.default)(_, t);
  var c,
    s,
    v = (c = _, s = h(), function () {
      var t,
        n = (0, o.default)(c);
      if (s) {
        var u = (0, o.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function _(t, u) {
    var f;
    return (0, n.default)(this, _), (f = v.call(this, {
      type: 'style',
      style: u
    }, Object.values(t)))._config = u, f._style = t, f;
  }
  return (0, u.default)(_, [{
    key: "toString",
    value: function () {
      return "AnimatedStyle, id: " + this.__nodeID;
    }
  }, {
    key: "_walkStyleAndGetAnimatedValues",
    value: function (t) {
      var n = {};
      for (var u in t) {
        var f = t[u];
        f instanceof y.default ? n[u] = f.__getValue() : f && !Array.isArray(f) && 'object' == typeof f && (n[u] = this._walkStyleAndGetAnimatedValues(f));
      }
      return n;
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      return this._walkStyleAndGetAnimatedValues(this._style);
    }
  }]), _;
}(y.default);
e.default = A;
}
