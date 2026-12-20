/*!
 * module 1694
 * deps: [1,58,155,156,157,159,162,55,1669,1676,1692,1680,1666,1681]
 */
export default function __module_1694__(g,r,i,a,m,e,d) {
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
  s = j(r(d[8])),
  y = t(r(d[9])),
  v = j(r(d[10])),
  h = r(d[11]),
  O = t(r(d[12])),
  P = r(d[13]);
function b(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (b = function (t) {
    return t ? u : n;
  })(t);
}
function j(t, n) {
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
  return f.default = t, u && u.set(t, f), f;
}
function w() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var M = function (t) {
  (0, o.default)(M, t);
  var O,
    b,
    j = (O = M, b = w(), function () {
      var t,
        n = (0, c.default)(O);
      if (b) {
        var u = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function M() {
    var t;
    (0, u.default)(this, M);
    for (var f = arguments.length, o = new Array(f), l = 0; l < f; l++) o[l] = arguments[l];
    return (t = j.call.apply(j, [this].concat(o))).setNativeProps = function (u) {
      var f = !u.matrix && (0, y.default)(u);
      f && (u.matrix = f);
      var o = (0, s.propsAndStyles)(u);
      (0, n.default)(o, (0, h.pickNotNil)((0, v.default)(o, !1))), t.root && t.root.setNativeProps(o);
    }, t;
  }
  return (0, f.default)(M, [{
    key: "render",
    value: function () {
      var t = (0, s.propsAndStyles)(this.props),
        u = (0, s.default)((0, n.default)({}, t, {
          x: null,
          y: null
        }), this);
      return (0, n.default)(u, (0, v.default)(t, !1)), u.ref = this.refMethod, p.default.createElement(P.RNSVGTSpan, u);
    }
  }]), M;
}(O.default);
e.default = M, M.displayName = 'TSpan', (0, v.setTSpan)(M);
}
