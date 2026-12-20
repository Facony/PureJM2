/*!
 * module 1965
 * deps: [1,448,456,481,58,161,157,159,162,155,156,55,69,2,1922]
 */
export default function __module_1965__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Slider = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  l = t(r(d[4])),
  h = t(r(d[5])),
  s = t(r(d[6])),
  c = t(r(d[7])),
  f = t(r(d[8])),
  p = t(r(d[9])),
  b = t(r(d[10])),
  v = t(r(d[11])),
  y = t(r(d[12])),
  S = r(d[13]),
  T = r(d[14]);
function V() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var k = S.Platform.select({
    web: 0,
    default: -1
  }),
  w = {
    spring: {
      friction: 7,
      tension: 100
    },
    timing: {
      duration: 150,
      easing: S.Easing.inOut(S.Easing.ease),
      delay: 0
    }
  },
  C = function (t, n, u) {
    return Math.max(Math.min(t, n), u);
  },
  R = function () {
    function t(n, u, o, l) {
      (0, p.default)(this, t), this.x = n, this.y = u, this.width = o, this.height = l;
    }
    return (0, b.default)(t, [{
      key: "containsPoint",
      value: function (t, n) {
        return t >= this.x && n >= this.y && t <= this.x + this.width && n <= this.y + this.height;
      }
    }]), t;
  }(),
  z = function (t) {
    (0, s.default)(z, t);
    var n,
      y,
      T = (n = z, y = V(), function () {
        var t,
          u = (0, f.default)(n);
        if (y) {
          var o = (0, f.default)(this).constructor;
          t = Reflect.construct(u, arguments, o);
        } else t = u.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function z(t) {
      var n;
      return (0, p.default)(this, z), (n = T.call(this, t)).measureContainer = function (t) {
        n.handleMeasure('containerSize', t);
      }, n.measureTrack = function (t) {
        n.handleMeasure('trackSize', t);
      }, n.measureThumb = function (t) {
        n.handleMeasure('thumbSize', t);
      }, n.state = {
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
        value: new S.Animated.Value(C(t.value, t.maximumValue, t.minimumValue))
      }, n.panResponder = S.PanResponder.create({
        onStartShouldSetPanResponder: n.handleStartShouldSetPanResponder.bind((0, h.default)(n)),
        onMoveShouldSetPanResponder: n.handleMoveShouldSetPanResponder.bind((0, h.default)(n)),
        onPanResponderGrant: n.handlePanResponderGrant.bind((0, h.default)(n)),
        onPanResponderMove: n.handlePanResponderMove.bind((0, h.default)(n)),
        onPanResponderRelease: n.handlePanResponderEnd.bind((0, h.default)(n)),
        onPanResponderTerminationRequest: n.handlePanResponderRequestEnd.bind((0, h.default)(n)),
        onPanResponderTerminate: n.handlePanResponderEnd.bind((0, h.default)(n))
      }), n.isVertical = 'vertical' === t.orientation, n;
    }
    return (0, b.default)(z, [{
      key: "componentDidUpdate",
      value: function (t) {
        var n = C(this.props.value, this.props.maximumValue, this.props.minimumValue);
        t.value !== n && (this.props.animateTransitions ? this.setCurrentValueAnimated(n) : this.setCurrentValue(n));
      }
    }, {
      key: "setCurrentValue",
      value: function (t) {
        this.state.value.setValue(t);
      }
    }, {
      key: "setCurrentValueAnimated",
      value: function (t) {
        var n = this.props.animationType,
          u = (0, l.default)({}, w[n], this.props.animationConfig, {
            toValue: t
          });
        S.Animated[n](this.state.value, u).start();
      }
    }, {
      key: "handleMoveShouldSetPanResponder",
      value: function () {
        return !1;
      }
    }, {
      key: "handlePanResponderGrant",
      value: function () {
        this._previousLeft = this.getThumbLeft(this.getCurrentValue()), this.fireChangeEvent('onSlidingStart');
      }
    }, {
      key: "handlePanResponderMove",
      value: function (t, n) {
        this.props.disabled || (this.setCurrentValue(this.getValue(n)), this.fireChangeEvent('onValueChange'));
      }
    }, {
      key: "handlePanResponderRequestEnd",
      value: function () {
        return !1;
      }
    }, {
      key: "handlePanResponderEnd",
      value: function (t, n) {
        this.props.disabled || (this.setCurrentValue(this.getValue(n)), this.fireChangeEvent('onSlidingComplete'));
      }
    }, {
      key: "thumbHitTest",
      value: function (t) {
        var n = t.nativeEvent;
        return this.getThumbTouchRect().containsPoint(n.locationX, n.locationY);
      }
    }, {
      key: "handleStartShouldSetPanResponder",
      value: function (t) {
        return this.props.allowTouchTrack ? (this.setCurrentValue(this.getOnTouchValue(t)), this.fireChangeEvent('onValueChange'), !0) : this.thumbHitTest(t);
      }
    }, {
      key: "fireChangeEvent",
      value: function (t) {
        this.props[t] && this.props[t](this.getCurrentValue());
      }
    }, {
      key: "getOnTouchValue",
      value: function (t) {
        var n = t.nativeEvent,
          u = this.isVertical ? n.locationY : n.locationX;
        return this.getValueForTouch(u);
      }
    }, {
      key: "getValueForTouch",
      value: function (t) {
        var n = t / (this.state.containerSize.width - this.state.thumbSize.width) * (this.props.maximumValue - this.props.minimumValue);
        return this.props.step && (n = Math.round(n / this.props.step) * this.props.step), C(n + this.props.minimumValue, this.props.maximumValue, this.props.minimumValue);
      }
    }, {
      key: "getTouchOverflowSize",
      value: function () {
        var t = this.state,
          n = t.thumbSize,
          u = t.allMeasured,
          o = t.containerSize,
          l = this.props.thumbTouchSize,
          h = {};
        return !0 === u && (h.width = Math.max(0, l.width - n.width), h.height = Math.max(0, l.height - o.height)), h;
      }
    }, {
      key: "getTouchOverflowStyle",
      value: function () {
        var t = this.getTouchOverflowSize(),
          n = t.width,
          u = t.height,
          o = {};
        if (void 0 !== n && void 0 !== u) {
          var l = -u / 2;
          o.marginTop = l, o.marginBottom = l;
          var h = -n / 2;
          o.marginLeft = h, o.marginRight = h;
        }
        return !0 === this.props.debugTouchArea && (o.backgroundColor = 'orange', o.opacity = .5), o;
      }
    }, {
      key: "handleMeasure",
      value: function (t, n) {
        var u = n.nativeEvent.layout,
          o = u.width,
          l = u.height,
          h = this.isVertical ? l : o,
          s = this.isVertical ? o : l,
          c = {
            width: h,
            height: s
          },
          f = "_" + t,
          p = this[f];
        p && h === p.width && s === p.height || (this[f] = c, this._containerSize && this._trackSize && this._thumbSize && this.setState({
          containerSize: this._containerSize,
          trackSize: this._trackSize,
          thumbSize: this._thumbSize,
          allMeasured: !0
        }));
      }
    }, {
      key: "getValue",
      value: function (t) {
        var n = this._previousLeft + (this.isVertical ? t.dy : t.dx);
        return this.getValueForTouch(n);
      }
    }, {
      key: "getCurrentValue",
      value: function () {
        return this.state.value.__getValue();
      }
    }, {
      key: "getRatio",
      value: function (t) {
        return (t - this.props.minimumValue) / (this.props.maximumValue - this.props.minimumValue);
      }
    }, {
      key: "getThumbLeft",
      value: function (t) {
        return this.getRatio(t) * (this.state.containerSize.width - this.state.thumbSize.width);
      }
    }, {
      key: "getThumbTouchRect",
      value: function () {
        var t = this.state,
          n = t.thumbSize,
          u = t.containerSize,
          o = this.props.thumbTouchSize,
          l = this.getTouchOverflowSize(),
          h = l.height / 2 + (u.height - o.height) / 2,
          s = l.width / 2 + this.getThumbLeft(this.getCurrentValue()) + (n.width - o.width) / 2;
        return this.isVertical ? new R(h, s, o.width, o.height) : new R(s, h, o.width, o.height);
      }
    }, {
      key: "renderDebugThumbTouchRect",
      value: function (t) {
        var n = this.getThumbTouchRect(),
          u = {
            left: t,
            top: n.y,
            width: n.width,
            height: n.height
          };
        return v.default.createElement(S.Animated.View, {
          style: u,
          pointerEvents: "none"
        });
      }
    }, {
      key: "getMinimumTrackStyles",
      value: function (t) {
        var n = this.state,
          u = n.thumbSize,
          o = n.trackSize,
          l = {
            position: 'absolute'
          };
        return this.isVertical ? (l.height = S.Animated.add(t, u.height / 2), l.marginLeft = o.width * k) : (l.width = S.Animated.add(t, u.width / 2), l.marginTop = o.height * k), l;
      }
    }, {
      key: "getThumbPositionStyles",
      value: function (t) {
        return [(0, o.default)({}, this.isVertical ? 'translateY' : 'translateX', t)];
      }
    }, {
      key: "render",
      value: function () {
        var t = this.props,
          n = t.minimumValue,
          o = t.maximumValue,
          h = t.minimumTrackTintColor,
          s = t.maximumTrackTintColor,
          c = t.thumbTintColor,
          f = t.containerStyle,
          p = t.style,
          b = t.trackStyle,
          y = t.thumbStyle,
          T = t.thumbProps,
          V = t.debugTouchArea,
          k = (t.orientation, (0, u.default)(t, ["minimumValue", "maximumValue", "minimumTrackTintColor", "maximumTrackTintColor", "thumbTintColor", "containerStyle", "style", "trackStyle", "thumbStyle", "thumbProps", "debugTouchArea", "orientation"])),
          w = this.state,
          C = w.value,
          R = w.containerSize,
          z = w.thumbSize,
          E = w.allMeasured,
          M = f || x,
          A = S.StyleSheet.flatten([x.track, b]),
          O = C.interpolate({
            inputRange: [n, o],
            outputRange: [0, R.width - z.width]
          }),
          _ = {};
        E || (_.height = 0, _.width = 0);
        var L = (0, l.default)({}, this.getMinimumTrackStyles(O), {
            backgroundColor: h
          }, _),
          j = this.getTouchOverflowStyle();
        return v.default.createElement(S.View, (0, l.default)({}, k, {
          style: S.StyleSheet.flatten([this.isVertical ? M.containerVertical : M.containerHorizontal, p]),
          onLayout: this.measureContainer
        }), v.default.createElement(S.View, {
          style: S.StyleSheet.flatten([M.track, this.isVertical ? M.trackVertical : M.trackHorizontal, A, {
            backgroundColor: s
          }]),
          onLayout: this.measureTrack
        }), v.default.createElement(S.Animated.View, {
          style: S.StyleSheet.flatten([M.track, this.isVertical ? M.trackVertical : M.trackHorizontal, A, L])
        }), v.default.createElement(P, (0, l.default)({
          isVisible: E,
          onLayout: this.measureThumb.bind(this),
          style: y,
          color: c,
          start: O,
          vertical: this.isVertical
        }, T)), v.default.createElement(S.View, (0, l.default)({
          style: S.StyleSheet.flatten([x.touchArea, j])
        }, this.panResponder.panHandlers), !0 === V && this.renderDebugThumbTouchRect(O)));
      }
    }]), z;
  }(v.default.Component);
e.Slider = z;
var P = function (t) {
  var h = t.Component,
    s = t.isVisible,
    c = t.onLayout,
    f = t.style,
    p = t.start,
    b = t.color,
    y = t.vertical,
    T = (0, u.default)(t, ["Component", "isVisible", "onLayout", "style", "start", "color", "vertical"]),
    V = h || S.Animated.View,
    k = y ? 'translateY' : 'translateX',
    w = [(0, o.default)({}, k, p)],
    C = f && f.transform || [],
    R = s ? {} : {
      height: 0,
      width: 0
    };
  return v.default.createElement(V, (0, l.default)({
    testID: "sliderThumb",
    onLayout: c,
    style: S.StyleSheet.flatten([(0, l.default)({
      backgroundColor: b,
      transform: [].concat(w, (0, n.default)(C))
    }, R), x.thumb, f])
  }, T));
};
z.propTypes = {
  value: y.default.number,
  disabled: y.default.bool,
  minimumValue: y.default.number,
  maximumValue: y.default.number,
  step: y.default.number,
  minimumTrackTintColor: y.default.string,
  maximumTrackTintColor: y.default.string,
  allowTouchTrack: y.default.bool,
  thumbTintColor: y.default.string,
  thumbTouchSize: y.default.shape({
    width: y.default.number,
    height: y.default.number
  }),
  onValueChange: y.default.func,
  onSlidingStart: y.default.func,
  onSlidingComplete: y.default.func,
  style: y.default.oneOfType([y.default.object, y.default.array]),
  trackStyle: y.default.oneOfType([y.default.object, y.default.array]),
  thumbStyle: y.default.oneOfType([y.default.object, y.default.array]),
  thumbProps: y.default.object,
  debugTouchArea: y.default.bool,
  animateTransitions: y.default.bool,
  animationType: y.default.oneOf(['spring', 'timing']),
  orientation: y.default.oneOf(['horizontal', 'vertical']),
  animationConfig: y.default.object,
  containerStyle: y.default.oneOfType([y.default.object, y.default.array])
}, z.defaultProps = {
  value: 0,
  minimumValue: 0,
  maximumValue: 1,
  step: 0,
  minimumTrackTintColor: '#3f3f3f',
  maximumTrackTintColor: '#b3b3b3',
  allowTouchTrack: !1,
  thumbTintColor: 'red',
  thumbTouchSize: {
    width: 40,
    height: 40
  },
  debugTouchArea: !1,
  animationType: 'timing',
  orientation: 'horizontal'
};
var x = S.StyleSheet.create({
    containerHorizontal: {
      height: 40,
      justifyContent: 'center'
    },
    containerVertical: {
      width: 40,
      flexDirection: 'column',
      alignItems: 'center'
    },
    track: {
      borderRadius: 2
    },
    trackHorizontal: {
      height: 4
    },
    trackVertical: {
      flex: 1,
      width: 4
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
  }),
  E = (0, T.withTheme)(z, 'Slider');
e.default = E;
}
