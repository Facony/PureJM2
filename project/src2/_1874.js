/*!
 * module 1874
 * deps: [1,155,156,157,159,162,55,2,69,1872,1875,1881,1882,1886,1901,1902]
 */
export default function __module_1874__(g,r,i,a,m,e,d) {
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
  p = r(d[7]),
  f = r(d[8]),
  h = t(r(d[9])),
  y = r(d[10]),
  b = t(r(d[11])),
  T = r(d[12]),
  v = t(r(d[13]));
function E() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var P = p.Animated.event,
  H = p.Animated.ValueXY,
  R = 31,
  I = 27,
  B = function (t) {
    (0, l.default)(k, t);
    var f,
      v,
      B = (f = k, v = E(), function () {
        var t,
          n = (0, s.default)(f);
        if (v) {
          var o = (0, s.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, u.default)(this, t);
      });
    function k(t) {
      var o;
      return (0, n.default)(this, k), (o = B.call(this, t)).setHeaderSize = function (t) {
        return o.setState({
          headerLayout: t
        });
      }, o.renderAvatarHeader = function () {
        var t = o.props,
          n = t.leftTopIconOnPress,
          l = t.leftTopIcon,
          u = t.rightTopIcon,
          s = t.rightTopIconOnPress,
          f = t.image,
          h = t.backgroundColor,
          T = t.title,
          v = [o.scrollPosition(30), o.scrollPosition(40), o.scrollPosition(70)],
          E = v[0],
          P = v[1],
          H = v[2],
          R = [o.scrollPosition(50), o.scrollPosition(60), o.scrollPosition(75)],
          I = R[0],
          B = R[1],
          k = R[2],
          x = o.scrollY.y.interpolate({
            inputRange: [0, E, P, H],
            outputRange: [0, 0, .5, 1],
            extrapolate: 'clamp'
          }),
          S = o.scrollY.y.interpolate({
            inputRange: [0, I, B, k],
            outputRange: [0, 0, .5, 1],
            extrapolate: 'clamp'
          });
        return c.default.createElement(p.View, {
          style: [b.default.headerWrapper, b.default.userModalHeader, {
            backgroundColor: h
          }]
        }, c.default.createElement(p.View, {
          style: b.default.headerMenu
        }, c.default.createElement(p.TouchableOpacity, {
          hitSlop: y.sizes.hitSlop,
          onPress: n,
          style: b.default.leftHeaderButton
        }, c.default.createElement(p.Image, {
          style: b.default.icon,
          resizeMode: "contain",
          source: l
        })), c.default.createElement(p.View, {
          style: b.default.headerTitleContainer
        }, c.default.createElement(p.Animated.Image, {
          source: f,
          style: [b.default.headerPic, {
            opacity: x
          }]
        }), c.default.createElement(p.Animated.Text, {
          numberOfLines: 1,
          style: [b.default.headerTitle, {
            opacity: S
          }]
        }, T)), c.default.createElement(p.TouchableOpacity, {
          hitSlop: y.sizes.hitSlop,
          onPress: s,
          style: b.default.rightHeaderButton
        }, c.default.createElement(p.Image, {
          style: b.default.icon,
          resizeMode: "contain",
          source: u
        }))));
      }, o.renderHeader = function () {
        return (o.props.header || o.renderAvatarHeader)();
      }, o.renderAvatarForeground = function () {
        var t = o.props,
          n = t.image,
          l = t.subtitle,
          u = t.title,
          s = y.constants.responsiveWidth(18),
          f = y.constants.responsiveWidth(12),
          h = [o.scrollPosition(I), o.scrollPosition(R)],
          T = h[0],
          v = h[1],
          E = [o.scrollPosition(40), o.scrollPosition(50)],
          P = E[0],
          H = E[1],
          B = [o.scrollPosition(60), o.scrollPosition(70)],
          k = B[0],
          x = B[1],
          S = o.scrollY.y.interpolate({
            inputRange: [0, T, v],
            outputRange: [1, .8, 0],
            extrapolate: 'clamp'
          }),
          O = o.scrollY.y.interpolate({
            inputRange: [0, T, v],
            outputRange: [s, s, f],
            extrapolate: 'clamp'
          }),
          A = o.scrollY.y.interpolate({
            inputRange: [0, P, H],
            outputRange: [1, 1, 0],
            extrapolate: 'clamp'
          }),
          C = o.scrollY.y.interpolate({
            inputRange: [0, k, x],
            outputRange: [1, 1, 0],
            extrapolate: 'clamp'
          });
        return c.default.createElement(p.View, {
          style: b.default.foreground
        }, c.default.createElement(p.Animated.View, {
          style: {
            opacity: S
          }
        }, c.default.createElement(p.Animated.Image, {
          source: n,
          style: [b.default.profilePic, {
            width: O,
            height: O
          }]
        })), c.default.createElement(p.Animated.View, {
          style: [b.default.messageContainer, b.default.userModalMessageContainer, {
            opacity: A
          }]
        }, c.default.createElement(p.Text, {
          numberOfLines: 2,
          style: [b.default.message, b.default.foregroundTitle]
        }, u)), c.default.createElement(p.Animated.View, {
          style: [b.default.infoContainer, {
            opacity: C
          }]
        }, c.default.createElement(p.Text, {
          style: b.default.infoText
        }, l)));
      }, o.renderForeground = function () {
        return (o.props.foreground || o.renderAvatarForeground)();
      }, o.renderBackground = function () {
        var t = o.state.headerLayout.height,
          n = o.props,
          l = n.backgroundColor,
          u = n.hasBorderRadius,
          s = o.scrollY.y.interpolate({
            inputRange: [0, t],
            outputRange: [80, 0],
            extrapolate: 'extend'
          }),
          f = u ? s : 0;
        return c.default.createElement(p.Animated.View, {
          style: [b.default.background, {
            borderBottomRightRadius: f,
            backgroundColor: l
          }]
        });
      }, o.state = {
        headerLayout: {
          height: 0
        }
      }, o.scrollY = new H(), o;
    }
    return (0, o.default)(k, [{
      key: "scrollPosition",
      value: function (t) {
        var n = this.state.headerLayout.height;
        return y.constants.scrollPosition(n, t);
      }
    }, {
      key: "render",
      value: function () {
        var t = this.props,
          n = t.backgroundColor,
          o = t.backgroundImage,
          l = t.renderBody,
          u = t.headerHeight,
          s = t.snapToEdge,
          f = t.bounces,
          b = t.scrollEvent,
          v = t.parallaxHeight,
          E = t.snapStartThreshold,
          H = t.snapStopThreshold,
          R = t.snapValue,
          I = t.transparentHeader;
        return c.default.createElement(c.default.Fragment, null, c.default.createElement(p.StatusBar, {
          backgroundColor: n,
          barStyle: "light-content"
        }), c.default.createElement(h.default, {
          foreground: this.renderForeground(),
          header: this.renderHeader(),
          deviceWidth: y.constants.deviceWidth,
          scrollEvent: P([{
            nativeEvent: {
              contentOffset: {
                y: this.scrollY.y
              }
            }
          }], {
            useNativeDriver: !1,
            listener: function (t) {
              return b && b(t);
            }
          }),
          headerSize: this.setHeaderSize,
          headerHeight: u,
          background: this.renderBackground(),
          backgroundImage: o,
          bounces: f,
          snapToEdge: s,
          parallaxHeight: v,
          transparentHeader: I,
          snapStartThreshold: E,
          snapStopThreshold: H,
          snapValue: R
        }, l(T.Brandon)));
      }
    }]), k;
  }(c.default.Component);
B.propTypes = {
  hasBorderRadius: f.bool,
  bounces: f.bool,
  snapToEdge: f.bool,
  leftTopIconOnPress: f.func,
  rightTopIconOnPress: f.func,
  leftTopIcon: f.number,
  rightTopIcon: f.number,
  backgroundColor: f.string,
  headerHeight: f.number,
  backgroundImage: p.Image.propTypes.source,
  title: f.string,
  subtitle: f.string,
  image: p.Image.propTypes.source,
  renderBody: f.func,
  scrollEvent: f.func,
  parallaxHeight: f.number,
  foreground: f.func,
  header: f.func,
  snapStartThreshold: (0, f.oneOfType)([f.bool, f.number]),
  snapStopThreshold: (0, f.oneOfType)([f.bool, f.number]),
  snapValue: (0, f.oneOfType)([f.bool, f.number]),
  transparentHeader: f.bool
}, B.defaultProps = {
  leftTopIconOnPress: function () {},
  rightTopIconOnPress: function () {},
  leftTopIcon: r(d[14]),
  rightTopIcon: r(d[15]),
  backgroundColor: T.Brandon.color,
  headerHeight: y.sizes.userModalHeaderHeight,
  backgroundImage: null,
  title: T.Brandon.author,
  subtitle: T.Brandon.about,
  image: T.Brandon.image,
  renderBody: function (t) {
    return c.default.createElement(v.default, {
      user: t
    });
  },
  bounces: !0,
  snapToEdge: !0,
  hasBorderRadius: !0,
  parallaxHeight: y.sizes.userScreenParallaxHeader,
  transparentHeader: !1
};
var k = B;
e.default = k;
}
