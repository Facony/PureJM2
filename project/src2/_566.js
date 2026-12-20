/*!
 * module 566
 * deps: [1,2,567,568]
 */
export default function __module_566__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.forHorizontalIOS = function (t) {
  var n = t.current,
    o = t.next,
    p = t.inverted,
    u = t.layouts.screen,
    s = l(n.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [u.width, 0],
      extrapolate: 'clamp'
    }), p),
    c = o ? l(o.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -.3 * u.width],
      extrapolate: 'clamp'
    }), p) : 0,
    R = n.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, .07],
      extrapolate: 'clamp'
    }),
    f = n.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, .3],
      extrapolate: 'clamp'
    });
  return {
    cardStyle: {
      transform: [{
        translateX: s
      }, {
        translateX: c
      }]
    },
    overlayStyle: {
      opacity: R
    },
    shadowStyle: {
      shadowOpacity: f
    }
  };
}, e.forVerticalIOS = function (t) {
  var n = t.current,
    o = t.inverted,
    p = t.layouts.screen;
  return {
    cardStyle: {
      transform: [{
        translateY: l(n.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [p.height, 0],
          extrapolate: 'clamp'
        }), o)
      }]
    }
  };
}, e.forModalPresentationIOS = function (t) {
  var n = t.index,
    p = t.current,
    s = t.next,
    c = t.inverted,
    R = t.layouts.screen,
    f = t.insets,
    h = R.width > R.height,
    y = h ? 0 : 10,
    v = f.top,
    x = R.height / R.width,
    S = u(p.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: 'clamp'
    }), s ? s.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: 'clamp'
    }) : 0),
    w = l(S.interpolate({
      inputRange: [0, 1, 2],
      outputRange: [R.height, 0 === n ? 0 : y, (0 === n ? v : 0) - y * x]
    }), c),
    A = S.interpolate({
      inputRange: [0, 1, 1.0001, 2],
      outputRange: [0, .3, 1, 1]
    }),
    Y = h ? 1 : S.interpolate({
      inputRange: [0, 1, 2],
      outputRange: [1, 1, R.width ? 1 - 2 * y / R.width : 1]
    }),
    O = h ? 0 : 0 === n ? S.interpolate({
      inputRange: [0, 1, 1.0001, 2],
      outputRange: [0, 0, (0, o.isIphoneX)() ? 38 : 0, 10]
    }) : 10;
  return {
    cardStyle: {
      overflow: 'hidden',
      borderTopLeftRadius: O,
      borderTopRightRadius: O,
      marginTop: 0 === n ? 0 : v,
      marginBottom: 0 === n ? 0 : y,
      transform: [{
        translateY: w
      }, {
        scale: Y
      }]
    },
    overlayStyle: {
      opacity: A
    }
  };
}, e.forFadeFromBottomAndroid = function (t) {
  var n = t.current,
    o = t.inverted,
    u = t.layouts.screen,
    s = t.closing,
    c = l(n.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [.08 * u.height, 0],
      extrapolate: 'clamp'
    }), o);
  return {
    cardStyle: {
      opacity: (0, p.default)(s, n.progress, n.progress.interpolate({
        inputRange: [0, .5, .9, 1],
        outputRange: [0, .25, .7, 1]
      })),
      transform: [{
        translateY: c
      }]
    }
  };
}, e.forRevealFromBottomAndroid = function (t) {
  var n = t.current,
    o = t.next,
    p = t.inverted,
    u = t.layouts.screen,
    s = l(n.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [u.height, 0],
      extrapolate: 'clamp'
    }), p),
    c = l(n.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [.9590000000000001 * u.height * -1, 0],
      extrapolate: 'clamp'
    }), p),
    R = o ? l(o.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, .02 * u.height * -1],
      extrapolate: 'clamp'
    }), p) : 0,
    f = n.progress.interpolate({
      inputRange: [0, .36, 1],
      outputRange: [0, .1, .1],
      extrapolate: 'clamp'
    });
  return {
    containerStyle: {
      overflow: 'hidden',
      transform: [{
        translateY: s
      }]
    },
    cardStyle: {
      transform: [{
        translateY: c
      }, {
        translateY: R
      }]
    },
    overlayStyle: {
      opacity: f
    }
  };
}, e.forScaleFromCenterAndroid = function (t) {
  var n = t.current,
    o = t.next,
    l = t.closing,
    s = u(n.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: 'clamp'
    }), o ? o.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: 'clamp'
    }) : 0),
    c = s.interpolate({
      inputRange: [0, .75, .875, 1, 1.0825, 1.2075, 2],
      outputRange: [0, 0, 1, 1, 1, 1, 0]
    }),
    R = (0, p.default)(l, n.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [.9, 1],
      extrapolate: 'clamp'
    }), s.interpolate({
      inputRange: [0, 1, 2],
      outputRange: [.85, 1, 1.1]
    }));
  return {
    containerStyle: {
      opacity: c,
      transform: [{
        scale: R
      }]
    }
  };
}, e.forNoAnimation = function () {
  return {};
};
var n = r(d[1]),
  o = r(d[2]),
  p = t(r(d[3])),
  u = n.Animated.add,
  l = n.Animated.multiply;

}
