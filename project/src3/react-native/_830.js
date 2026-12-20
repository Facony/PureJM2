/*!
 * module 830
 * deps: [1,155,156,161,157,159,162,58,55,69,2,831,832,833,835,836,837]
 */
export default function __module_830__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var A,
    k,
    P = t.displayName || t.name || 'Component',
    x = v.Animated.createAnimatedComponent(t);
  return k = A = function (t) {
    (0, s.default)(P, t);
    var y,
      A,
      k = (y = P, A = S(), function () {
        var t,
          n = (0, f.default)(y);
        if (A) {
          var o = (0, f.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, l.default)(this, t);
      });
    function P(t) {
      var o;
      (0, n.default)(this, P), (o = k.call(this, t)).ref = null, o.handleRef = function (t) {
        o.ref = t;
      };
      var s = new v.Animated.Value(j(0, o.props.direction)),
        l = {},
        f = {};
      return t.animation && (f = C(t.animation), l = B(f, s)), o.state = {
        animationValue: s,
        animationStyle: l,
        compiledAnimation: f,
        transitionStyle: {},
        transitionValues: {},
        currentTransitionValues: {}
      }, t.transition && (o.state = (0, c.default)({}, o.state, o.initializeTransitionState(t.transition))), o.delayTimer = null, (0, V.getAnimationNames)().forEach(function (t) {
        t in (0, u.default)(o) || (o[t] = o.animate.bind((0, u.default)(o), t));
      }), o;
    }
    return (0, o.default)(P, [{
      key: "initializeTransitionState",
      value: function (t) {
        var n = {},
          o = {},
          u = (0, T.default)(t, this.props.style);
        return Object.keys(u).forEach(function (t) {
          var s = u[t];
          if (-1 !== E.indexOf(t) || 'number' != typeof s) n[t] = new v.Animated.Value(0), o[t] = s;else {
            var l = new v.Animated.Value(s);
            n[t] = l, o[t] = l;
          }
        }), {
          currentTransitionValues: u,
          transitionStyle: o,
          transitionValues: n
        };
      }
    }, {
      key: "getTransitionState",
      value: function (t) {
        var n = this,
          o = 'string' == typeof t ? [t] : t,
          u = this.state,
          s = u.transitionValues,
          l = u.currentTransitionValues,
          f = u.transitionStyle,
          p = o.filter(function (t) {
            return !n.state.transitionValues[t];
          });
        if (p.length) {
          var y = this.initializeTransitionState(p);
          s = (0, c.default)({}, s, y.transitionValues), l = (0, c.default)({}, l, y.currentTransitionValues), f = (0, c.default)({}, f, y.transitionStyle);
        }
        return {
          transitionValues: s,
          currentTransitionValues: l,
          transitionStyle: f
        };
      }
    }, {
      key: "setNativeProps",
      value: function (t) {
        this.ref && this.ref.setNativeProps(t);
      }
    }, {
      key: "componentDidMount",
      value: function () {
        var t = this,
          n = this.props,
          o = n.animation,
          u = n.duration,
          s = n.delay,
          l = n.onAnimationBegin,
          f = n.iterationDelay;
        if (o) {
          var c = function () {
            l(), t.startAnimation(u, 0, f, function (n) {
              return t.props.onAnimationEnd(n);
            }), t.delayTimer = null;
          };
          s ? this.delayTimer = setTimeout(c, s) : c();
        }
      }
    }, {
      key: "UNSAFE_componentWillReceiveProps",
      value: function (t) {
        var n,
          o,
          u = this,
          s = t.animation,
          l = t.delay,
          f = t.duration,
          c = t.easing,
          p = t.iterationDelay,
          y = t.transition,
          v = t.onAnimationBegin;
        if (y) {
          var h = (0, T.default)(y, t.style);
          this.transitionTo(h, f, c, l);
        } else n = s, o = this.props.animation, n !== o && JSON.stringify(n) !== JSON.stringify(o) && (s ? this.delayTimer ? this.setAnimation(s) : (v(), this.animate(s, f, p).then(function (t) {
          return u.props.onAnimationEnd(t);
        })) : this.stopAnimation());
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        this.delayTimer && clearTimeout(this.delayTimer);
      }
    }, {
      key: "setAnimation",
      value: function (t, n) {
        var o = C(t);
        this.setState(function (t) {
          return {
            animationStyle: B(o, t.animationValue),
            compiledAnimation: o
          };
        }, n);
      }
    }, {
      key: "animate",
      value: function (t, n, o) {
        var u = this;
        return new Promise(function (s) {
          u.setAnimation(t, function () {
            u.startAnimation(n, 0, o, s);
          });
        });
      }
    }, {
      key: "stopAnimation",
      value: function () {
        this.setState({
          scheduledAnimation: !1,
          animationStyle: {}
        }), this.state.animationValue.stopAnimation(), this.delayTimer && (clearTimeout(this.delayTimer), this.delayTimer = null);
      }
    }, {
      key: "startAnimation",
      value: function (t, n, o, u) {
        var s = this,
          l = this.state,
          f = l.animationValue,
          c = l.compiledAnimation,
          p = this.props,
          y = p.direction,
          h = p.iterationCount,
          T = p.useNativeDriver,
          b = this.props.easing || c.easing || 'ease',
          A = n || 0,
          V = j(A, y),
          k = D(A, y);
        f.setValue(V), 'string' == typeof b && (b = O.default[b]);
        var S = 'reverse' === y || 'alternate' === y && !k || 'alternate-reverse' === y && !k;
        S && (b = v.Easing.out(b));
        var E = {
          toValue: k,
          easing: b,
          isInteraction: h <= 1,
          duration: t || this.props.duration || 1e3,
          useNativeDriver: T,
          delay: o || 0
        };
        v.Animated.timing(f, E).start(function (n) {
          A += 1, n.finished && s.props.animation && ('infinite' === h || A < h) ? s.startAnimation(t, A, o, u) : u && u(n);
        });
      }
    }, {
      key: "transition",
      value: function (t, n, o, u) {
        var s = this,
          l = (0, b.default)(t),
          f = (0, b.default)(n),
          c = Object.keys(f),
          p = this.getTransitionState(c),
          y = p.transitionValues,
          h = p.currentTransitionValues,
          T = p.transitionStyle;
        c.forEach(function (t) {
          var n = l[t],
            o = f[t],
            u = y[t];
          u || (u = new v.Animated.Value(0));
          var s = -1 !== E.indexOf(t) || 'number' != typeof value,
            c = -1 !== w.indexOf(t);
          s ? (u.setValue(0), T[t] = u.interpolate({
            inputRange: [0, 1],
            outputRange: [n, o]
          }), h[t] = o, f[t] = 1) : (c ? (T[t] = u.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 1],
            extrapolateLeft: 'clamp'
          }), h[t] = o) : T[t] = u, u.setValue(n));
        }), this.setState({
          transitionValues: y,
          transitionStyle: T,
          currentTransitionValues: h
        }, function () {
          s.transitionToValues(f, o || s.props.duration, u, s.props.delay);
        });
      }
    }, {
      key: "transitionTo",
      value: function (t, n, o, u) {
        var s = this,
          l = this.state.currentTransitionValues,
          f = (0, b.default)(t),
          c = {
            from: {},
            to: {}
          };
        Object.keys(f).forEach(function (t) {
          var p = f[t],
            y = -1 !== E.indexOf(t) || 'number' != typeof value,
            v = -1 !== w.indexOf(t),
            h = s.state.transitionStyle[t],
            b = s.state.transitionValues[t];
          if (y || v || !h || h !== b) {
            var A = l[t];
            if (void 0 === A && s.props.style) {
              var V = (0, T.default)(t, s.props.style);
              A = V[t];
            }
            c.from[t] = A, c.to[t] = p;
          } else R(t, b, p, n, o, s.props.useNativeDriver, u, function (t) {
            return s.props.onTransitionBegin(t);
          }, function (t) {
            return s.props.onTransitionEnd(t);
          });
        }), Object.keys(c.from).length && this.transition(c.from, c.to, n, o);
      }
    }, {
      key: "transitionToValues",
      value: function (t, n, o, u) {
        var s = this;
        Object.keys(t).forEach(function (l) {
          var f = s.state.transitionValues[l],
            c = t[l];
          R(l, f, c, n, o, s.props.useNativeDriver, u, function (t) {
            return s.props.onTransitionBegin(t);
          }, function (t) {
            return s.props.onTransitionEnd(t);
          });
        });
      }
    }, {
      key: "render",
      value: function () {
        var t = this.props,
          n = t.style,
          o = t.animation,
          u = t.transition;
        if (o && u) throw new Error('You cannot combine animation and transition props');
        var s = N(['animation', 'duration', 'direction', 'delay', 'easing', 'iterationCount', 'iterationDelay', 'onAnimationBegin', 'onAnimationEnd', 'onTransitionBegin', 'onTransitionEnd', 'style', 'transition', 'useNativeDriver'], this.props);
        return p.default.createElement(x, (0, c.default)({
          ref: this.handleRef,
          style: [n, this.state.animationStyle, (0, h.default)(this.state.transitionStyle)]
        }, s));
      }
    }]), P;
  }(p.Component), A.displayName = "withAnimatable(" + P + ")", A.propTypes = {
    animation: y.default.oneOfType([y.default.string, y.default.object]),
    duration: y.default.number,
    direction: y.default.oneOf(['normal', 'reverse', 'alternate', 'alternate-reverse']),
    delay: y.default.number,
    easing: y.default.oneOfType([y.default.oneOf(Object.keys(O.default)), y.default.func]),
    iterationCount: function (t, n) {
      var o = t[n];
      return 'infinite' === o || 'number' == typeof o && o >= 1 ? null : new Error('iterationCount must be a positive number or "infinite"');
    },
    iterationDelay: y.default.number,
    onAnimationBegin: y.default.func,
    onAnimationEnd: y.default.func,
    onTransitionBegin: y.default.func,
    onTransitionEnd: y.default.func,
    style: y.default.oneOfType([y.default.number, y.default.array, y.default.object]),
    transition: y.default.oneOfType([y.default.string, y.default.arrayOf(y.default.string)]),
    useNativeDriver: y.default.bool
  }, A.defaultProps = {
    animation: void 0,
    delay: 0,
    direction: 'normal',
    duration: void 0,
    easing: void 0,
    iterationCount: 1,
    iterationDelay: 0,
    onAnimationBegin: function () {},
    onAnimationEnd: function () {},
    onTransitionBegin: function () {},
    onTransitionEnd: function () {},
    style: void 0,
    transition: void 0,
    useNativeDriver: !1
  }, k;
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  s = t(r(d[4])),
  l = t(r(d[5])),
  f = t(r(d[6])),
  c = t(r(d[7])),
  p = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = k(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      s = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var f = s ? Object.getOwnPropertyDescriptor(t, l) : null;
      f && (f.get || f.set) ? Object.defineProperty(u, l, f) : u[l] = t[l];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[8])),
  y = t(r(d[9])),
  v = r(d[10]),
  h = t(r(d[11])),
  T = t(r(d[12])),
  b = t(r(d[13])),
  A = t(r(d[14])),
  V = r(d[15]),
  O = t(r(d[16]));
function k(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (k = function (t) {
    return t ? o : n;
  })(t);
}
function S() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var E = ['rotate', 'rotateX', 'rotateY', 'rotateZ', 'skewX', 'skewY', 'transformMatrix', 'backgroundColor', 'borderColor', 'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor', 'shadowColor', 'color', 'textDecorationColor', 'tintColor'],
  w = ['width', 'height'];
function N(t, n) {
  var o = {};
  return Object.keys(n).forEach(function (u) {
    -1 === t.indexOf(u) && (o[u] = n[u]);
  }), o;
}
function D(t, n) {
  switch (n) {
    case 'reverse':
      return 0;
    case 'alternate':
      return t % 2 ? 0 : 1;
    case 'alternate-reverse':
      return t % 2 ? 1 : 0;
    case 'normal':
    default:
      return 1;
  }
}
function j(t, n) {
  return D(t, n) ? 0 : 1;
}
function C(t) {
  if ('string' == typeof t) {
    var n = (0, V.getAnimationByName)(t);
    if (!n) throw new Error("No animation registred by the name of " + t);
    return n;
  }
  return (0, A.default)(t);
}
function B(t, n) {
  var o = {};
  return Object.keys(t).forEach(function (u) {
    'style' === u ? (0, c.default)(o, t.style) : 'easing' !== u && (o[u] = n.interpolate(t[u]));
  }), (0, h.default)(o);
}
function R(t, n, o, u, s) {
  var l = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
    f = arguments.length > 6 ? arguments[6] : void 0,
    c = arguments.length > 7 ? arguments[7] : void 0,
    p = arguments.length > 8 ? arguments[8] : void 0,
    y = u || s || f ? v.Animated.timing(n, {
      toValue: o,
      delay: f,
      duration: u || 1e3,
      easing: 'function' == typeof s ? s : O.default[s || 'ease'],
      useNativeDriver: l
    }) : v.Animated.spring(n, {
      toValue: o,
      useNativeDriver: l
    });
  setTimeout(function () {
    return c(t);
  }, f), y.start(function () {
    return p(t);
  });
}
}
