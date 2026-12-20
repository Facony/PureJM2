/*!
 * module 723
 * deps: [1,481,58,2]
 */
export default function __module_723__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.getInputRangeFromIndexes = p, e.defaultScrollInterpolator = function (t, n) {
  return {
    inputRange: p([1, 0, -1], t, n),
    outputRange: [0, 1, 0]
  };
}, e.defaultAnimatedStyles = function (t, n, u) {
  var p = {},
    o = {};
  u.inactiveSlideOpacity < 1 && (p = {
    opacity: n.interpolate({
      inputRange: [0, 1],
      outputRange: [u.inactiveSlideOpacity, 1]
    })
  });
  u.inactiveSlideScale < 1 && (o = {
    transform: [{
      scale: n.interpolate({
        inputRange: [0, 1],
        outputRange: [u.inactiveSlideScale, 1]
      })
    }]
  });
  return (0, l.default)({}, p, o);
}, e.shiftAnimatedStyles = function (t, u, p) {
  var o = {},
    c = {},
    R = {};
  p.inactiveSlideOpacity < 1 && (o = {
    opacity: u.interpolate({
      inputRange: [0, 1],
      outputRange: [p.inactiveSlideOpacity, 1]
    })
  });
  p.inactiveSlideScale < 1 && (c = {
    scale: u.interpolate({
      inputRange: [0, 1],
      outputRange: [p.inactiveSlideScale, 1]
    })
  });
  if (0 !== p.inactiveSlideShift) {
    var f = p.vertical ? 'translateX' : 'translateY';
    R = (0, n.default)({}, f, u.interpolate({
      inputRange: [0, 1],
      outputRange: [p.inactiveSlideShift, 0]
    }));
  }
  return (0, l.default)({}, o, {
    transform: [(0, l.default)({}, c), (0, l.default)({}, R)]
  });
}, e.stackScrollInterpolator = function (t, n) {
  var l = u ? [1, 0, -1, -2, -3] : [3, 2, 1, 0, -1];
  return {
    inputRange: p(l, t, n),
    outputRange: l
  };
}, e.stackAnimatedStyles = function (t, l, p, o) {
  var c = p.vertical ? p.itemHeight : p.itemWidth,
    R = p.vertical ? 'translateY' : 'translateX',
    f = null != o ? o : 18,
    s = function (t, n) {
      var l = 1 / n * t,
        p = -Math.round(c * l),
        o = Math.round((c - c * n) / 2),
        R = Math.round(f * Math.abs(t) / n);
      return u ? p - o - R : p + o + R;
    },
    v = 1 === p.inactiveSlideOpacity ? [1, 1, 1, 0] : [1, .75, .5, 0];
  return u ? {
    opacity: l.interpolate({
      inputRange: [-3, -2, -1, 0],
      outputRange: v.reverse(),
      extrapolate: 'clamp'
    }),
    transform: [{
      scale: l.interpolate({
        inputRange: [-2, -1, 0, 1],
        outputRange: [.8, .9, 1, .9],
        extrapolate: 'clamp'
      })
    }, (0, n.default)({}, R, l.interpolate({
      inputRange: [-3, -2, -1, 0, 1],
      outputRange: [s(-3, .8), s(-2, .8), s(-1, .9), 0, .5 * c],
      extrapolate: 'clamp'
    }))]
  } : {
    zIndex: p.data.length - t,
    opacity: l.interpolate({
      inputRange: [0, 1, 2, 3],
      outputRange: v,
      extrapolate: 'clamp'
    }),
    transform: [{
      scale: l.interpolate({
        inputRange: [-1, 0, 1, 2],
        outputRange: [.9, 1, .9, .8],
        extrapolate: 'clamp'
      })
    }, (0, n.default)({}, R, l.interpolate({
      inputRange: [-1, 0, 1, 2, 3],
      outputRange: [.5 * -c, 0, s(1, .9), s(2, .8), s(3, .8)],
      extrapolate: 'clamp'
    }))]
  };
}, e.tinderScrollInterpolator = function (t, n) {
  var l = u ? [1, 0, -1, -2, -3] : [3, 2, 1, 0, -1];
  return {
    inputRange: p(l, t, n),
    outputRange: l
  };
}, e.tinderAnimatedStyles = function (t, l, p, o) {
  var c = p.vertical ? p.itemHeight : p.itemWidth,
    R = p.vertical ? 'translateY' : 'translateX',
    f = p.vertical ? 'translateX' : 'translateY',
    s = u ? .92 : 1,
    v = null != o ? o : 9,
    S = function (t, n) {
      var l = 1 / n * t;
      return -Math.round(c * l);
    },
    h = function (t, n) {
      return Math.round(v * Math.abs(t) / n);
    };
  return u ? {
    opacity: l.interpolate({
      inputRange: [-3, -2, -1, 0, 1],
      outputRange: [0, s, s, 1, 0],
      extrapolate: 'clamp'
    }),
    transform: [{
      scale: l.interpolate({
        inputRange: [-3, -2, -1, 0],
        outputRange: [.88, .92, .96, 1],
        extrapolate: 'clamp'
      })
    }, {
      rotate: l.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '22deg'],
        extrapolate: 'clamp'
      })
    }, (0, n.default)({}, R, l.interpolate({
      inputRange: [-3, -2, -1, 0, 1],
      outputRange: [S(-3, .88), S(-2, .92), S(-1, .96), 0, 1.1 * c],
      extrapolate: 'clamp'
    })), (0, n.default)({}, f, l.interpolate({
      inputRange: [-3, -2, -1, 0],
      outputRange: [h(-3, .88), h(-2, .92), h(-1, .96), 0],
      extrapolate: 'clamp'
    }))]
  } : {
    zIndex: p.data.length - t,
    opacity: l.interpolate({
      inputRange: [-1, 0, 1, 2, 3],
      outputRange: [0, 1, s, s, 0],
      extrapolate: 'clamp'
    }),
    transform: [{
      scale: l.interpolate({
        inputRange: [0, 1, 2, 3],
        outputRange: [1, .96, .92, .88],
        extrapolate: 'clamp'
      })
    }, {
      rotate: l.interpolate({
        inputRange: [-1, 0],
        outputRange: ['-22deg', '0deg'],
        extrapolate: 'clamp'
      })
    }, (0, n.default)({}, R, l.interpolate({
      inputRange: [-1, 0, 1, 2, 3],
      outputRange: [1.1 * -c, 0, S(1, .96), S(2, .92), S(3, .88)],
      extrapolate: 'clamp'
    })), (0, n.default)({}, f, l.interpolate({
      inputRange: [0, 1, 2, 3],
      outputRange: [0, h(1, .96), h(2, .92), h(3, .88)],
      extrapolate: 'clamp'
    }))]
  };
};
var n = t(r(d[1])),
  l = t(r(d[2])),
  u = 'android' === r(d[3]).Platform.OS;
function p(t, n, l) {
  for (var u = l.vertical ? l.itemHeight : l.itemWidth, p = [], o = 0; o < t.length; o++) p.push((n - t[o]) * u);
  return p;
}

}
