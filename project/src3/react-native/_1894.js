/*!
 * module 1894
 * deps: [1,448,155,156,157,159,162,55,2,69,1875,1895]
 */
export default function __module_1894__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  c = t(r(d[4])),
  s = t(r(d[5])),
  u = t(r(d[6])),
  f = t(r(d[7])),
  b = r(d[8]),
  p = r(d[9]),
  v = r(d[10]),
  y = t(r(d[11]));
function h() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var T = function (t) {
  (0, c.default)(S, t);
  var p,
    T,
    P = (p = S, T = h(), function () {
      var t,
        n = (0, u.default)(p);
      if (T) {
        var o = (0, u.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, s.default)(this, t);
    });
  function S(t) {
    var n;
    return (0, o.default)(this, S), (n = P.call(this, t)).adjustPrevious = function (t) {
      t <= Math.floor(n.currentXPosition / (.3 * v.constants.deviceWidth)) && (n.currentXPosition = .3 * v.constants.deviceWidth * t, n.scrollView.scrollTo({
        x: n.currentXPosition
      }));
    }, n.adjustNext = function (t) {
      var o = v.constants.deviceWidth + n.currentXPosition - .3 * v.constants.deviceWidth * (t + 1);
      o < 0 && (n.currentXPosition = n.currentXPosition - o, n.scrollView.scrollTo({
        x: n.currentXPosition
      }));
    }, n.scrollToTab = function (t) {
      var o = n.props.tabs;
      o.length > 3 && (0 === t ? (n.scrollView.scrollTo({
        x: 0
      }), n.currentXPosition = 0) : t !== o.length - 1 ? (n.adjustPrevious(t - 1), n.adjustNext(t + 1)) : (n.scrollView.scrollToEnd(), n.currentXPosition = .3 * v.constants.deviceWidth * o.length - v.constants.deviceWidth));
    }, n.goToPage = function (t) {
      var o = n.props.goToPage;
      return n.scrollToTab(t), o(t);
    }, n.renderIcon = function (t, o) {
      var l = n.props.activeTab;
      return 'function' == typeof t ? t(l === o) : t;
    }, n.currentXPosition = 0, n.state = {
      tabUnderlineWidth: t.tabs.map(function (t) {
        return 0;
      })
    }, n;
  }
  return (0, l.default)(S, [{
    key: "componentDidUpdate",
    value: function (t) {
      var n = this.props.activeTab;
      t.activeTab !== n && this.scrollToTab(n);
    }
  }, {
    key: "render",
    value: function () {
      var t = this,
        o = this.props,
        l = o.activeTab,
        c = o.scrollValue,
        s = o.tabs,
        u = o.tabTextStyle,
        p = o.tabTextActiveStyle,
        h = o.tabTextContainerStyle,
        T = o.tabTextContainerActiveStyle,
        P = o.tabsContainerBackgroundColor,
        S = o.tabWrapperStyle,
        x = o.tabsContainerStyle,
        C = this.state.tabUnderlineWidth,
        w = s.length > 3 ? .3 * v.constants.deviceWidth : .33 * v.constants.deviceWidth,
        V = {
          position: 'absolute',
          width: C[l] + 32,
          marginLeft: (w - C[l] - 32) / 2,
          marginRight: (w - C[l] - 32) / 2,
          bottom: 0,
          borderRadius: 6,
          height: 3
        },
        W = c.interpolate({
          inputRange: [0, 1],
          outputRange: [0, w]
        });
      return f.default.createElement(b.View, {
        style: [y.default.container, {
          backgroundColor: P
        }]
      }, f.default.createElement(b.ScrollView, {
        style: y.default.nestedStyle,
        contentContainerStyle: [y.default.contentContainer, x],
        ref: function (n) {
          return t.scrollView = n;
        },
        onScrollEndDrag: function (n) {
          return t.currentXPosition = n.nativeEvent.contentOffset.x;
        },
        vertical: !1,
        horizontal: !0,
        bounces: !1,
        showsHorizontalScrollIndicator: !1
      }, s.map(function (o, c) {
        var s = l === c,
          v = o.title || "tab " + c;
        return f.default.createElement(b.TouchableOpacity, {
          key: v,
          accessible: !0,
          style: S,
          accessibilityLabel: v,
          accessibilityTraits: "button",
          activeOpacity: .9,
          onPress: function () {
            return t.goToPage(c);
          }
        }, f.default.createElement(b.View, {
          style: [y.default.tabContainer, h, s && T]
        }, t.renderIcon(o.icon, c), o.title && f.default.createElement(b.Text, {
          onLayout: function (o) {
            var l = o.nativeEvent.layout.width,
              s = (0, n.default)(C);
            s[c] = l, t.setState({
              tabUnderlineWidth: s
            });
          },
          style: [y.default.tabText, u, s && p]
        }, o.title)));
      }), f.default.createElement(b.Animated.View, {
        style: [V, {
          transform: [{
            translateX: W
          }]
        }]
      })));
    }
  }]), S;
}(f.default.PureComponent);
T.propTypes = {
  activeTab: p.number,
  goToPage: p.func,
  scrollValue: p.object,
  tabs: (0, p.arrayOf)((0, p.shape)({
    content: p.element,
    title: p.string,
    icon: (0, p.oneOfType)([p.element, p.func])
  })),
  tabTextStyle: (0, p.shape)({}),
  tabTextActiveStyle: (0, p.shape)({}),
  tabTextContainerStyle: (0, p.shape)({}),
  tabTextContainerActiveStyle: (0, p.shape)({}),
  tabsContainerBackgroundColor: p.string,
  tabWrapperStyle: b.ViewPropTypes.style,
  tabsContainerStyle: b.ViewPropTypes.style
};
var P = T;
e.default = P;
}
