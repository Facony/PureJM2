/*!
 * module 727
 * deps: [1,58,456,155,156,161,157,159,162,55,2,728]
 */
export default function __module_727__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.ParallaxImageStatus = void 0;
var n,
  o = t(r(d[1])),
  s = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  p = t(r(d[5])),
  c = t(r(d[6])),
  f = t(r(d[7])),
  h = t(r(d[8])),
  v = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = I(n);
    if (o && o.has(t)) return o.get(t);
    var s = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var p = u ? Object.getOwnPropertyDescriptor(t, l) : null;
      p && (p.get || p.set) ? Object.defineProperty(s, l, p) : s[l] = t[l];
    }
    s.default = t, o && o.set(t, s);
    return s;
  }(r(d[9])),
  y = r(d[10]),
  _ = t(r(d[11]));
function I(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (I = function (t) {
    return t ? o : n;
  })(t);
}
function O() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
e.ParallaxImageStatus = n, function (t) {
  t[t.LOADING = 1] = "LOADING", t[t.LOADED = 2] = "LOADED", t[t.TRANSITION_FINISHED = 3] = "TRANSITION_FINISHED", t[t.ERROR = 4] = "ERROR";
}(n || (e.ParallaxImageStatus = n = {}));
var E = function (t) {
  (0, c.default)(D, t);
  var I,
    E,
    R = (I = D, E = O(), function () {
      var t,
        n = (0, h.default)(I);
      if (E) {
        var o = (0, h.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function D(t) {
    var o;
    return (0, u.default)(this, D), (o = R.call(this, t)).state = {
      offset: 0,
      width: 0,
      height: 0,
      status: n.LOADING,
      animOpacity: new y.Animated.Value(0)
    }, o._onLoad = o._onLoad.bind((0, p.default)(o)), o._onError = o._onError.bind((0, p.default)(o)), o._measureLayout = o._measureLayout.bind((0, p.default)(o)), o;
  }
  return (0, l.default)(D, [{
    key: "setNativeProps",
    value: function (t) {
      var n;
      null == (n = this._container) || n.setNativeProps(t);
    }
  }, {
    key: "componentDidMount",
    value: function () {
      var t = this;
      this._mounted = !0, setTimeout(function () {
        t._measureLayout();
      }, 0);
    }
  }, {
    key: "componentWillUnmount",
    value: function () {
      this._mounted = !1;
    }
  }, {
    key: "_measureLayout",
    value: function () {
      var t = this;
      if (this._container) {
        var n = this.props,
          o = n.dimensions,
          s = n.carouselRef,
          u = (0, y.findNodeHandle)(s);
        s && u && this._container.measureLayout(u, function (n, s, u, l) {
          var p = t.props.vertical ? s - (t.props.sliderHeight - t.props.itemHeight) / 2 : n - (t.props.sliderWidth - t.props.itemWidth) / 2;
          t.setState({
            offset: p,
            width: o && o.width ? o.width : Math.ceil(u),
            height: o && o.height ? o.height : Math.ceil(l)
          });
        }, function () {});
      }
    }
  }, {
    key: "_onLoad",
    value: function (t) {
      var o = this,
        s = this.state.animOpacity,
        u = this.props,
        l = u.fadeDuration,
        p = u.onLoad;
      this._mounted && (this.setState({
        status: n.LOADED
      }), p && p(t), y.Animated.timing(s, {
        toValue: 1,
        duration: l,
        easing: y.Easing.out(y.Easing.quad),
        isInteraction: !1,
        useNativeDriver: !0
      }).start(function () {
        o.setState({
          status: n.TRANSITION_FINISHED
        });
      }));
    }
  }, {
    key: "_onError",
    value: function (t) {
      var o = this.props.onError;
      this.setState({
        status: n.ERROR
      }), o && o(t);
    }
  }, {
    key: "image",
    get: function () {
      var t = this.state,
        u = t.status,
        l = t.animOpacity,
        p = t.offset,
        c = t.width,
        f = t.height,
        h = this.props,
        y = h.scrollPosition,
        I = (h.dimensions, h.parallaxFactor),
        O = h.style,
        E = h.AnimatedImageComponent,
        R = (0, s.default)(h, ["scrollPosition", "dimensions", "parallaxFactor", "style", "AnimatedImageComponent"]),
        D = (this.props.vertical ? f : c) * I,
        L = {
          width: this.props.vertical ? c : c + 2 * D,
          height: this.props.vertical ? f + 2 * D : f,
          opacity: l,
          transform: y ? [{
            translateX: this.props.vertical ? 0 : y.interpolate({
              inputRange: [p - this.props.sliderWidth, p + this.props.sliderWidth],
              outputRange: [-D, D],
              extrapolate: 'clamp'
            })
          }, {
            translateY: this.props.vertical ? y.interpolate({
              inputRange: [p - this.props.sliderHeight, p + this.props.sliderHeight],
              outputRange: [-D, D],
              extrapolate: 'clamp'
            }) : 0
          }] : []
        };
      return v.default.createElement(E, (0, o.default)({}, R, {
        style: [_.default.image, O, {
          position: 'relative'
        }, L],
        onLoad: this._onLoad,
        onError: u !== n.TRANSITION_FINISHED ? this._onError : void 0
      }));
    }
  }, {
    key: "spinner",
    get: function () {
      var t = this.state.status,
        o = this.props,
        s = o.showSpinner,
        u = o.spinnerColor;
      return !(t !== n.LOADING || !s) && v.default.createElement(y.View, {
        style: _.default.loaderContainer
      }, v.default.createElement(y.ActivityIndicator, {
        size: "small",
        color: u,
        animating: !0
      }));
    }
  }, {
    key: "render",
    value: function () {
      var t = this,
        n = this.props.containerStyle;
      return v.default.createElement(y.View, {
        ref: function (n) {
          t._container = n;
        },
        pointerEvents: "none",
        style: [n, _.default.container],
        onLayout: this._measureLayout
      }, this.image, this.spinner);
    }
  }]), D;
}(v.Component);
e.default = E, E.defaultProps = {
  containerStyle: {},
  fadeDuration: 500,
  parallaxFactor: .3,
  showSpinner: !0,
  spinnerColor: 'rgba(0, 0, 0, 0.4)',
  AnimatedImageComponent: y.Animated.Image
};
}
