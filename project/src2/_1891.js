/*!
 * module 1891
 * deps: [1,155,156,157,159,162,55,2,69,1892,1875,1900,1888,1882,1901,1902]
 */
export default function __module_1891__(g,r,i,a,m,e,d) {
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
  f = r(d[7]),
  p = r(d[8]),
  h = t(r(d[9])),
  y = r(d[10]),
  v = t(r(d[11])),
  E = t(r(d[12])),
  P = r(d[13]);
function x() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var R = f.Animated.event,
  b = f.Animated.ValueXY,
  T = function (t) {
    (0, l.default)(S, t);
    var p,
      T,
      H = (p = S, T = x(), function () {
        var t,
          n = (0, s.default)(p);
        if (T) {
          var o = (0, s.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, u.default)(this, t);
      });
    function S(t) {
      var o;
      return (0, n.default)(this, S), (o = H.call(this, t)).setHeaderSize = function (t) {
        return o.setState({
          headerLayout: t
        });
      }, o.renderHeader = function () {
        var t = o.props,
          n = t.onPressCloseModal,
          l = t.user,
          u = [o.scrollPosition(30), o.scrollPosition(40), o.scrollPosition(70)],
          s = u[0],
          p = u[1],
          h = u[2],
          E = [o.scrollPosition(50), o.scrollPosition(60), o.scrollPosition(75)],
          P = E[0],
          x = E[1],
          R = E[2],
          b = o.scrollY.y.interpolate({
            inputRange: [0, s, p, h],
            outputRange: [0, 0, .5, 1],
            extrapolate: 'clamp'
          }),
          T = o.scrollY.y.interpolate({
            inputRange: [0, P, x, R],
            outputRange: [0, 0, .5, 1],
            extrapolate: 'clamp'
          });
        return c.default.createElement(f.View, {
          style: [v.default.headerWrapper, v.default.userModalHeader, {
            backgroundColor: l.color
          }]
        }, c.default.createElement(f.TouchableOpacity, {
          hitSlop: y.sizes.hitSlop,
          onPress: n
        }, c.default.createElement(f.Image, {
          style: v.default.icon,
          resizeMode: "contain",
          source: r(d[14])
        })), c.default.createElement(f.View, {
          style: v.default.headerMenu
        }, c.default.createElement(f.View, {
          style: v.default.headerTitleContainer
        }, c.default.createElement(f.Animated.Image, {
          source: l.image,
          style: [v.default.headerPic, {
            opacity: b
          }]
        }), c.default.createElement(f.Animated.Text, {
          style: [v.default.headerTitle, {
            opacity: T
          }]
        }, l.author))), c.default.createElement(f.TouchableOpacity, {
          hitSlop: y.sizes.hitSlop
        }, c.default.createElement(f.Image, {
          style: v.default.icon,
          resizeMode: "contain",
          source: r(d[15])
        })));
      }, o.renderForeground = function () {
        var t = o.props.user,
          n = y.constants.responsiveWidth(18),
          l = y.constants.responsiveWidth(12),
          u = [o.scrollPosition(27), o.scrollPosition(31)],
          s = u[0],
          p = u[1],
          h = [o.scrollPosition(40), o.scrollPosition(50)],
          E = h[0],
          P = h[1],
          x = [o.scrollPosition(60), o.scrollPosition(70)],
          R = x[0],
          b = x[1],
          T = o.scrollY.y.interpolate({
            inputRange: [0, s, p],
            outputRange: [1, .8, 0],
            extrapolate: 'clamp'
          }),
          H = o.scrollY.y.interpolate({
            inputRange: [0, s, p],
            outputRange: [n, n, l],
            extrapolate: 'clamp'
          }),
          S = o.scrollY.y.interpolate({
            inputRange: [0, E, P],
            outputRange: [1, 1, 0],
            extrapolate: 'clamp'
          }),
          C = o.scrollY.y.interpolate({
            inputRange: [0, R, b],
            outputRange: [1, 1, 0],
            extrapolate: 'clamp'
          });
        return c.default.createElement(f.View, {
          style: v.default.foreground
        }, c.default.createElement(f.Animated.View, {
          style: {
            opacity: T
          }
        }, c.default.createElement(f.Animated.Image, {
          source: t.image,
          style: [v.default.profilePic, {
            width: H,
            height: H
          }]
        })), c.default.createElement(f.Animated.View, {
          style: [v.default.messageContainer, v.default.userModalMessageContainer, {
            opacity: S
          }]
        }, c.default.createElement(f.Text, {
          style: v.default.message
        }, t.author)), c.default.createElement(f.Animated.View, {
          style: [v.default.infoContainer, {
            opacity: C
          }]
        }, c.default.createElement(f.Text, {
          style: v.default.infoText
        }, t.about)));
      }, o.renderBackground = function () {
        var t = o.state.headerLayout.height,
          n = o.scrollY.y.interpolate({
            inputRange: [0, t],
            outputRange: [80, 0],
            extrapolate: 'extend'
          }),
          l = o.props.user;
        return c.default.createElement(f.Animated.View, {
          style: [v.default.background, {
            borderBottomRightRadius: n,
            backgroundColor: l.color
          }]
        });
      }, o.calcMargin = function () {
        var t = o.state.contentHeight,
          n = 0;
        return t ? y.constants.deviceHeight - t < 0 ? n : n = y.constants.deviceHeight - y.sizes.headerHeight - t : n;
      }, o.onLayoutContent = function (t) {
        o.setState({
          contentHeight: t.nativeEvent.layout.height
        });
      }, o.renderContent = function () {
        var t = f.Platform.select({
            ios: o.calcMargin(),
            android: 0
          }),
          n = P.Brandon,
          l = [{
            id: '4850294857',
            elements: n.cardsAmount,
            authorName: n.author,
            mainText: n.label,
            labelText: n.type,
            imageSource: n.image
          }];
        return c.default.createElement(f.View, {
          onLayout: o.onLayoutContent,
          style: [v.default.content, {
            marginBottom: t,
            paddingBottom: y.sizes.userScreenParallaxHeader
          }]
        }, c.default.createElement(f.Text, {
          style: v.default.contentText
        }, "Author's Quizes"), l.map(function (t) {
          return c.default.createElement(E.default, {
            key: t.id,
            elements: t.elements,
            authorName: t.authorName,
            mainText: t.mainText,
            labelText: t.labelText,
            imageSource: t.imageSource,
            onPress: function () {}
          });
        }));
      }, o.state = {
        headerLayout: {
          height: 0
        },
        contentHeight: 0
      }, o.scrollY = new b(), o;
    }
    return (0, o.default)(S, [{
      key: "scrollPosition",
      value: function (t) {
        var n = this.state.headerLayout.height;
        return y.constants.scrollPosition(n, t);
      }
    }, {
      key: "render",
      value: function () {
        var t = this.props.user;
        return c.default.createElement(c.default.Fragment, null, c.default.createElement(f.StatusBar, {
          backgroundColor: t.color,
          barStyle: "light-content"
        }), c.default.createElement(h.default, {
          foreground: this.renderForeground(),
          header: this.renderHeader(),
          deviceWidth: y.constants.deviceWidth,
          parallaxHeight: y.sizes.userScreenParallaxHeader,
          scrollEvent: R([{
            nativeEvent: {
              contentOffset: {
                y: this.scrollY.y
              }
            }
          }], {
            useNativeDriver: !1
          }),
          headerSize: this.setHeaderSize,
          headerHeight: y.sizes.userModalHeaderHeight,
          background: this.renderBackground()
        }, this.renderContent()));
      }
    }]), S;
  }(c.default.Component);
T.propTypes = {
  onPressCloseModal: p.func,
  user: (0, p.shape)({
    author: p.string,
    about: p.string,
    image: (0, p.oneOfType)([p.object, p.array, p.func, p.number])
  })
};
var H = T;
e.default = H;
}
