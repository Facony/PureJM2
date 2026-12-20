/*!
 * module 813
 * deps: [1,155,156,157,159,162,481,58,55,69,814]
 */
export default function __module_813__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var h = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    O = Object.keys(t);
  if (0 === O.length) throw new Error('You need to add at least one style');
  var S = (0, y.default)({
      defaultStyle: O[0],
      fallbackFamily: function () {
        return O[0];
      },
      glyphValidator: function () {
        return !0;
      }
    }, h),
    I = O.reduce(function (n, u) {
      var o = t[u];
      return n[u] = (0, s.default)(o.glyphMap || {}, o.fontFamily || '', o.fontFile || '', o.fontStyle || {}), n;
    }, {});
  function j(t) {
    return Object.keys(t).reduce(function (n, u) {
      return -1 !== O.indexOf(u) && !0 === t[u] ? u : n;
    }, S.defaultStyle);
  }
  function F(t) {
    var n = t.name,
      u = j(t);
    if (S.glyphValidator(n, u)) return I[u];
    var o = S.fallbackFamily(n);
    return -1 === O.indexOf(o) ? S.defaultStyle : I[o];
  }
  function _(t) {
    return Object.keys(t).reduce(function (n, u) {
      return -1 === O.indexOf(u) && (n[u] = t[u]), n;
    }, {});
  }
  function k(t) {
    var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : '';
    return -1 === O.indexOf(t) ? I[S.defaultStyle] : n ? F((0, c.default)({
      name: n
    }, t, !0)) : I[j((0, c.default)({}, t, !0))];
  }
  function w() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '',
      c = function (c) {
        (0, o.default)(h, c);
        var y,
          v,
          s = (y = h, v = b(), function () {
            var t,
              n = (0, f.default)(y);
            if (v) {
              var u = (0, f.default)(this).constructor;
              t = Reflect.construct(n, arguments, u);
            } else t = n.apply(this, arguments);
            return (0, l.default)(this, t);
          });
        function h() {
          return (0, n.default)(this, h), s.apply(this, arguments);
        }
        return (0, u.default)(h, [{
          key: "render",
          value: function () {
            var n,
              u,
              o = F(this.props),
              l = (n = o, (u = t).length > 0 ? n[u] : n),
              f = _(this.props);
            return p.default.createElement(l, f);
          }
        }]), h;
      }(p.PureComponent);
    return c.propTypes = O.reduce(function (t, n) {
      return t[n] = v.default.bool, t;
    }, {}), c.defaultProps = O.reduce(function (t, n) {
      return t[n] = !1, t;
    }, {}), c;
  }
  var P = w();
  return P.Button = w('Button'), P.TabBarItem = w('TabBarItem'), P.TabBarItemIOS = w('TabBarItemIOS'), P.getStyledIconSet = k, P.getImageSource = function (t) {
    var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : s.DEFAULT_ICON_SIZE,
      u = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : s.DEFAULT_ICON_COLOR;
    return k(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : S.defaultStyle, t).getImageSource(t, n, u);
  }, P.getFontFamily = function () {
    return k(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : S.defaultStyle).getFontFamily();
  }, P.getRawGlyphMap = function () {
    return k(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : S.defaultStyle).getRawGlyphMap();
  }, P.hasIcon = function (t) {
    var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : S.defaultStyle;
    return S.glyphValidator(t, n);
  }, P;
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  l = t(r(d[4])),
  f = t(r(d[5])),
  c = t(r(d[6])),
  y = t(r(d[7])),
  p = O(r(d[8])),
  v = t(r(d[9])),
  s = O(r(d[10]));
function h(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (h = function (t) {
    return t ? u : n;
  })(t);
}
function O(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var u = h(n);
  if (u && u.has(t)) return u.get(t);
  var o = {},
    l = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
    var c = l ? Object.getOwnPropertyDescriptor(t, f) : null;
    c && (c.get || c.set) ? Object.defineProperty(o, f, c) : o[f] = t[f];
  }
  return o.default = t, u && u.set(t, o), o;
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
}
