/*!
 * module 2058
 * deps: [55,2,69]
 */
export default function __module_2058__(g,r,i,a,m,e,d) {
'use strict';

Object.defineProperty(e, "__esModule", {
  value: !0
});
var t = "src/Slider.js",
  n = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var o = arguments[n];
      for (var u in o) Object.prototype.hasOwnProperty.call(o, u) && (t[u] = o[u]);
    }
    return t;
  },
  o = function () {
    function t(t, n) {
      for (var o = 0; o < n.length; o++) {
        var u = n[o];
        u.enumerable = u.enumerable || !1, u.configurable = !0, "value" in u && (u.writable = !0), Object.defineProperty(t, u.key, u);
      }
    }
    return function (n, o, u) {
      return o && t(n.prototype, o), u && t(n, u), n;
    };
  }(),
  u = r(d[0]),
  l = c(u),
  h = r(d[1]),
  s = c(r(d[2]));
function c(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function p(t, n) {
  var o = {};
  for (var u in t) n.indexOf(u) >= 0 || Object.prototype.hasOwnProperty.call(t, u) && (o[u] = t[u]);
  return o;
}
function f(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function b(t, n) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !n || "object" != typeof n && "function" != typeof n ? t : n;
}
function _(t, n) {
  if ("function" != typeof n && null !== n) throw new TypeError("Super expression must either be null or a function, not " + typeof n);
  t.prototype = Object.create(n && n.prototype, {
    constructor: {
      value: t,
      enumerable: !1,
      writable: !0,
      configurable: !0
    }
  }), n && (Object.setPrototypeOf ? Object.setPrototypeOf(t, n) : t.__proto__ = n);
}
function T(t, n, o, u) {
  this.x = t, this.y = n, this.width = o, this.height = u;
}
T.prototype.containsPoint = function (t, n) {
  return t >= this.x && n >= this.y && t <= this.x + this.width && n <= this.y + this.height;
};
var S = {
    spring: {
      friction: 7,
      tension: 100
    },
    timing: {
      duration: 150,
      easing: h.Easing.inOut(h.Easing.ease),
      delay: 0
    }
  },
  y = function (s) {
    function c() {
      var o, u, s;
      f(this, c);
      for (var p = arguments.length, _ = Array(p), y = 0; y < p; y++) _[y] = arguments[y];
      return u = s = b(this, (o = Object.getPrototypeOf(c)).call.apply(o, [this].concat(_))), s.state = {
        containerSize: {
          width: 0,
          height: 0
        },
        trackSize: {
          width: 0,
          height: 0
        },
        thumbSize: {
          width: 0,
          height: 0
        },
        allMeasured: !1,
        value: new h.Animated.Value(s.props.value)
      }, s._handleStartShouldSetPanResponder = function (t) {
        return s._thumbHitTest(t);
      }, s._handlePanResponderGrant = function () {
        s._previousLeft = s._getThumbLeft(s._getCurrentValue()), s._fireChangeEvent('onSlidingStart');
      }, s._handlePanResponderMove = function (t, n) {
        s.props.disabled || (s._setCurrentValue(s._getValue(n)), s._fireChangeEvent('onValueChange'));
      }, s._handlePanResponderEnd = function (t, n) {
        s.props.disabled || (s._setCurrentValue(s._getValue(n)), s._fireChangeEvent('onSlidingComplete'));
      }, s._measureContainer = function (t) {
        s._handleMeasure('containerSize', t);
      }, s._measureTrack = function (t) {
        s._handleMeasure('trackSize', t);
      }, s._measureThumb = function (t) {
        s._handleMeasure('thumbSize', t);
      }, s._handleMeasure = function (t, n) {
        var o = n.nativeEvent.layout,
          u = o.width,
          l = o.height,
          h = {
            width: u,
            height: l
          },
          c = "_" + t,
          p = s[c];
        p && u === p.width && l === p.height || (s[c] = h, s._containerSize && s._trackSize && s._thumbSize && s.setState({
          containerSize: s._containerSize,
          trackSize: s._trackSize,
          thumbSize: s._thumbSize,
          allMeasured: !0
        }));
      }, s._getRatio = function (t) {
        return (t - s.props.minimumValue) / (s.props.maximumValue - s.props.minimumValue);
      }, s._getThumbLeft = function (t) {
        return s._getRatio(t) * (s.state.containerSize.width - s.state.thumbSize.width);
      }, s._getValue = function (t) {
        var n = s.state.containerSize.width - s.state.thumbSize.width,
          o = (s._previousLeft + t.dx) / n;
        return s.props.step ? Math.max(s.props.minimumValue, Math.min(s.props.maximumValue, s.props.minimumValue + Math.round(o * (s.props.maximumValue - s.props.minimumValue) / s.props.step) * s.props.step)) : Math.max(s.props.minimumValue, Math.min(s.props.maximumValue, o * (s.props.maximumValue - s.props.minimumValue) + s.props.minimumValue));
      }, s._getCurrentValue = function () {
        return s.state.value.__getValue();
      }, s._setCurrentValue = function (t) {
        s.state.value.setValue(t);
      }, s._setCurrentValueAnimated = function (t) {
        var o = s.props.animationType,
          u = n({}, S[o], s.props.animationConfig, {
            toValue: t
          });
        h.Animated[o](s.state.value, u).start();
      }, s._fireChangeEvent = function (t) {
        s.props[t] && s.props[t](s._getCurrentValue());
      }, s._getTouchOverflowSize = function () {
        var t = s.state,
          n = s.props,
          o = {};
        return !0 === t.allMeasured && (o.width = Math.max(0, n.thumbTouchSize.width - t.thumbSize.width), o.height = Math.max(0, n.thumbTouchSize.height - t.containerSize.height)), o;
      }, s._getTouchOverflowStyle = function () {
        var t = s._getTouchOverflowSize(),
          n = t.width,
          o = t.height,
          u = {};
        if (void 0 !== n && void 0 !== o) {
          var l = -o / 2;
          u.marginTop = l, u.marginBottom = l;
          var h = -n / 2;
          u.marginLeft = h, u.marginRight = h;
        }
        return !0 === s.props.debugTouchArea && (u.backgroundColor = 'orange', u.opacity = .5), u;
      }, s._thumbHitTest = function (t) {
        var n = t.nativeEvent;
        return s._getThumbTouchRect().containsPoint(n.locationX, n.locationY);
      }, s._getThumbTouchRect = function () {
        var t = s.state,
          n = s.props,
          o = s._getTouchOverflowSize();
        return new T(o.width / 2 + s._getThumbLeft(s._getCurrentValue()) + (t.thumbSize.width - n.thumbTouchSize.width) / 2, o.height / 2 + (t.containerSize.height - n.thumbTouchSize.height) / 2, n.thumbTouchSize.width, n.thumbTouchSize.height);
      }, s._renderDebugThumbTouchRect = function (n) {
        var o = s._getThumbTouchRect(),
          u = {
            left: n,
            top: o.y,
            width: o.width,
            height: o.height
          };
        return l.default.createElement(h.Animated.View, {
          style: [v.debugThumbTouchArea, u],
          pointerEvents: "none",
          __source: {
            fileName: t,
            lineNumber: 496
          }
        });
      }, s._renderThumbImage = function () {
        var n = s.props.thumbImage;
        if (n) return l.default.createElement(h.Image, {
          source: n,
          __source: {
            fileName: t,
            lineNumber: 508
          }
        });
      }, b(s, u);
    }
    return _(c, u.PureComponent), o(c, [{
      key: "componentWillMount",
      value: function () {
        this._panResponder = h.PanResponder.create({
          onStartShouldSetPanResponder: this._handleStartShouldSetPanResponder,
          onMoveShouldSetPanResponder: this._handleMoveShouldSetPanResponder,
          onPanResponderGrant: this._handlePanResponderGrant,
          onPanResponderMove: this._handlePanResponderMove,
          onPanResponderRelease: this._handlePanResponderEnd,
          onPanResponderTerminationRequest: this._handlePanResponderRequestEnd,
          onPanResponderTerminate: this._handlePanResponderEnd
        });
      }
    }, {
      key: "componentWillReceiveProps",
      value: function (t) {
        var n = t.value;
        this.props.value !== n && (this.props.animateTransitions ? this._setCurrentValueAnimated(n) : this._setCurrentValue(n));
      }
    }, {
      key: "render",
      value: function () {
        var o = this.props,
          u = o.minimumValue,
          s = o.maximumValue,
          c = o.minimumTrackTintColor,
          f = o.maximumTrackTintColor,
          b = o.thumbTintColor,
          _ = (o.thumbImage, o.styles),
          T = o.style,
          S = o.trackStyle,
          y = o.thumbStyle,
          w = o.debugTouchArea,
          V = p(o, ["minimumValue", "maximumValue", "minimumTrackTintColor", "maximumTrackTintColor", "thumbTintColor", "thumbImage", "styles", "style", "trackStyle", "thumbStyle", "debugTouchArea"]),
          C = this.state,
          R = C.value,
          k = C.containerSize,
          z = (C.trackSize, C.thumbSize),
          P = C.allMeasured,
          x = _ || v,
          E = R.interpolate({
            inputRange: [u, s],
            outputRange: [0, k.width - z.width]
          }),
          M = {};
        P || (M.opacity = 0);
        var A = n({
            position: 'absolute',
            width: h.Animated.add(E, z.width / 2),
            backgroundColor: c
          }, M),
          O = this._getTouchOverflowStyle();
        return l.default.createElement(h.View, n({}, V, {
          style: [x.container, T],
          onLayout: this._measureContainer,
          __source: {
            fileName: t,
            lineNumber: 255
          }
        }), l.default.createElement(h.View, {
          style: [{
            backgroundColor: f
          }, x.track, S],
          renderToHardwareTextureAndroid: !0,
          onLayout: this._measureTrack,
          __source: {
            fileName: t,
            lineNumber: 256
          }
        }), l.default.createElement(h.Animated.View, {
          renderToHardwareTextureAndroid: !0,
          style: [x.track, S, A],
          __source: {
            fileName: t,
            lineNumber: 260
          }
        }), l.default.createElement(h.Animated.View, {
          onLayout: this._measureThumb,
          renderToHardwareTextureAndroid: !0,
          style: [{
            backgroundColor: b
          }, x.thumb, y, n({
            transform: [{
              translateX: E
            }, {
              translateY: 0
            }]
          }, M)],
          __source: {
            fileName: t,
            lineNumber: 263
          }
        }, this._renderThumbImage()), l.default.createElement(h.View, n({
          renderToHardwareTextureAndroid: !0,
          style: [v.touchArea, O]
        }, this._panResponder.panHandlers, {
          __source: {
            fileName: t,
            lineNumber: 280
          }
        }), !0 === w && this._renderDebugThumbTouchRect(E)));
      }
    }, {
      key: "_getPropsForComponentUpdate",
      value: function (t) {
        t.value, t.onValueChange, t.onSlidingStart, t.onSlidingComplete, t.style, t.trackStyle, t.thumbStyle;
        return p(t, ["value", "onValueChange", "onSlidingStart", "onSlidingComplete", "style", "trackStyle", "thumbStyle"]);
      }
    }, {
      key: "_handleMoveShouldSetPanResponder",
      value: function () {
        return !1;
      }
    }, {
      key: "_handlePanResponderRequestEnd",
      value: function (t, n) {
        return !1;
      }
    }]), c;
  }();
y.propTypes = {
  value: s.default.number,
  disabled: s.default.bool,
  minimumValue: s.default.number,
  maximumValue: s.default.number,
  step: s.default.number,
  minimumTrackTintColor: s.default.string,
  maximumTrackTintColor: s.default.string,
  thumbTintColor: s.default.string,
  thumbTouchSize: s.default.shape({
    width: s.default.number,
    height: s.default.number
  }),
  onValueChange: s.default.func,
  onSlidingStart: s.default.func,
  onSlidingComplete: s.default.func,
  style: h.ViewPropTypes.style,
  trackStyle: h.ViewPropTypes.style,
  thumbStyle: h.ViewPropTypes.style,
  thumbImage: h.Image.propTypes.source,
  debugTouchArea: s.default.bool,
  animateTransitions: s.default.bool,
  animationType: s.default.oneOf(['spring', 'timing']),
  animationConfig: s.default.object
}, y.defaultProps = {
  value: 0,
  minimumValue: 0,
  maximumValue: 1,
  step: 0,
  minimumTrackTintColor: '#3f3f3f',
  maximumTrackTintColor: '#b3b3b3',
  thumbTintColor: '#343434',
  thumbTouchSize: {
    width: 40,
    height: 40
  },
  debugTouchArea: !1,
  animationType: 'timing'
}, e.default = y;
var v = h.StyleSheet.create({
  container: {
    height: 40,
    justifyContent: 'center'
  },
  track: {
    height: 4,
    borderRadius: 2
  },
  thumb: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10
  },
  touchArea: {
    position: 'absolute',
    backgroundColor: 'transparent',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  },
  debugThumbTouchArea: {
    position: 'absolute',
    backgroundColor: 'green',
    opacity: .5
  }
});
}
