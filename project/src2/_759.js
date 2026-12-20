/*!
 * module 759
 * deps: [1,155,156,157,159,162,749,760,748,2,765,747,745]
 */
export default function __module_759__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  l = t(r(d[3])),
  f = t(r(d[4])),
  o = t(r(d[5])),
  c = r(d[6]),
  s = t(r(d[7])),
  h = t(r(d[8])),
  v = r(d[9]),
  p = r(d[10]),
  y = t(r(d[11])),
  _ = r(d[12]);
function O() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var P = function (t) {
  (0, l.default)(S, t);
  var h,
    P,
    R = (h = S, P = O(), function () {
      var t,
        n = (0, o.default)(h);
      if (P) {
        var u = (0, o.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function S() {
    return (0, n.default)(this, S), R.apply(this, arguments);
  }
  return (0, u.default)(S, [{
    key: "setValue",
    value: function (t) {
      this.__detachAnimation(this._animation), 'web' === v.Platform.OS || 'windows' === v.Platform.OS || 'macos' === v.Platform.OS ? this._updateValue((0, _.val)(t)) : y.default.setValue && 'number' == typeof t ? y.default.setValue(this.__nodeID, t) : (0, p.evaluateOnce)((0, c.createAnimatedSet)(this, t), this);
    }
  }, {
    key: "toString",
    value: function () {
      return "AnimatedValue, id: " + this.__nodeID;
    }
  }, {
    key: "interpolate",
    value: function (t) {
      return (0, s.default)(this, t);
    }
  }]), S;
}(h.default);
e.default = P;
}
