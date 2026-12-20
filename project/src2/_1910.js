/*!
 * module 1910
 * deps: [1,58,155,156,157,159,162,55,2,69,1872,1875,1909,1911,1912,1913]
 */
export default function __module_1910__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  s = t(r(d[5])),
  c = t(r(d[6])),
  f = t(r(d[7])),
  p = r(d[8]),
  y = r(d[9]),
  h = t(r(d[10])),
  b = r(d[11]),
  v = t(r(d[12])),
  S = t(r(d[13]));
function T() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var x = p.Animated.event,
  C = p.Animated.ValueXY,
  P = function (t) {
    (0, u.default)(E, t);
    var y,
      S,
      P = (y = E, S = T(), function () {
        var t,
          n = (0, c.default)(y);
        if (S) {
          var o = (0, c.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, s.default)(this, t);
      });
    function E(t) {
      var l;
      return (0, o.default)(this, E), (l = P.call(this, t)).setHeaderSize = function (t) {
        return l.setState({
          headerLayout: t
        });
      }, l.scrollPosition = function (t) {
        var n = l.state.headerLayout;
        return b.constants.scrollPosition(n.height, t);
      }, l.renderLogoHeader = function () {
        var t = l.props,
          n = t.backgroundColor,
          o = t.logo,
          u = t.logoResizeMode,
          s = t.logoStyle,
          c = t.logoContainerStyle;
        return f.default.createElement(p.View, {
          style: [c, {
            backgroundColor: n
          }]
        }, f.default.createElement(p.Image, {
          resizeMode: u,
          source: o,
          style: s
        }));
      }, l.renderHeader = function () {
        return (l.props.header || l.renderLogoHeader)();
      }, l.renderForeground = function (t) {
        var n,
          o = l.props,
          u = o.title,
          s = o.titleStyle,
          c = o.foregroundImage,
          y = s || v.default.message,
          h = b.constants.responsiveWidth(18),
          S = b.constants.responsiveWidth(10),
          T = [l.scrollPosition(22), l.scrollPosition(27)],
          x = T[0],
          C = T[1],
          P = [l.scrollPosition(20), l.scrollPosition(30)],
          E = P[0],
          H = P[1],
          R = [l.scrollPosition(25), l.scrollPosition(45)],
          k = R[0],
          A = R[1],
          z = t.y.interpolate({
            inputRange: [0, x, C],
            outputRange: [1, 1, 0],
            extrapolate: 'clamp'
          }),
          w = t.y.interpolate({
            inputRange: [0, E, H],
            outputRange: [h, h, S],
            extrapolate: 'clamp'
          }),
          I = t.y.interpolate({
            inputRange: [0, k, A],
            outputRange: [1, 1, 0],
            extrapolate: 'clamp'
          });
        return f.default.createElement(p.View, {
          style: v.default.foreground
        }, (n = void 0 === c ? r(d[14]) : c, null !== c ? f.default.createElement(p.Animated.View, {
          style: {
            opacity: z
          }
        }, f.default.createElement(p.Animated.Image, {
          source: n,
          style: [v.default.profilePic, {
            width: w,
            height: w
          }]
        })) : null), f.default.createElement(p.Animated.View, {
          style: [v.default.messageContainer, {
            opacity: I
          }]
        }, f.default.createElement(p.Text, {
          style: y
        }, u)));
      }, l.onLayoutContent = function (t, o) {
        var u = l.state.contentHeight,
          s = (0, n.default)({}, u);
        s[o] = t.nativeEvent.layout.height, l.setState({
          contentHeight: (0, n.default)({}, s)
        });
      }, l.calcMargin = function (t) {
        var n = l.state.contentHeight,
          o = 50;
        if (n[t]) {
          return b.constants.deviceHeight - n[t] < 0 ? o : o = b.constants.deviceHeight - 48 - b.sizes.headerHeight - n[t];
        }
        return o;
      }, l.state = {
        contentHeight: {},
        headerLayout: {
          height: 0
        }
      }, l.scrollY = new C(), l;
    }
    return (0, l.default)(E, [{
      key: "componentDidMount",
      value: function () {
        var t = this;
        this.scrollY.y.addListener(function (n) {
          var o = n.value;
          return t._value = o;
        });
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        this.scrollY.y.removeListener();
      }
    }, {
      key: "render",
      value: function () {
        var t = this.props,
          n = t.tabs,
          o = t.headerHeight,
          l = t.backgroundColor,
          u = t.backgroundImage,
          s = t.bounces,
          c = t.snapToEdge,
          y = t.scrollEvent,
          v = t.renderBody,
          S = t.tabTextStyle,
          T = t.tabTextActiveStyle,
          C = t.tabTextContainerStyle,
          P = t.tabTextContainerActiveStyle,
          E = t.tabWrapperStyle,
          H = t.tabsContainerStyle,
          R = t.onRef;
        return f.default.createElement(f.default.Fragment, null, f.default.createElement(p.StatusBar, {
          barStyle: "light-content",
          backgroundColor: l,
          translucent: !0
        }), f.default.createElement(h.default, {
          foreground: this.renderForeground(this.scrollY),
          header: this.renderHeader(),
          deviceWidth: b.constants.deviceWidth,
          parallaxHeight: b.sizes.homeScreenParallaxHeader,
          scrollEvent: x([{
            nativeEvent: {
              contentOffset: {
                y: this.scrollY.y
              }
            }
          }], {
            useNativeDriver: !1,
            listener: function (t) {
              return y && y(t);
            }
          }),
          headerSize: this.setHeaderSize,
          headerHeight: o,
          tabs: n,
          tabTextStyle: S,
          tabTextActiveStyle: T,
          tabTextContainerStyle: C,
          tabTextContainerActiveStyle: P,
          tabsContainerBackgroundColor: l,
          tabWrapperStyle: E,
          backgroundImage: u,
          bounces: s,
          snapToEdge: c,
          tabsContainerStyle: H,
          onRef: R
        }, v('Popular Quizes')));
      }
    }]), E;
  }(f.default.Component);
e.default = P, P.propTypes = {
  backgroundColor: y.string,
  headerHeight: y.number,
  backgroundImage: p.Image.propTypes.source,
  title: y.string,
  bounces: y.bool,
  snapToEdge: y.bool,
  tabs: (0, y.arrayOf)((0, y.shape)({})),
  renderBody: y.func,
  logo: p.Image.propTypes.source,
  logoResizeMode: y.string,
  logoStyle: p.ViewPropTypes.style,
  logoContainerStyle: p.ViewPropTypes.style,
  tabTextStyle: p.Text.propTypes.style,
  tabTextActiveStyle: p.Text.propTypes.style,
  tabTextContainerStyle: p.ViewPropTypes.style,
  tabTextContainerActiveStyle: p.ViewPropTypes.style,
  scrollEvent: y.func,
  tabWrapperStyle: p.ViewPropTypes.style,
  tabsContainerStyle: p.ViewPropTypes.style,
  foregroundImage: p.Image.propTypes.source,
  titleStyle: p.Text.propTypes.style,
  header: y.func,
  onRef: y.func
}, P.defaultProps = {
  backgroundColor: b.colors.primaryGreen,
  headerHeight: b.sizes.headerHeight,
  backgroundImage: null,
  title: "Mornin' Mark! \nReady for a quiz?",
  bounces: !0,
  snapToEdge: !0,
  logo: r(d[15]),
  logoResizeMode: 'contain',
  logoStyle: v.default.logo,
  logoContainerStyle: v.default.headerWrapper,
  renderBody: function (t) {
    return f.default.createElement(S.default, {
      title: t
    });
  },
  tabs: [{
    title: 'Popular',
    content: f.default.createElement(S.default, {
      title: "Popular Quizes"
    })
  }, {
    title: 'Product Design',
    content: f.default.createElement(S.default, {
      title: "Product Design"
    })
  }, {
    title: 'Development',
    content: f.default.createElement(S.default, {
      title: "Development"
    })
  }, {
    title: 'Project Management',
    content: f.default.createElement(S.default, {
      title: "Project Management"
    })
  }],
  tabTextStyle: v.default.tabText,
  tabTextActiveStyle: v.default.tabText,
  tabTextContainerStyle: v.default.tabTextContainerStyle,
  tabTextContainerActiveStyle: v.default.tabTextContainerActiveStyle,
  tabWrapperStyle: v.default.tabsWrapper,
  onRef: null
};
}
