/*!
 * module 1866
 * deps: [1,155,156,157,159,162,58,459,456,440,55,2,192,1710,1711]
 */
export default function __module_1866__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.getUriFromSource = P, e.loadLocalRawResourceDefault = S, e.isUriAnAndroidResourceIdentifier = M, e.loadAndroidRawResource = j, e.loadLocalRawResourceAndroid = L, e.LocalSvg = W, e.default = e.WithLocalSvg = e.loadLocalRawResource = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  c = t(r(d[4])),
  l = t(r(d[5])),
  s = t(r(d[6])),
  f = t(r(d[7])),
  p = t(r(d[8])),
  v = t(r(d[9])),
  h = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = b(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var s = c ? Object.getOwnPropertyDescriptor(t, l) : null;
      s && (s.get || s.set) ? Object.defineProperty(u, l, s) : u[l] = t[l];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[10])),
  y = r(d[11]),
  R = t(r(d[12])),
  w = r(d[13]),
  x = r(d[14]);
function b(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (b = function (t) {
    return t ? o : n;
  })(t);
}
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
var k = (y.NativeModules.RNSVGRenderableManager || {}).getRawResource;
function P(t) {
  return (0, R.default)(t).uri;
}
function S(t) {
  var n = P(t);
  return (0, w.fetchText)(n);
}
function M(t) {
  return 'string' == typeof t && t.indexOf('/') <= -1;
}
function j(t) {
  return v.default.async(function (n) {
    for (;;) switch (n.prev = n.next) {
      case 0:
        return n.prev = 0, n.next = 3, v.default.awrap(k(t));
      case 3:
        return n.abrupt("return", n.sent);
      case 6:
        return n.prev = 6, n.t0 = n.catch(0), console.error('Error in RawResourceUtils while trying to natively load an Android raw resource: ', n.t0), n.abrupt("return", null);
      case 10:
      case "end":
        return n.stop();
    }
  }, null, null, [[0, 6]], Promise);
}
function L(t) {
  var n = P(t);
  return M(n) ? j(n) : (0, w.fetchText)(n);
}
var A = 'android' !== y.Platform.OS ? S : L;
function W(t) {
  var n = t.asset,
    o = (0, p.default)(t, ["asset"]),
    u = (0, h.useState)(null),
    c = (0, f.default)(u, 2),
    l = c[0],
    v = c[1];
  return (0, h.useEffect)(function () {
    A(n).then(v);
  }, [n]), h.default.createElement(x.SvgCss, (0, s.default)({
    xml: l
  }, o));
}
e.loadLocalRawResource = A;
var _ = function (t) {
  (0, u.default)(y, t);
  var s,
    f,
    p = (s = y, f = O(), function () {
      var t,
        n = (0, l.default)(s);
      if (f) {
        var o = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function y() {
    var t;
    (0, n.default)(this, y);
    for (var o = arguments.length, u = new Array(o), c = 0; c < o; c++) u[c] = arguments[c];
    return (t = p.call.apply(p, [this].concat(u))).state = {
      xml: null
    }, t;
  }
  return (0, o.default)(y, [{
    key: "componentDidMount",
    value: function () {
      this.load(this.props.asset);
    }
  }, {
    key: "componentDidUpdate",
    value: function (t) {
      var n = this.props.asset;
      n !== t.asset && this.load(n);
    }
  }, {
    key: "load",
    value: function (t) {
      return v.default.async(function (n) {
        for (;;) switch (n.prev = n.next) {
          case 0:
            if (n.prev = 0, n.t0 = this, !t) {
              n.next = 8;
              break;
            }
            return n.next = 5, v.default.awrap(A(t));
          case 5:
            n.t1 = n.sent, n.next = 9;
            break;
          case 8:
            n.t1 = null;
          case 9:
            n.t2 = n.t1, n.t3 = {
              xml: n.t2
            }, n.t0.setState.call(n.t0, n.t3), n.next = 17;
            break;
          case 14:
            n.prev = 14, n.t4 = n.catch(0), console.error(n.t4);
          case 17:
          case "end":
            return n.stop();
        }
      }, null, this, [[0, 14]], Promise);
    }
  }, {
    key: "render",
    value: function () {
      var t = this.props,
        n = this.state.xml;
      return h.default.createElement(x.SvgWithCss, {
        xml: n,
        override: t
      });
    }
  }]), y;
}(h.Component);
e.WithLocalSvg = _;
var D = W;
e.default = D;
}
