/*!
 * module 1981
 * deps: [1,58,155,156,157,159,162,55,1982,69,2,2000,2001,2002,2003]
 */
export default function __module_1981__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  s = t(r(d[5])),
  c = t(r(d[6])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = v(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var c = l ? Object.getOwnPropertyDescriptor(t, s) : null;
      c && (c.get || c.set) ? Object.defineProperty(u, s, c) : u[s] = t[s];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[7])),
  p = t(r(d[8])),
  y = t(r(d[9])),
  h = r(d[10]);
function v(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (v = function (t) {
    return t ? o : n;
  })(t);
}
function C() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var w = r(d[11]),
  R = {
    star: {
      source: w,
      color: '#f1c40f',
      backgroundColor: 'white'
    },
    heart: {
      source: r(d[12]),
      color: '#e74c3c',
      backgroundColor: 'white'
    },
    rocket: {
      source: r(d[13]),
      color: '#2ecc71',
      backgroundColor: 'white'
    },
    bell: {
      source: r(d[14]),
      color: '#f39c12',
      backgroundColor: 'white'
    }
  },
  V = function (t) {
    (0, l.default)(V, t);
    var y,
      v,
      w = (y = V, v = C(), function () {
        var t,
          n = (0, c.default)(y);
        if (v) {
          var o = (0, c.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, s.default)(this, t);
      });
    function V(t) {
      var n;
      (0, o.default)(this, V);
      var u = (n = w.call(this, t)).props,
        l = u.onStartRating,
        s = u.onSwipeRating,
        c = u.onFinishRating,
        f = u.fractions,
        p = new h.Animated.ValueXY(),
        y = h.PanResponder.create({
          onStartShouldSetPanResponder: function () {
            return !0;
          },
          onPanResponderGrant: function (t, o) {
            var u = new h.Animated.ValueXY(),
              s = o.x0 - n.state.centerX + o.dx;
            if (u.setValue({
              x: s,
              y: 0
            }), n.state.isComponentMounted) {
              n.setState({
                position: u,
                value: s
              });
              var c = n.getCurrentRating(s);
              'function' == typeof l && l(c);
            }
          },
          onPanResponderMove: function (t, o) {
            var u = new h.Animated.ValueXY(),
              l = o.x0 - n.state.centerX + o.dx;
            if (u.setValue({
              x: l,
              y: 0
            }), n.state.isComponentMounted) {
              n.setState({
                position: u,
                value: l
              });
              var c = n.getCurrentRating(l);
              "function" == typeof s && s(c);
            }
          },
          onPanResponderRelease: function () {
            var t = n.getCurrentRating(n.state.value);
            t >= n.props.minValue && (f || n.setCurrentRating(t), 'function' == typeof c && c(t));
          }
        });
      return n.state = {
        panResponder: y,
        position: p,
        display: !1,
        isComponentMounted: !1
      }, n;
    }
    return (0, u.default)(V, [{
      key: "componentDidMount",
      value: function () {
        var t = this;
        try {
          this.setState({
            display: !0,
            isComponentMounted: !0
          }, function () {
            return t.setCurrentRating(t.props.startingValue);
          });
        } catch (t) {
          console.log(t);
        }
      }
    }, {
      key: "componentDidUpdate",
      value: function (t) {
        this.props.startingValue !== t.startingValue && this.setCurrentRating(this.props.startingValue);
      }
    }, {
      key: "handleLayoutChange",
      value: function () {
        var t = this;
        this.ratingRef.measure(function (n, o, u, l, s) {
          var c = u / 2,
            f = s % h.Dimensions.get("window").width;
          t.setState({
            centerX: f + c
          });
        });
      }
    }, {
      key: "getPrimaryViewStyle",
      value: function () {
        var t = this.state.position,
          n = this.props,
          o = n.imageSize,
          u = n.ratingCount,
          l = n.type,
          s = R[l].color,
          c = t.x.interpolate({
            inputRange: [o / 2 * -u, 0, u * (o / 2)],
            outputRange: [0, u * o / 2, u * o],
            extrapolate: 'clamp'
          }, {
            useNativeDriver: !0
          });
        return {
          backgroundColor: s,
          width: c,
          height: c ? o : 0
        };
      }
    }, {
      key: "getSecondaryViewStyle",
      value: function () {
        var t = this.state.position,
          n = this.props,
          o = n.imageSize,
          u = n.ratingCount,
          l = n.type,
          s = R[l].backgroundColor,
          c = t.x.interpolate({
            inputRange: [o / 2 * -u, 0, u * (o / 2)],
            outputRange: [u * o, u * o / 2, 0],
            extrapolate: 'clamp'
          }, {
            useNativeDriver: !0
          });
        return {
          backgroundColor: s,
          width: c,
          height: c ? o : 0
        };
      }
    }, {
      key: "renderRatings",
      value: function () {
        var t = this.props,
          n = t.imageSize,
          o = t.ratingCount,
          u = t.type,
          l = t.tintColor,
          s = R[u].source;
        return (0, p.default)(o, function (t) {
          return f.default.createElement(h.View, {
            key: t,
            style: b.starContainer
          }, f.default.createElement(h.Image, {
            source: s,
            style: {
              width: n,
              height: n,
              tintColor: l
            }
          }));
        });
      }
    }, {
      key: "getCurrentRating",
      value: function (t) {
        var n = this.props,
          o = n.fractions,
          u = n.imageSize,
          l = n.ratingCount,
          s = l / 2,
          c = this.props.minValue ? this.props.minValue : 0;
        if (t > l * u / 2) c = l;else if (t < -l * u / 2) c = this.props.minValue ? this.props.minValue : 0;else if (t <= u || t > u) {
          c = s + t / u, c = o ? Number(c.toFixed(o)) : Math.ceil(c);
        } else c = o ? Number(s.toFixed(o)) : Math.ceil(s);
        return this.props.jumpValue > 0 && this.props.jumpValue < this.props.ratingCount ? Math.ceil(c * (1 / this.props.jumpValue)) / (1 / this.props.jumpValue) : c;
      }
    }, {
      key: "setCurrentRating",
      value: function (t) {
        var n = this.props,
          o = n.imageSize,
          u = n.ratingCount,
          l = null;
        l = t > u ? u * o / 2 : t < 0 ? -u * o / 2 : t < u / 2 || t > u / 2 ? (t - u / 2) * o : 0;
        var s = new h.Animated.ValueXY();
        s.setValue({
          x: l,
          y: 0
        }), this.state.isComponentMounted && this.setState({
          position: s,
          value: l
        });
      }
    }, {
      key: "displayCurrentRating",
      value: function () {
        var t = this.props,
          n = t.ratingCount,
          o = t.type,
          u = t.readonly,
          l = t.showReadOnlyText,
          s = t.ratingTextColor || R[o].color;
        return f.default.createElement(h.View, {
          style: b.showRatingView
        }, f.default.createElement(h.View, {
          style: b.ratingView
        }, f.default.createElement(h.Text, {
          style: [b.ratingText, {
            color: s
          }]
        }, "Rating:", ' '), f.default.createElement(h.Text, {
          style: [b.currentRatingText, {
            color: s
          }]
        }, this.getCurrentRating(this.state.value)), f.default.createElement(h.Text, {
          style: [b.maxRatingText, {
            color: s
          }]
        }, "/", n)), f.default.createElement(h.View, null, u && l && f.default.createElement(h.Text, {
          style: [b.readonlyLabel, {
            color: s
          }]
        }, "(readonly)")));
      }
    }, {
      key: "render",
      value: function () {
        var t = this,
          o = this.props,
          u = o.readonly,
          l = o.type,
          s = o.ratingImage,
          c = o.ratingColor,
          p = o.ratingBackgroundColor,
          y = o.style,
          v = o.showRating;
        if ('custom' === l) {
          var C = {
            source: s,
            color: c,
            backgroundColor: p
          };
          R.custom = C;
        }
        return this.state.display ? f.default.createElement(h.View, {
          pointerEvents: u ? 'none' : 'auto',
          style: y
        }, v && this.displayCurrentRating(), f.default.createElement(h.View, (0, n.default)({
          style: b.starsWrapper
        }, this.state.panResponder.panHandlers), f.default.createElement(h.View, {
          style: b.starsInsideWrapper,
          onLayout: function (n) {
            t.handleLayoutChange(n);
          },
          ref: function (n) {
            t.ratingRef = n;
          }
        }, f.default.createElement(h.Animated.View, {
          style: this.getPrimaryViewStyle()
        }), f.default.createElement(h.Animated.View, {
          style: this.getSecondaryViewStyle()
        })), this.renderRatings())) : null;
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        this.setState({
          isComponentMounted: !1
        });
      }
    }]), V;
  }(f.Component);
e.default = V, V.defaultProps = {
  type: 'star',
  ratingImage: w,
  ratingColor: '#f1c40f',
  ratingBackgroundColor: 'white',
  ratingCount: 5,
  showReadOnlyText: !0,
  imageSize: 40,
  minValue: 0,
  jumpValue: 0
};
var b = h.StyleSheet.create({
  starsWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  starsInsideWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  showRatingView: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 5
  },
  ratingView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 5
  },
  ratingText: {
    fontSize: 15,
    textAlign: 'center',
    fontFamily: 'ios' === h.Platform.OS ? 'Trebuchet MS' : null,
    color: '#34495e'
  },
  readonlyLabel: {
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 12,
    textAlign: 'center',
    fontFamily: 'ios' === h.Platform.OS ? 'Trebuchet MS' : null,
    color: '#34495a'
  },
  currentRatingText: {
    fontSize: 30,
    textAlign: 'center',
    fontFamily: 'ios' === h.Platform.OS ? 'Trebuchet MS' : null
  },
  maxRatingText: {
    fontSize: 18,
    textAlign: 'center',
    fontFamily: 'ios' === h.Platform.OS ? 'Trebuchet MS' : null,
    color: '#34495e'
  }
});
V.propTypes = {
  type: y.default.string,
  ratingImage: y.default.node,
  ratingColor: y.default.string,
  ratingBackgroundColor: y.default.string,
  ratingCount: y.default.number,
  ratingTextColor: y.default.string,
  imageSize: y.default.number,
  onStartRating: y.default.func,
  onFinishRating: y.default.func,
  showRating: y.default.bool,
  style: y.default.object,
  readonly: y.default.bool,
  showReadOnlyText: y.default.bool,
  startingValue: y.default.number,
  fractions: function (t, n, o) {
    if (t[n]) {
      var u = t[n];
      return 'number' == typeof u ? u >= 0 && u <= 20 ? null : new Error("`" + n + "` in `" + o + "` must be between 0 and 20") : new Error("`" + n + "` in `" + o + "` must be a number");
    }
  },
  minValue: y.default.number
};
}
