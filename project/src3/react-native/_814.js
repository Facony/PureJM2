/*!
 * module 814
 * deps: [1,440,448,456,155,156,157,159,162,55,69,812,815,816,817,821]
 */
export default function __module_814__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t, I, N, x) {
  var C = N ? N.replace(/\.(otf|ttf)$/, '') : I,
    k = h.Platform.select({
      windows: "/Assets/" + N + "#" + I,
      android: C,
      web: C,
      default: I
    }),
    E = y.default.oneOf(Object.keys(t)),
    M = function (n) {
      (0, f.default)(O, n);
      var o,
        y,
        b = (o = O, y = F(), function () {
          var t,
            n = (0, p.default)(o);
          if (y) {
            var l = (0, p.default)(this).constructor;
            t = Reflect.construct(n, arguments, l);
          } else t = n.apply(this, arguments);
          return (0, s.default)(this, t);
        });
      function O() {
        var t;
        (0, u.default)(this, O);
        for (var n = arguments.length, o = new Array(n), l = 0; l < n; l++) o[l] = arguments[l];
        return (t = b.call.apply(b, [this].concat(o))).root = null, t.handleRef = function (n) {
          t.root = n;
        }, t;
      }
      return (0, c.default)(O, [{
        key: "setNativeProps",
        value: function (t) {
          this.root && this.root.setNativeProps(t);
        }
      }, {
        key: "render",
        value: function () {
          var n = this.props,
            o = n.name,
            u = n.size,
            c = n.color,
            f = n.style,
            s = n.children,
            p = (0, l.default)(n, ["name", "size", "color", "style", "children"]),
            y = o ? t[o] || '?' : '';
          'number' == typeof y && (y = String.fromCodePoint(y));
          var b = {
              fontSize: u,
              color: c
            },
            O = {
              fontFamily: k,
              fontWeight: 'normal',
              fontStyle: 'normal'
            };
          return p.style = [b, f, O, x || {}], p.ref = this.handleRef, v.default.createElement(h.Text, p, y, s);
        }
      }]), O;
    }(v.PureComponent);
  M.propTypes = {
    allowFontScaling: y.default.bool,
    name: E,
    size: y.default.number,
    color: y.default.any,
    children: y.default.node,
    style: y.default.any
  }, M.defaultProps = {
    size: S,
    allowFontScaling: !1
  };
  var j = (0, O.default)();
  function T(n) {
    var o = t[n] || '?';
    return 'number' == typeof o ? String.fromCodePoint(o) : o;
  }
  function A(t) {
    var o,
      l,
      u,
      c,
      f,
      s,
      p,
      v = arguments;
    return n.default.async(function (y) {
      for (;;) switch (y.prev = y.next) {
        case 0:
          if (o = v.length > 1 && void 0 !== v[1] ? v[1] : S, l = v.length > 2 && void 0 !== v[2] ? v[2] : _, (0, b.default)(), u = T(t), c = (0, h.processColor)(l), f = u + ":" + o + ":" + c, !j.has(f)) {
            y.next = 8;
            break;
          }
          return y.abrupt("return", j.get(f));
        case 8:
          return y.prev = 8, y.next = 11, n.default.awrap(R.getImageForFont(k, u, o, c));
        case 11:
          return s = y.sent, p = {
            uri: s,
            scale: h.PixelRatio.get()
          }, j.setValue(f, p), y.abrupt("return", p);
        case 17:
          throw y.prev = 17, y.t0 = y.catch(8), j.setError(f, y.t0), y.t0;
        case 21:
        case "end":
          return y.stop();
      }
    }, null, null, [[8, 17]], Promise);
  }
  return M.Button = (0, w.default)(M), M.TabBarItem = (0, P.default)(E, A), M.TabBarItemIOS = M.TabBarItem, M.getImageSource = A, M.getImageSourceSync = function (t) {
    var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : S,
      o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : _;
    (0, b.default)();
    var l = T(t),
      u = (0, h.processColor)(o),
      c = l + ":" + n + ":" + u;
    if (j.has(c)) return j.get(c);
    try {
      var f = R.getImageForFontSync(k, l, n, u),
        s = {
          uri: f,
          scale: h.PixelRatio.get()
        };
      return j.setValue(c, s), s;
    } catch (t) {
      throw j.setError(c, t), t;
    }
  }, M.loadFont = function () {
    var t,
      l = arguments;
    return n.default.async(function (u) {
      for (;;) switch (u.prev = u.next) {
        case 0:
          if (t = l.length > 0 && void 0 !== l[0] ? l[0] : N, 'ios' !== h.Platform.OS) {
            u.next = 7;
            break;
          }
          if ((0, b.default)(), t) {
            u.next = 5;
            break;
          }
          throw new Error('Unable to load font, because no file was specified. ');
        case 5:
          return u.next = 7, n.default.awrap(R.loadFontWithFileName.apply(R, (0, o.default)(t.split('.'))));
        case 7:
        case "end":
          return u.stop();
      }
    }, null, null, null, Promise);
  }, M.hasIcon = function (n) {
    return Object.prototype.hasOwnProperty.call(t, n);
  }, M.getRawGlyphMap = function () {
    return t;
  }, M.getFontFamily = function () {
    return k;
  }, M;
}, e.DEFAULT_ICON_COLOR = e.DEFAULT_ICON_SIZE = e.NativeIconAPI = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  c = t(r(d[5])),
  f = t(r(d[6])),
  s = t(r(d[7])),
  p = t(r(d[8])),
  v = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = I(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var f = u ? Object.getOwnPropertyDescriptor(t, c) : null;
      f && (f.get || f.set) ? Object.defineProperty(l, c, f) : l[c] = t[c];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[9])),
  y = t(r(d[10])),
  h = r(d[11]),
  b = t(r(d[12])),
  O = t(r(d[13])),
  w = t(r(d[14])),
  P = t(r(d[15]));
function I(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (I = function (t) {
    return t ? o : n;
  })(t);
}
function F() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var R = h.NativeModules.RNVectorIconsManager || h.NativeModules.RNVectorIconsModule;
e.NativeIconAPI = R;
var S = 12;
e.DEFAULT_ICON_SIZE = S;
var _ = 'black';
e.DEFAULT_ICON_COLOR = _;
}
