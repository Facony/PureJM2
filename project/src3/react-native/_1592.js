/*!
 * module 1592
 * deps: [55,69,1578,1433,1430,1502,1455,1512,1507,1513,1562,2,1593]
 */
export default function __module_1592__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.DefaultTabBar = void 0;
var t = 'src/basic/Tabs/DefaultTabBar.js',
  l = v(r(d[0])),
  o = v(r(d[1])),
  s = v(r(d[2])),
  n = v(r(d[3])),
  c = r(d[4]),
  u = v(r(d[5])),
  b = v(r(d[6])),
  p = r(d[7]),
  f = r(d[8]),
  y = r(d[9]),
  T = r(d[10]);
function v(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
var h = r(d[11]),
  S = (h.StyleSheet, h.View, h.Animated),
  C = (h.Platform, r(d[12])),
  x = (0, s.default)({
    displayName: 'DefaultTabBar',
    propTypes: {
      goToPage: o.default.func,
      activeTab: o.default.number,
      tabs: o.default.array,
      backgroundColor: o.default.string,
      activeTextColor: o.default.string,
      inactiveTextColor: o.default.string,
      disabledTextColor: o.default.string,
      tabStyle: T.ViewPropTypes.style,
      renderTab: o.default.func,
      underlineStyle: T.ViewPropTypes.style,
      tabContainerStyle: T.ViewPropTypes.style,
      accessible: o.default.array,
      accessibilityLabel: o.default.array
    },
    contextTypes: {
      theme: o.default.object
    },
    getDefaultProps: function () {
      return {
        activeTextColor: b.default.topTabBarActiveTextColor,
        inactiveTextColor: b.default.topTabBarTextColor,
        disabledTextColor: b.default.tabBarDisabledTextColor,
        backgroundColor: 'transparent',
        tabFontSize: b.default.tabFontSize
      };
    },
    renderTabOption: function (t, l) {},
    renderTab: function (o, s, c, u, b, y, T, v, h, S, x, _, N, B) {
      var P = 'string' != typeof o ? o.props.children : void 0,
        D = this.props,
        E = D.activeTextColor,
        k = D.inactiveTextColor,
        w = void 0 !== x,
        V = void 0;
      V = w ? _ : c ? v ? v.color : E : T ? T.color : k;
      var z = {
        disabled: !!w,
        selected: !!c
      };
      return 'string' == typeof o ? l.default.createElement(C, {
        style: {
          flex: 1
        },
        disabled: w,
        key: o,
        accessible: N,
        accessibilityRole: 'tab',
        accessibilityLabel: B,
        accessibilityState: z,
        onPress: function () {
          return u(s);
        },
        __source: {
          fileName: t,
          lineNumber: 84
        }
      }, l.default.createElement(p.TabHeading, {
        style: c ? y : b,
        active: c,
        __source: {
          fileName: t,
          lineNumber: 94
        }
      }, l.default.createElement(f.Text, {
        style: [{
          fontSize: S
        }, c ? v : T, {
          color: V
        }],
        __source: {
          fileName: t,
          lineNumber: 98
        }
      }, o))) : l.default.createElement(C, {
        style: {
          flex: 1
        },
        disabled: w,
        key: n.default.random(1.2, 5.2),
        accessible: N,
        accessibilityRole: 'tab',
        accessibilityLabel: B,
        accessibilityState: z,
        onPress: function () {
          return u(s);
        },
        __source: {
          fileName: t,
          lineNumber: 112
        }
      }, l.default.createElement(p.TabHeading, {
        style: h,
        active: c,
        __source: {
          fileName: t,
          lineNumber: 122
        }
      }, P));
    },
    render: function () {
      var o = this,
        s = this.context.theme ? this.context.theme['@@shoutem.theme/themeStyle'].variables : b.default,
        n = (s.platformStyle, this.props.containerWidth),
        c = this.props.tabs.length,
        u = {
          position: 'absolute',
          width: n / c,
          height: 4,
          backgroundColor: s.topTabBarActiveBorderColor,
          bottom: 0
        },
        p = this.props.scrollValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, n / c]
        });
      return l.default.createElement(y.TabContainer, {
        style: [{
          backgroundColor: s.tabDefaultBg
        }, this.props.tabContainerStyle ? this.props.tabContainerStyle : {}],
        __source: {
          fileName: t,
          lineNumber: 149
        }
      }, this.props.tabs.map(function (t, l) {
        var n = o.props.activeTab === l;
        return (o.props.renderTab || o.renderTab)(t, l, n, o.props.goToPage, o.props.tabStyle[l], o.props.activeTabStyle[l], o.props.textStyle[l], o.props.activeTextStyle[l], o.props.tabHeaderStyle[l], s.tabFontSize, o.props.disabled[l], o.props.disabledTextColor, o.props.accessible[l], o.props.accessibilityLabel[l]);
      }), l.default.createElement(S.View, {
        style: [u, {
          left: p
        }, this.props.underlineStyle],
        __source: {
          fileName: t,
          lineNumber: 175
        }
      }));
    }
  }),
  _ = (0, c.connectStyle)('NativeBase.DefaultTabBar', {}, u.default)(x);
e.DefaultTabBar = _;
}
