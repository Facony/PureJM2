/*!
 * module 1594
 * deps: [55,69,1578,1433,1430,1502,1455,1512,1507,1513,1562,1593,2]
 */
export default function __module_1594__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ScrollableTab = void 0;
var t = 'src/basic/Tabs/ScrollableTabBar.js',
  n = _(r(d[0])),
  s = _(r(d[1])),
  l = _(r(d[2])),
  o = r(d[3]),
  u = r(d[4]),
  c = _(r(d[5])),
  b = _(r(d[6])),
  h = r(d[7]),
  f = r(d[8]),
  p = (r(d[9]), r(d[10]));
function _(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
var y = r(d[11]),
  T = r(d[12]),
  v = T.View,
  S = T.Animated,
  w = T.StyleSheet,
  C = T.ScrollView,
  V = (T.Platform, T.Dimensions.get('window').width),
  M = (0, l.default)({
    displayName: 'ScrollableTabBar',
    propTypes: {
      goToPage: s.default.func,
      activeTab: s.default.number,
      tabs: s.default.array,
      backgroundColor: s.default.string,
      activeTextColor: s.default.string,
      inactiveTextColor: s.default.string,
      scrollOffset: s.default.number,
      style: p.ViewPropTypes.style,
      tabStyle: p.ViewPropTypes.style,
      tabsContainerStyle: p.ViewPropTypes.style,
      renderTab: s.default.func,
      underlineStyle: p.ViewPropTypes.style,
      onScroll: s.default.func
    },
    contextTypes: {
      theme: s.default.object
    },
    getDefaultProps: function () {
      return {
        scrollOffset: 52,
        activeTextColor: 'navy',
        inactiveTextColor: 'black',
        backgroundColor: b.default.tabDefaultBg,
        style: {},
        tabStyle: {},
        tabsContainerStyle: {},
        underlineStyle: {},
        tabFontSize: b.default.tabFontSize
      };
    },
    getInitialState: function () {
      return this._tabsMeasurements = [], {
        _leftTabUnderline: new S.Value(0),
        _widthTabUnderline: new S.Value(0),
        _containerWidth: null
      };
    },
    componentDidMount: function () {
      this.props.scrollValue.addListener(this.updateView);
    },
    updateView: function (t) {
      var n = Math.floor(t.value),
        s = t.value % 1,
        l = this.props.tabs.length,
        o = l - 1;
      0 === l || t.value < 0 || t.value > o || this.necessarilyMeasurementsCompleted(n, n === o) && (this.updateTabPanel(n, s), this.updateTabUnderline(n, s, l));
    },
    necessarilyMeasurementsCompleted: function (t, n) {
      return this._tabsMeasurements[t] && (n || this._tabsMeasurements[t + 1]) && this._tabContainerMeasurements && this._containerMeasurements;
    },
    updateTabPanel: function (t, n) {
      var s = this._containerMeasurements.width,
        l = this._tabsMeasurements[t].width,
        o = this._tabsMeasurements[t + 1],
        u = o && o.width || 0,
        c = this._tabsMeasurements[t].left + n * l;
      c = (c -= (s - (1 - n) * l - n * u) / 2) >= 0 ? c : 0, this._scrollView.scrollTo({
        x: c,
        y: 0,
        animated: !1
      });
    },
    updateTabUnderline: function (t, n, s) {
      var l = this._tabsMeasurements[t].left,
        o = this._tabsMeasurements[t].right;
      if (t < s - 1) {
        var u = n * this._tabsMeasurements[t + 1].left + (1 - n) * l,
          c = n * this._tabsMeasurements[t + 1].right + (1 - n) * o;
        this.state._leftTabUnderline.setValue(u), this.state._widthTabUnderline.setValue(c - u);
      } else this.state._leftTabUnderline.setValue(l), this.state._widthTabUnderline.setValue(o - l);
    },
    renderTab: function (s, l, o, u, c, b, p, _, T, v, S) {
      var w = 'string' != typeof s ? s.props.children : void 0,
        C = this.props;
      C.activeTextColor, C.inactiveTextColor;
      return 'string' == typeof s ? n.default.createElement(y, {
        key: s + '_' + l,
        onPress: function () {
          return u(l);
        },
        onLayout: c,
        __source: {
          fileName: t,
          lineNumber: 174
        }
      }, n.default.createElement(h.TabHeading, {
        scrollable: !0,
        style: o ? p : b,
        active: o,
        __source: {
          fileName: t,
          lineNumber: 179
        }
      }, n.default.createElement(f.Text, {
        style: [o ? T : _, {
          fontSize: S
        }],
        __source: {
          fileName: t,
          lineNumber: 184
        }
      }, s))) : n.default.createElement(y, {
        key: s + '_' + l,
        onPress: function () {
          return u(l);
        },
        onLayout: c,
        __source: {
          fileName: t,
          lineNumber: 197
        }
      }, n.default.createElement(h.TabHeading, {
        scrollable: !0,
        style: v,
        active: o,
        __source: {
          fileName: t,
          lineNumber: 202
        }
      }, w));
    },
    measureTab: function (t, n) {
      var s = n.nativeEvent.layout,
        l = s.x,
        o = s.width,
        u = s.height;
      this._tabsMeasurements[t] = {
        left: l,
        right: l + o,
        width: o,
        height: u
      }, this.updateView({
        value: this.props.scrollValue._value
      });
    },
    render: function () {
      var s = this,
        l = this.context.theme ? this.context.theme['@@shoutem.theme/themeStyle'].variables : b.default,
        o = {
          position: 'absolute',
          height: 4,
          backgroundColor: l.topTabBarActiveBorderColor,
          bottom: 0
        },
        u = {
          left: this.state._leftTabUnderline,
          width: this.state._widthTabUnderline
        };
      return n.default.createElement(v, {
        style: [x.container, {
          backgroundColor: this.props.backgroundColor
        }, this.props.style],
        onLayout: this.onContainerLayout,
        __source: {
          fileName: t,
          lineNumber: 233
        }
      }, n.default.createElement(C, {
        automaticallyAdjustContentInsets: !1,
        ref: function (t) {
          s._scrollView = t;
        },
        horizontal: !0,
        showsHorizontalScrollIndicator: !1,
        showsVerticalScrollIndicator: !1,
        directionalLockEnabled: !0,
        onScroll: this.props.onScroll,
        bounces: !1,
        scrollsToTop: !1,
        __source: {
          fileName: t,
          lineNumber: 241
        }
      }, n.default.createElement(v, {
        style: [x.tabs, {
          width: this.state._containerWidth
        }, this.props.tabsContainerStyle],
        ref: 'tabContainer',
        onLayout: this.onTabContainerLayout,
        __source: {
          fileName: t,
          lineNumber: 254
        }
      }, this.props.tabs.map(function (t, n) {
        var o = s.props.activeTab === n;
        return (s.props.renderTab || s.renderTab)(t, n, o, s.props.goToPage, s.measureTab.bind(s, n), s.props.tabStyle[n], s.props.activeTabStyle[n], s.props.textStyle[n], s.props.activeTextStyle[n], s.props.tabHeaderStyle[n], l.tabFontSize);
      }), n.default.createElement(S.View, {
        style: [o, u, this.props.underlineStyle],
        __source: {
          fileName: t,
          lineNumber: 280
        }
      }))));
    },
    UNSAFE_componentWillReceiveProps: function (t) {
      !(0, o.isEqual)(this.props.tabs, t.tabs) && this.state._containerWidth && this.setState({
        _containerWidth: null
      });
    },
    onTabContainerLayout: function (t) {
      this._tabContainerMeasurements = t.nativeEvent.layout;
      var n = this._tabContainerMeasurements.width;
      n < V && (n = V), this.setState({
        _containerWidth: n
      }), this.updateView({
        value: this.props.scrollValue._value
      });
    },
    onContainerLayout: function (t) {
      this._containerMeasurements = t.nativeEvent.layout, this.updateView({
        value: this.props.scrollValue._value
      });
    }
  }),
  N = (0, u.connectStyle)('NativeBase.ScrollableTab', {}, c.default)(M);
e.ScrollableTab = N;
var x = w.create({
  tab: {
    height: 49,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 20,
    paddingRight: 20
  },
  container: {
    height: 50,
    borderWidth: 1,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderRightWidth: 0,
    borderColor: '#ccc'
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around'
  }
});
}
