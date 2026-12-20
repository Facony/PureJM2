/*!
 * module 744
 * deps: [1,155,156,157,159,162,227,745,746,748]
 */
export default function __module_744__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createAnimatedBlock = function (t) {
  return k(t);
}, e.adapt = k;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  c = t(r(d[5])),
  l = t(r(d[6])),
  s = r(d[7]),
  v = t(r(d[8])),
  y = t(r(d[9]));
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
var h = function (t) {
  (0, o.default)(k, t);
  var y,
    h,
    p = (y = k, h = _(), function () {
      var t,
        n = (0, c.default)(y);
      if (h) {
        var u = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function k(t) {
    var u;
    return (0, n.default)(this, k), (0, l.default)(t.every(function (t) {
      return t instanceof v.default;
    }), "Reanimated: Animated.block node argument should be an array with elements of type AnimatedNode. One or more of them are not AnimatedNodes"), (u = p.call(this, {
      type: 'block',
      block: t
    }, t))._array = t, u;
  }
  return (0, u.default)(k, [{
    key: "toString",
    value: function () {
      return "AnimatedBlock, id: " + this.__nodeID;
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      var t;
      return this._array.forEach(function (n) {
        t = (0, s.val)(n);
      }), t;
    }
  }]), k;
}(v.default);
function p(t) {
  return 'object' == typeof t && null != t && t.__isProxy ? (t.__val || (t.__val = new y.default(0)), t.__val) : t instanceof v.default ? t : y.default.valueForConstant(t);
}
function k(t) {
  return Array.isArray(t) ? new h(t.map(function (t) {
    return k(t);
  })) : p(t);
}

}
