/*!
 * module 1693
 * deps: [1,58,155,156,157,159,162,55,1692,1669,1676,1680,1666,1694,1681]
 */
export default function __module_1693__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  o = t(r(d[4])),
  l = t(r(d[5])),
  c = t(r(d[6])),
  p = t(r(d[7])),
  s = t(r(d[8])),
  v = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = b(n);
    if (u && u.has(t)) return u.get(t);
    var f = {},
      o = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var c = o ? Object.getOwnPropertyDescriptor(t, l) : null;
      c && (c.get || c.set) ? Object.defineProperty(f, l, c) : f[l] = t[l];
    }
    f.default = t, u && u.set(t, f);
    return f;
  }(r(d[9])),
  y = t(r(d[10])),
  h = r(d[11]),
  O = t(r(d[12]));
r(d[13]);
var P = r(d[14]);
function b(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (b = function (t) {
    return t ? u : n;
  })(t);
}
function j() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var w = function (t) {
  (0, o.default)(x, t);
  var O,
    b,
    w = (O = x, b = j(), function () {
      var t,
        n = (0, c.default)(O);
      if (b) {
        var u = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function x() {
    var t;
    (0, u.default)(this, x);
    for (var f = arguments.length, o = new Array(f), l = 0; l < f; l++) o[l] = arguments[l];
    return (t = w.call.apply(w, [this].concat(o))).setNativeProps = function (u) {
      var f = u && !u.matrix && (0, y.default)(u);
      f && (u.matrix = f);
      var o = (0, v.propsAndStyles)(u);
      (0, n.default)(o, (0, h.pickNotNil)((0, s.default)(o, !0))), t.root && t.root.setNativeProps(o);
    }, t;
  }
  return (0, f.default)(x, [{
    key: "render",
    value: function () {
      var t = (0, v.propsAndStyles)(this.props),
        u = (0, v.default)((0, n.default)({}, t, {
          x: null,
          y: null
        }), this);
      return (0, n.default)(u, (0, s.default)(t, !0)), u.ref = this.refMethod, p.default.createElement(P.RNSVGText, u);
    }
  }]), x;
}(O.default);
e.default = w, w.displayName = 'Text';
}
