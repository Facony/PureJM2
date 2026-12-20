/*!
 * module 1582
 * deps: [55,69,2,1583,1430,1502]
 */
export default function __module_1582__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.DeckSwiper = void 0;
var t = 'src/basic/DeckSwiper.js',
  n = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var s = arguments[n];
      for (var o in s) Object.prototype.hasOwnProperty.call(s, o) && (t[o] = s[o]);
    }
    return t;
  },
  s = function () {
    function t(t, n) {
      for (var s = 0; s < n.length; s++) {
        var o = n[s];
        o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(t, o.key, o);
      }
    }
    return function (n, s, o) {
      return s && t(n.prototype, s), o && t(n, o), n;
    };
  }(),
  o = r(d[0]),
  l = y(o),
  p = y(r(d[1])),
  u = r(d[2]),
  c = y(r(d[3])),
  f = r(d[4]),
  h = y(r(d[5]));
function y(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function v(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function S(t, n) {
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
var w = function (p) {
  function f(t) {
    v(this, f);
    var n = S(this, (f.__proto__ || Object.getPrototypeOf(f)).call(this, t));
    return n.getInitialStyle = function () {
      return {
        topCard: {
          position: 'absolute',
          top: 0,
          right: 0,
          left: 0
        }
      };
    }, n.state = {
      pan: new u.Animated.ValueXY(),
      pan2: new u.Animated.ValueXY(),
      enter: new u.Animated.Value(.8),
      selectedItem: n.props.dataSource[0],
      selectedItem2: n.props.dataSource[1],
      card1Top: !0,
      card2Top: !1,
      fadeAnim: new u.Animated.Value(.8),
      looping: void 0 === n.props.looping || n.props.looping,
      disabled: 0 === n.props.dataSource.length,
      lastCard: 1 === n.props.dataSource.length
    }, n.setPanresponder(), n;
  }
  return _(f, o.Component), s(f, [{
    key: 'componentDidUpdate',
    value: function (t) {
      var s = t.dataSource;
      if (s.length !== this.props.dataSource.length) {
        if (s.length <= 1) return void this.setState(n({}, this.state, {
          selectedItem: s[0],
          selectedItem2: void 0,
          disabled: 0 === s.length,
          lastCard: 1 === s.length
        }));
        var o = s.indexOf(this.state.selectedItem),
          l = o < 0 ? o + 1 : o,
          p = l + 1 === s.length ? 0 : l + 1;
        this.setState({
          selectedItem: s[l],
          selectedItem2: s[p]
        });
      }
    }
  }, {
    key: 'getCardStyles',
    value: function () {
      var t = this.state,
        n = t.pan,
        s = t.enter,
        o = [n.x, n.y];
      return [{
        transform: [{
          translateX: o[0]
        }, {
          translateY: o[1]
        }, {
          rotate: n.x.interpolate({
            inputRange: [-700, 0, 700],
            outputRange: ['-10deg', '0deg', '10deg']
          })
        }],
        opacity: n.x.interpolate({
          inputRange: [-320, 0, 320],
          outputRange: [.9, 1, .9]
        })
      }, {
        transform: [{
          scale: s
        }]
      }];
    }
  }, {
    key: 'setPanresponder',
    value: function () {
      var t = this;
      this._panResponder = u.PanResponder.create({
        onMoveShouldSetResponderCapture: function () {
          return !0;
        },
        onMoveShouldSetPanResponderCapture: function (t, n) {
          return Math.abs(n.dx) > 5;
        },
        onPanResponderGrant: function () {
          t.state.pan.setOffset({
            x: t.state.pan.x._value,
            y: t.state.pan.y._value
          }), t.state.pan.setValue({
            x: 0,
            y: 0
          });
        },
        onPanResponderMove: function (n, s) {
          s.dx > 20 ? t.props.onSwiping && t.props.onSwiping('right', s.dx) : s.dx < -20 && t.props.onSwiping && t.props.onSwiping('left', s.dx);
          var o = Math.abs(.0013 * s.dx);
          o > .2 && (o = .2), u.Animated.timing(t.state.fadeAnim, {
            toValue: .8 + o,
            useNativeDriver: !1
          }).start(), u.Animated.spring(t.state.enter, {
            toValue: .8 + o,
            friction: 7,
            useNativeDriver: !1
          }).start(), u.Animated.event([null, {
            dx: t.state.pan.x
          }], {
            useNativeDriver: !1
          })(n, s);
        },
        onPanResponderRelease: function (n, s) {
          var o = s.vx,
            l = s.vy;
          t.props.onSwiping && t.props.onSwiping(null);
          var p = void 0;
          o >= 0 ? p = (0, c.default)(o, 4.5, 10) : o < 0 && (p = -1 * (0, c.default)(-1 * o, 4.5, 10)), Math.abs(t.state.pan.x._value) > 120 ? (p > 0 ? (t.props.onSwipeRight && t.props.onSwipeRight(t.state.selectedItem), t.selectNext()) : (t.props.onSwipeLeft && t.props.onSwipeLeft(t.state.selectedItem), t.selectNext()), u.Animated.decay(t.state.pan, {
            velocity: {
              x: p,
              y: l
            },
            deceleration: .98
          }).start(t._resetState.bind(t))) : u.Animated.spring(t.state.pan, {
            toValue: {
              x: 0,
              y: 0
            },
            friction: 4,
            useNativeDriver: !1
          }).start();
        }
      });
    }
  }, {
    key: '_resetState',
    value: function () {
      this.state.pan.setValue({
        x: 0,
        y: 0
      }), this.state.enter.setValue(.8), this.state.fadeAnim.setValue(.8), this.setState({
        card1Top: !this.state.card1Top,
        card2Top: !this.state.card2Top
      }), this.props.onSwiping && this.props.onSwiping(null);
    }
  }, {
    key: 'swipeRight',
    value: function () {
      var t = this;
      this.props.onSwiping && this.props.onSwiping('right'), setTimeout(function () {
        u.Animated.timing(t.state.fadeAnim, {
          toValue: 1,
          useNativeDriver: !1
        }).start(), u.Animated.spring(t.state.enter, {
          toValue: 1,
          friction: 7,
          useNativeDriver: !1
        }).start(), t.selectNext(), u.Animated.decay(t.state.pan, {
          velocity: {
            x: 8,
            y: 1
          },
          deceleration: .98
        }).start(t._resetState.bind(t));
      }, 300);
    }
  }, {
    key: 'swipeLeft',
    value: function () {
      var t = this;
      this.props.onSwiping && this.props.onSwiping('left'), setTimeout(function () {
        u.Animated.timing(t.state.fadeAnim, {
          toValue: 1,
          useNativeDriver: !1
        }).start(), u.Animated.spring(t.state.enter, {
          toValue: 1,
          friction: 7,
          useNativeDriver: !1
        }).start(), t.selectNext(), u.Animated.decay(t.state.pan, {
          velocity: {
            x: -8,
            y: 1
          },
          deceleration: .98
        }).start(t._resetState.bind(t));
      }, 300);
    }
  }, {
    key: 'selectNext',
    value: function () {
      var t = this,
        n = this.props.dataSource,
        s = n.indexOf(this.state.selectedItem);
      if (!this.state.looping) {
        if (s === n.length - 1) return this.setState({
          disabled: !0
        });
        if (s === n.length - 2) return setTimeout(function () {
          t.setState({
            selectedItem: n[s + 1]
          }), setTimeout(function () {
            t.setState({
              lastCard: !0
            });
          }, 350);
        }, 50);
      }
      var o = this.findNextIndexes(s);
      return setTimeout(function () {
        t.setState({
          selectedItem: t.props.dataSource[o[0]]
        }), setTimeout(function () {
          t.setState({
            selectedItem2: t.props.dataSource[o[1]]
          });
        }, 350);
      }, 50), null;
    }
  }, {
    key: 'findNextIndexes',
    value: function (t) {
      var n = t + 1,
        s = t + 2;
      return s > this.props.dataSource.length - 1 && n === this.props.dataSource.length - 1 ? [n, 0] : n > this.props.dataSource.length - 1 ? [0, 1] : [n, s];
    }
  }, {
    key: 'render',
    value: function () {
      return this.state.disabled ? l.default.createElement(u.View, {
        style: {
          position: 'relative',
          flexDirection: 'column'
        },
        __source: {
          fileName: t,
          lineNumber: 263
        }
      }, l.default.createElement(u.View, {
        __source: {
          fileName: t,
          lineNumber: 264
        }
      }, this.props.renderEmpty && this.props.renderEmpty())) : this.state.lastCard ? l.default.createElement(u.View, {
        style: {
          position: 'relative',
          flexDirection: 'column'
        },
        __source: {
          fileName: t,
          lineNumber: 270
        }
      }, void 0 === this.state.selectedItem ? l.default.createElement(u.View, {
        __source: {
          fileName: t,
          lineNumber: 272
        }
      }) : l.default.createElement(u.View, {
        __source: {
          fileName: t,
          lineNumber: 274
        }
      }, l.default.createElement(u.Animated.View, n({
        style: [this.getCardStyles()[1], this.getInitialStyle().topCard, {
          opacity: this.state.fadeAnim
        }]
      }, this._panResponder.panHandlers, {
        __source: {
          fileName: t,
          lineNumber: 275
        }
      }), this.props.renderEmpty && this.props.renderEmpty()), l.default.createElement(u.Animated.View, n({
        style: [this.getCardStyles()[0], this.getInitialStyle().topCard]
      }, this._panResponder.panHandlers, {
        __source: {
          fileName: t,
          lineNumber: 285
        }
      }), this.props.renderItem(this.state.selectedItem)))) : l.default.createElement(u.View, {
        style: {
          position: 'relative',
          flexDirection: 'column'
        },
        __source: {
          fileName: t,
          lineNumber: 300
        }
      }, void 0 === this.state.selectedItem ? l.default.createElement(u.View, {
        __source: {
          fileName: t,
          lineNumber: 302
        }
      }) : l.default.createElement(u.View, {
        __source: {
          fileName: t,
          lineNumber: 304
        }
      }, l.default.createElement(u.Animated.View, n({
        style: [this.getCardStyles()[1], this.getInitialStyle().topCard, {
          opacity: this.state.fadeAnim
        }]
      }, this._panResponder.panHandlers, {
        __source: {
          fileName: t,
          lineNumber: 305
        }
      }), this.props.renderBottom ? this.props.renderBottom(this.state.selectedItem2) : this.props.renderItem(this.state.selectedItem2)), l.default.createElement(u.Animated.View, n({
        style: [this.getCardStyles()[0], this.getInitialStyle().topCard]
      }, this._panResponder.panHandlers, {
        __source: {
          fileName: t,
          lineNumber: 317
        }
      }), this.props.renderTop ? this.props.renderTop(this.state.selectedItem) : this.props.renderItem(this.state.selectedItem))));
    }
  }]), f;
}();
w.propTypes = n({}, u.ViewPropTypes, {
  style: p.default.oneOfType([p.default.object, p.default.number, p.default.array]),
  dataSource: p.default.array
});
var b = (0, f.connectStyle)('NativeBase.DeckSwiper', {}, h.default)(w);
e.DeckSwiper = b;
}
