/*!
 * module 1699
 * deps: [1,155,156,157,159,162,55,1681]
 */
export default function __module_1699__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  o = t(r(d[4])),
  c = t(r(d[5])),
  l = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = s(n);
    if (u && u.has(t)) return u.get(t);
    var f = {},
      o = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var l = o ? Object.getOwnPropertyDescriptor(t, c) : null;
      l && (l.get || l.set) ? Object.defineProperty(f, c, l) : f[c] = t[c];
    }
    f.default = t, u && u.set(t, f);
    return f;
  }(r(d[6])),
  p = r(d[7]);
function s(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (s = function (t) {
    return t ? u : n;
  })(t);
}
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
var v = function (t) {
  (0, f.default)(O, t);
  var s,
    v,
    h = (s = O, v = y(), function () {
      var t,
        n = (0, c.default)(s);
      if (v) {
        var u = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, o.default)(this, t);
    });
  function O() {
    return (0, n.default)(this, O), h.apply(this, arguments);
  }
  return (0, u.default)(O, [{
    key: "render",
    value: function () {
      return l.default.createElement(p.RNSVGDefs, null, this.props.children);
    }
  }]), O;
}(l.Component);
e.default = v, v.displayName = 'Defs';
}
