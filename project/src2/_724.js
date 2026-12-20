/*!
 * module 724
 * deps: [1,448,155,156,157,159,162,55,2,725,726]
 */
export default function __module_724__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  c = t(r(d[3])),
  l = t(r(d[4])),
  s = t(r(d[5])),
  u = t(r(d[6])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = D(n);
    if (o && o.has(t)) return o.get(t);
    var c = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var u = l ? Object.getOwnPropertyDescriptor(t, s) : null;
      u && (u.get || u.set) ? Object.defineProperty(c, s, u) : c[s] = t[s];
    }
    c.default = t, o && o.set(t, c);
    return c;
  }(r(d[7])),
  p = r(d[8]),
  v = t(r(d[9])),
  y = t(r(d[10]));
function D(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (D = function (t) {
    return t ? o : n;
  })(t);
}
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
var b = 'ios' === p.Platform.OS,
  P = p.I18nManager.isRTL,
  O = function (t) {
    (0, l.default)(w, t);
    var D,
      O,
      R = (D = w, O = h(), function () {
        var t,
          n = (0, u.default)(D);
        if (O) {
          var o = (0, u.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, s.default)(this, t);
      });
    function w(t) {
      var n;
      return (0, o.default)(this, w), n = R.call(this, t), (t.dotColor && !t.inactiveDotColor || !t.dotColor && t.inactiveDotColor) && console.warn("react-native-snap-carousel | Pagination: You need to specify both `dotColor` and `inactiveDotColor`"), (t.dotElement && !t.inactiveDotElement || !t.dotElement && t.inactiveDotElement) && console.warn("react-native-snap-carousel | Pagination: You need to specify both `dotElement` and `inactiveDotElement`"), t.tappableDots && void 0 === t.carouselRef && console.warn("react-native-snap-carousel | Pagination: You must specify prop `carouselRef` when setting `tappableDots` to `true`"), n;
    }
    return (0, c.default)(w, [{
      key: "_needsRTLAdaptations",
      value: function () {
        var t = this.props.vertical;
        return P && !b && !t;
      }
    }, {
      key: "_activeDotIndex",
      get: function () {
        var t = this.props,
          n = t.activeDotIndex,
          o = t.dotsLength;
        return this._needsRTLAdaptations() ? o - n - 1 : n;
      }
    }, {
      key: "dots",
      get: function () {
        var t = this,
          o = this.props,
          c = o.activeOpacity,
          l = o.carouselRef,
          s = o.dotsLength,
          u = o.dotColor,
          p = o.dotContainerStyle,
          y = o.dotElement,
          D = o.dotStyle,
          h = o.inactiveDotColor,
          b = o.inactiveDotElement,
          P = o.inactiveDotOpacity,
          O = o.inactiveDotScale,
          R = o.inactiveDotStyle,
          w = o.renderDots,
          E = o.tappableDots,
          _ = o.animatedDuration,
          C = o.animatedFriction,
          S = o.animatedTension,
          k = o.delayPressInDot;
        if (w) return w(this._activeDotIndex, s, this);
        var L = f.default.createElement(v.default, {
          carouselRef: l,
          tappable: E && void 0 !== l,
          activeOpacity: c,
          color: u,
          containerStyle: p,
          style: D,
          inactiveColor: h,
          inactiveOpacity: P,
          inactiveScale: O,
          inactiveStyle: R,
          animatedDuration: _,
          animatedFriction: C,
          animatedTension: S,
          delayPressInDot: k
        });
        return (0, n.default)(Array(s).keys()).map(function (n) {
          var o = n === t._activeDotIndex;
          return f.default.cloneElement((o ? y : b) || L, {
            key: "pagination-dot-" + n,
            active: o,
            index: n
          });
        });
      }
    }, {
      key: "render",
      value: function () {
        var t = this.props,
          n = t.dotsLength,
          o = t.containerStyle,
          c = t.vertical,
          l = t.accessibilityLabel;
        if (!n || n < 2) return !1;
        var s = [y.default.sliderPagination, {
          flexDirection: c ? 'column' : this._needsRTLAdaptations() ? 'row-reverse' : 'row'
        }, o || {}];
        return f.default.createElement(p.View, {
          pointerEvents: "box-none",
          style: s,
          accessible: !!l,
          accessibilityLabel: l
        }, this.dots);
      }
    }]), w;
  }(f.PureComponent);
e.default = O, O.defaultProps = {
  inactiveDotOpacity: .5,
  inactiveDotScale: .5,
  tappableDots: !1,
  vertical: !1,
  animatedDuration: 250,
  animatedFriction: 4,
  animatedTension: 50,
  delayPressInDot: 0
};
}
