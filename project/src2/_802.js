/*!
 * module 802
 * deps: [1,58,456,55,2,738,441,623]
 */
export default function __module_802__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var v = (0, s.useTheme)().colors,
    p = t.state,
    y = t.navigation,
    w = t.descriptors,
    S = t.activeTintColor,
    h = void 0 === S ? v.text : S,
    k = t.inactiveTintColor,
    C = void 0 === k ? (0, f.default)(h).alpha(.5).rgb().string() : k,
    P = t.allowFontScaling,
    T = void 0 === P || P,
    L = t.showIcon,
    O = void 0 !== L && L,
    j = t.showLabel,
    B = void 0 === j || j,
    I = t.pressColor,
    D = void 0 === I ? (0, f.default)(h).alpha(.08).rgb().string() : I,
    _ = t.iconStyle,
    M = t.labelStyle,
    x = t.indicatorStyle,
    A = t.style,
    E = (0, n.default)(t, ["state", "navigation", "descriptors", "activeTintColor", "inactiveTintColor", "allowFontScaling", "showIcon", "showLabel", "pressColor", "iconStyle", "labelStyle", "indicatorStyle", "style"]);
  return l.createElement(u.TabBar, (0, o.default)({}, E, {
    navigationState: p,
    activeColor: h,
    inactiveColor: C,
    indicatorStyle: [{
      backgroundColor: v.primary
    }, x],
    style: [{
      backgroundColor: v.card
    }, A],
    pressColor: D,
    getAccessibilityLabel: function (t) {
      var o = t.route;
      return w[o.key].options.tabBarAccessibilityLabel;
    },
    getTestID: function (t) {
      var o = t.route;
      return w[o.key].options.tabBarTestID;
    },
    onTabPress: function (t) {
      var o = t.route,
        n = t.preventDefault,
        l = y.emit({
          type: 'tabPress',
          target: o.key,
          canPreventDefault: !0
        });
      l.defaultPrevented && n();
    },
    onTabLongPress: function (t) {
      var o = t.route;
      return y.emit({
        type: 'tabLongPress',
        target: o.key
      });
    },
    renderIcon: function (t) {
      var o = t.route,
        n = t.focused,
        u = t.color;
      if (!1 === O) return null;
      var s = w[o.key].options;
      if (void 0 !== s.tabBarIcon) {
        var f = s.tabBarIcon({
          focused: n,
          color: u
        });
        return l.createElement(c.View, {
          style: [b.icon, _]
        }, f);
      }
      return null;
    },
    renderLabel: function (t) {
      var o = t.route,
        n = t.focused,
        u = t.color;
      if (!1 === B) return null;
      var s = w[o.key].options,
        f = void 0 !== s.tabBarLabel ? s.tabBarLabel : void 0 !== s.title ? s.title : o.name;
      return 'string' == typeof f ? l.createElement(c.Text, {
        style: [b.label, {
          color: u
        }, M],
        allowFontScaling: T
      }, f) : f({
        focused: n,
        color: u
      });
    }
  }));
};
var o = t(r(d[1])),
  n = t(r(d[2])),
  l = function (t, o) {
    if (!o && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var n = v(o);
    if (n && n.has(t)) return n.get(t);
    var l = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var u in t) if ("default" !== u && Object.prototype.hasOwnProperty.call(t, u)) {
      var s = c ? Object.getOwnPropertyDescriptor(t, u) : null;
      s && (s.get || s.set) ? Object.defineProperty(l, u, s) : l[u] = t[u];
    }
    l.default = t, n && n.set(t, l);
    return l;
  }(r(d[3])),
  c = r(d[4]),
  u = r(d[5]),
  s = r(d[6]),
  f = t(r(d[7]));
function v(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    n = new WeakMap();
  return (v = function (t) {
    return t ? n : o;
  })(t);
}
var b = c.StyleSheet.create({
  icon: {
    height: 24,
    width: 24
  },
  label: {
    textAlign: 'center',
    textTransform: 'uppercase',
    fontSize: 13,
    margin: 4,
    backgroundColor: 'transparent'
  }
});
}
