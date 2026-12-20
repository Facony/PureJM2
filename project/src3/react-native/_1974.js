/*!
 * module 1974
 * deps: [1,456,155,156,157,159,162,58,55,69,2,1922,1932,1946,1938]
 */
export default function __module_1974__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Header = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  f = t(r(d[4])),
  u = t(r(d[5])),
  c = t(r(d[6])),
  p = t(r(d[7])),
  y = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = O(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var u in t) if ("default" !== u && Object.prototype.hasOwnProperty.call(t, u)) {
      var c = f ? Object.getOwnPropertyDescriptor(t, u) : null;
      c && (c.get || c.set) ? Object.defineProperty(l, u, c) : l[u] = t[u];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[8])),
  s = t(r(d[9])),
  h = r(d[10]),
  S = r(d[11]),
  C = r(d[12]),
  b = t(r(d[13])),
  v = t(r(d[14]));
function O(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (O = function (t) {
    return t ? o : n;
  })(t);
}
function k() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var P = {
    left: 'flex-start',
    right: 'flex-end',
    center: 'center'
  },
  T = function (t) {
    var n = t.style,
      o = t.placement,
      l = t.children;
    return y.default.createElement(h.View, {
      style: h.StyleSheet.flatten([{
        alignItems: P[o]
      }, n])
    }, null == l || !1 === l ? null : l.text ? (0, C.renderNode)(b.default, l.text, (0, p.default)({
      numberOfLines: 1
    }, l)) : l.icon ? (0, C.renderNode)(v.default, (0, p.default)({}, l, {
      name: l.icon,
      containerStyle: h.StyleSheet.flatten([{
        alignItems: P[o]
      }, l.containerStyle])
    })) : (0, C.renderNode)(b.default, l));
  };
T.propTypes = {
  placement: s.default.oneOf(['left', 'center', 'right']),
  style: s.default.oneOfType([s.default.object, s.default.array]),
  children: s.default.oneOfType([C.nodeType, s.default.node])
};
var j = function (t) {
  (0, f.default)(b, t);
  var s,
    S,
    C = (s = b, S = k(), function () {
      var t,
        n = (0, c.default)(s);
      if (S) {
        var o = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, u.default)(this, t);
    });
  function b() {
    return (0, o.default)(this, b), C.apply(this, arguments);
  }
  return (0, l.default)(b, [{
    key: "componentDidMount",
    value: function () {
      var t = this.props,
        n = t.linearGradientProps,
        o = t.ViewComponent;
      !n || g.Expo || o || console.error("You need to pass a ViewComponent to use linearGradientProps !\nExample: ViewComponent={require('react-native-linear-gradient')}");
    }
  }, {
    key: "render",
    value: function () {
      var t = this.props,
        o = t.statusBarProps,
        l = t.leftComponent,
        f = t.centerComponent,
        u = t.rightComponent,
        c = t.leftContainerStyle,
        s = t.centerContainerStyle,
        S = t.rightContainerStyle,
        C = t.backgroundColor,
        b = t.backgroundImage,
        v = t.backgroundImageStyle,
        O = t.containerStyle,
        k = t.placement,
        P = t.barStyle,
        j = t.children,
        x = t.linearGradientProps,
        I = t.ViewComponent,
        B = void 0 === I ? x && g.Expo ? g.Expo.LinearGradient : b ? h.ImageBackground : h.View : I,
        E = t.theme,
        V = (0, n.default)(t, ["statusBarProps", "leftComponent", "centerComponent", "rightComponent", "leftContainerStyle", "centerContainerStyle", "rightContainerStyle", "backgroundColor", "backgroundImage", "backgroundImageStyle", "containerStyle", "placement", "barStyle", "children", "linearGradientProps", "ViewComponent", "theme"]);
      return y.default.createElement(B, (0, p.default)({
        testID: "headerContainer"
      }, V, {
        style: h.StyleSheet.flatten([w.container(E), C && {
          backgroundColor: C
        }, O]),
        source: b,
        imageStyle: v
      }, x), y.default.createElement(h.StatusBar, (0, p.default)({
        barStyle: P,
        translucent: !0
      }, o)), y.default.createElement(T, {
        style: h.StyleSheet.flatten(['center' === k && w.rightLeftContainer, c]),
        placement: "left"
      }, y.default.isValidElement(j) && j || j[0] || l), y.default.createElement(T, {
        style: h.StyleSheet.flatten([w.centerContainer, 'center' !== k && {
          paddingHorizontal: h.Platform.select({
            android: 16,
            default: 15
          })
        }, s]),
        placement: k
      }, j[1] || f), y.default.createElement(T, {
        style: h.StyleSheet.flatten(['center' === k && w.rightLeftContainer, S]),
        placement: "right"
      }, j[2] || u));
    }
  }]), b;
}(y.Component);
e.Header = j, j.propTypes = {
  placement: s.default.oneOf(['left', 'center', 'right']),
  leftComponent: C.nodeType,
  centerComponent: C.nodeType,
  rightComponent: C.nodeType,
  leftContainerStyle: s.default.oneOfType([s.default.object, s.default.array]),
  centerContainerStyle: s.default.oneOfType([s.default.object, s.default.array]),
  rightContainerStyle: s.default.oneOfType([s.default.object, s.default.array]),
  backgroundColor: s.default.string,
  backgroundImage: C.ImageSourceType,
  backgroundImageStyle: s.default.oneOfType([s.default.object, s.default.array]),
  containerStyle: s.default.oneOfType([s.default.object, s.default.array]),
  statusBarProps: s.default.object,
  barStyle: s.default.oneOf(['default', 'light-content', 'dark-content']),
  children: s.default.oneOfType([s.default.arrayOf(s.default.node), s.default.node]),
  theme: s.default.object,
  linearGradientProps: s.default.object,
  ViewComponent: s.default.elementType
}, j.defaultProps = {
  placement: 'center',
  children: []
};
var w = {
    container: function (t) {
      return {
        borderBottomColor: '#f2f2f2',
        borderBottomWidth: h.StyleSheet.hairlineWidth,
        paddingHorizontal: 10,
        backgroundColor: t.colors.primary,
        paddingTop: (0, S.getStatusBarHeight)(),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: h.Platform.select({
          android: 56,
          default: 44
        }) + (0, S.getStatusBarHeight)()
      };
    },
    centerContainer: {
      flex: 3
    },
    rightLeftContainer: {
      flex: 1
    }
  },
  x = (0, S.withTheme)(j, 'Header');
e.default = x;
}
