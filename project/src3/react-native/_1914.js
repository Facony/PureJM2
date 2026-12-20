/*!
 * module 1914
 * deps: [1,155,156,157,159,162,55,2,69,1872,1875,1882,1915,1916,1917,1901,1902]
 */
export default function __module_1914__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  c = t(r(d[5])),
  s = t(r(d[6])),
  f = r(d[7]),
  p = r(d[8]),
  h = t(r(d[9])),
  y = r(d[10]),
  b = r(d[11]),
  E = t(r(d[12])),
  T = r(d[13]);
function v() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var P = f.Animated.event,
  I = f.Animated.ValueXY,
  R = function (t) {
    (0, l.default)(B, t);
    var p,
      T,
      R = (p = B, T = v(), function () {
        var t,
          n = (0, c.default)(p);
        if (T) {
          var o = (0, c.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, u.default)(this, t);
      });
    function B(t) {
      var o;
      return (0, n.default)(this, B), (o = R.call(this, t)).setHeaderSize = function (t) {
        return o.setState({
          headerLayout: t
        });
      }, o.scrollPosition = function (t) {
        var n = o.state.headerLayout;
        return y.constants.scrollPosition(n.height, t);
      }, o.renderHeader = function (t) {
        var n = o.props,
          l = n.backgroundColor,
          u = n.leftTopIconOnPress,
          c = n.rightTopIconOnPress,
          p = n.leftTopIcon,
          h = n.rightTopIcon,
          b = o.scrollY.y.interpolate({
            inputRange: [0, o.scrollPosition(60), o.scrollPosition(90)],
            outputRange: [0, 0, 1],
            extrapolate: 'clamp'
          });
        return s.default.createElement(f.View, {
          style: [E.default.headerWrapper, {
            backgroundColor: l
          }]
        }, s.default.createElement(f.View, {
          style: E.default.headerMenu
        }, s.default.createElement(f.TouchableOpacity, {
          hitSlop: y.sizes.hitSlop,
          onPress: u
        }, s.default.createElement(f.Image, {
          style: E.default.icon,
          resizeMode: "contain",
          source: p
        })), s.default.createElement(f.Animated.View, {
          style: [E.default.headerTitleContainer, {
            opacity: b
          }]
        }, s.default.createElement(f.Text, {
          style: E.default.headerTitle
        }, t.label)), s.default.createElement(f.TouchableOpacity, {
          hitSlop: y.sizes.hitSlop,
          onPress: c
        }, s.default.createElement(f.Image, {
          style: E.default.icon,
          resizeMode: "contain",
          source: h
        }))));
      }, o.renderForeground = function (t) {
        var n = t.labelColor,
          l = o.props,
          u = l.image,
          c = l.title,
          p = l.tag,
          h = l.iconNumber,
          y = o.scrollY.y.interpolate({
            inputRange: [0, o.scrollPosition(19), o.scrollPosition(25)],
            outputRange: [1, .8, 0],
            extrapolate: 'clamp'
          }),
          b = o.scrollY.y.interpolate({
            inputRange: [0, o.scrollPosition(45), o.scrollPosition(55)],
            outputRange: [1, .8, 0],
            extrapolate: 'clamp'
          }),
          T = o.scrollY.y.interpolate({
            inputRange: [0, o.scrollPosition(55), o.scrollPosition(70)],
            outputRange: [1, .8, 0],
            extrapolate: 'clamp'
          });
        return s.default.createElement(f.View, {
          style: E.default.foreground
        }, s.default.createElement(f.Animated.View, {
          style: [E.default.foregroundTitle, {
            opacity: y,
            labelColor: n
          }]
        }, s.default.createElement(f.Text, {
          style: E.default.foregroundText
        }, p)), s.default.createElement(f.Animated.View, {
          style: [E.default.messageContainer, {
            opacity: b
          }]
        }, s.default.createElement(f.Text, {
          numberOfLines: 3,
          style: E.default.message
        }, c)), s.default.createElement(f.Animated.View, {
          style: [E.default.infoContainer, {
            opacity: T
          }]
        }, s.default.createElement(f.View, {
          style: E.default.iconContainer
        }, s.default.createElement(f.Image, {
          source: r(d[14]),
          style: E.default.icon
        }), s.default.createElement(f.Text, {
          style: E.default.number
        }, h)), s.default.createElement(f.View, {
          style: E.default.footerContainer
        }, s.default.createElement(f.Image, {
          source: u,
          style: E.default.authorPhoto,
          resizeMode: "contain"
        }), s.default.createElement(f.Text, {
          numberOfLines: 1,
          style: E.default.authorName
        }, t.author))));
      }, o.renderBackground = function () {
        var t = o.props,
          n = t.hasBorderRadius,
          l = t.backgroundColor,
          u = o.state.headerLayout.height,
          c = n && o.scrollY.y.interpolate({
            inputRange: [0, u],
            outputRange: [80, 0],
            extrapolate: 'extend'
          });
        return s.default.createElement(f.Animated.View, {
          style: [E.default.background, {
            borderBottomRightRadius: c,
            backgroundColor: l
          }]
        });
      }, o.state = {
        headerLayout: {
          height: 0
        }
      }, o.scrollY = new I(), o;
    }
    return (0, o.default)(B, [{
      key: "render",
      value: function () {
        var t = b.Brandon,
          n = this.props,
          o = n.backgroundColor,
          l = n.backgroundImage,
          u = n.renderBody,
          c = n.headerHeight,
          p = n.snapToEdge,
          E = n.bounces;
        return s.default.createElement(s.default.Fragment, null, s.default.createElement(f.StatusBar, {
          barStyle: "light-content",
          backgroundColor: o,
          translucent: !0
        }), s.default.createElement(h.default, {
          foreground: this.renderForeground(t),
          header: this.renderHeader(t),
          deviceWidth: y.constants.deviceWidth,
          parallaxHeight: y.sizes.cardScreenParallaxHeader,
          scrollEvent: P([{
            nativeEvent: {
              contentOffset: {
                y: this.scrollY.y
              }
            }
          }], {
            useNativeDriver: !1
          }),
          headerSize: this.setHeaderSize,
          headerHeight: c,
          background: this.renderBackground(t),
          snapToEdge: p,
          bounces: E,
          backgroundImage: l
        }, u(t)));
      }
    }]), B;
  }(s.default.Component);
R.propTypes = {
  leftTopIconOnPress: p.func,
  rightTopIconOnPress: p.func,
  leftTopIcon: p.number,
  rightTopIcon: p.number,
  backgroundColor: p.string,
  headerHeight: p.number,
  backgroundImage: f.Image.propTypes.source,
  title: p.string,
  tag: p.string,
  image: f.Image.propTypes.source,
  renderBody: p.func,
  bounces: p.bool,
  snapToEdge: p.bool,
  hasBorderRadius: p.bool,
  iconNumber: p.number
}, R.defaultProps = {
  leftTopIconOnPress: function () {},
  rightTopIconOnPress: function () {},
  leftTopIcon: r(d[15]),
  rightTopIcon: r(d[16]),
  backgroundColor: b.Brandon.color,
  headerHeight: y.sizes.cardScreenHeaderHeight,
  backgroundImage: null,
  tag: b.Brandon.type,
  title: b.Brandon.label,
  image: b.Brandon.image,
  renderBody: T.renderContent,
  bounces: !0,
  snapToEdge: !0,
  hasBorderRadius: !0,
  iconNumber: b.Brandon.cardsAmount
};
var B = R;
e.default = B;
}
