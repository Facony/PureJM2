/*!
 * module 1691
 * deps: [1,58,155,156,157,159,162,55,1669,1692,1676,1666,1681]
 */
export default function __module_1691__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  c = t(r(d[5])),
  l = t(r(d[6])),
  p = t(r(d[7])),
  s = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = P(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var l = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      l && (l.get || l.set) ? Object.defineProperty(o, c, l) : o[c] = t[c];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[8])),
  v = r(d[9]),
  y = t(r(d[10])),
  h = t(r(d[11])),
  O = r(d[12]);
function P(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (P = function (t) {
    return t ? u : n;
  })(t);
}
function b() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var j = function (t) {
  (0, f.default)(M, t);
  var h,
    P,
    j = (h = M, P = b(), function () {
      var t,
        n = (0, l.default)(h);
      if (P) {
        var u = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function M() {
    var t;
    (0, u.default)(this, M);
    for (var n = arguments.length, o = new Array(n), f = 0; f < n; f++) o[f] = arguments[f];
    return (t = j.call.apply(j, [this].concat(o))).setNativeProps = function (n) {
      var u = !n.matrix && (0, y.default)(n);
      u && (n.matrix = u), t.root && t.root.setNativeProps(n);
    }, t;
  }
  return (0, o.default)(M, [{
    key: "render",
    value: function () {
      var t = this.props,
        u = (0, s.propsAndStyles)(t),
        o = (0, s.default)(u, this),
        f = (0, v.extractFont)(u);
      return w(f) && (o.font = f), p.default.createElement(O.RNSVGGroup, (0, n.default)({
        ref: this.refMethod
      }, o), t.children);
    }
  }]), M;
}(h.default);
e.default = j, j.displayName = 'G';
var w = function (t) {
  for (var n in t) return !0;
  return !1;
};
}
