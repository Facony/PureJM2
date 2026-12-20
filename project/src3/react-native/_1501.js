/*!
 * module 1501
 * deps: [55,69,2,1430,1502,1503,1504,1505,1506]
 */
export default function __module_1501__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.SwipeRow = void 0;
var t = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var o = arguments[n];
      for (var s in o) Object.prototype.hasOwnProperty.call(o, s) && (t[s] = o[s]);
    }
    return t;
  },
  n = 'src/basic/SwipeRow.js',
  o = function () {
    function t(t, n) {
      for (var o = 0; o < n.length; o++) {
        var s = n[o];
        s.enumerable = s.enumerable || !1, s.configurable = !0, "value" in s && (s.writable = !0), Object.defineProperty(t, s.key, s);
      }
    }
    return function (n, o, s) {
      return o && t(n.prototype, o), s && t(n, s), n;
    };
  }(),
  s = r(d[0]),
  l = y(s),
  p = (y(r(d[1])), r(d[2])),
  u = r(d[3]),
  h = y(r(d[4])),
  c = r(d[5]),
  f = r(d[6]),
  w = r(d[7]),
  v = r(d[8]);
function y(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function b(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _(t, n) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !n || "object" != typeof n && "function" != typeof n ? t : n;
}
function R(t, n) {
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
var S = function (u) {
  function h(t) {
    b(this, h);
    var n = _(this, (h.__proto__ || Object.getPrototypeOf(h)).call(this, t));
    return n.horizontalSwipeGestureBegan = !1, n.swipeInitialX = null, n.parentScrollEnabled = !0, n.ranPreview = !1, n.state = {
      dimensionsSet: !1,
      hiddenHeight: 0,
      hiddenWidth: 0
    }, n._translateX = new p.Animated.Value(0), n;
  }
  return R(h, s.Component), o(h, [{
    key: 'componentDidMount',
    value: function () {
      var t = this;
      this._panResponder = p.PanResponder.create({
        onMoveShouldSetPanResponder: function (n, o) {
          return t.handleOnMoveShouldSetPanResponder(n, o);
        },
        onPanResponderMove: function (n, o) {
          return t.handlePanResponderMove(n, o);
        },
        onPanResponderRelease: function (n, o) {
          return t.handlePanResponderEnd(n, o);
        },
        onPanResponderTerminate: function (n, o) {
          return t.handlePanResponderEnd(n, o);
        },
        onShouldBlockNativeResponder: function (t) {
          return !1;
        }
      });
    }
  }, {
    key: 'getPreviewAnimation',
    value: function (t, n) {
      return p.Animated.timing(this._translateX, {
        duration: this.props.previewDuration,
        toValue: t,
        delay: n,
        useNativeDriver: !0
      });
    }
  }, {
    key: 'onContentLayout',
    value: function (t) {
      var n = this;
      if (this.setState({
        dimensionsSet: !this.props.recalculateHiddenLayout,
        hiddenHeight: t.nativeEvent.layout.height,
        hiddenWidth: t.nativeEvent.layout.width
      }), this.props.preview && !this.ranPreview) {
        this.ranPreview = !0;
        var o = this.props.previewOpenValue || .5 * this.props.rightOpenValue;
        this.getPreviewAnimation(o, 700).start(function (t) {
          n.getPreviewAnimation(0, 300).start();
        });
      }
    }
  }, {
    key: 'handleOnMoveShouldSetPanResponder',
    value: function (t, n) {
      var o = n.dx;
      return Math.abs(o) > this.props.directionalDistanceChangeThreshold;
    }
  }, {
    key: 'handlePanResponderMove',
    value: function (t, n) {
      var o = n.dx,
        s = n.dy,
        l = Math.abs(o),
        p = Math.abs(s);
      if (l > this.props.directionalDistanceChangeThreshold || p > this.props.directionalDistanceChangeThreshold) {
        if (p > l && !this.horizontalSwipeGestureBegan) return;
        this.parentScrollEnabled && (this.parentScrollEnabled = !1, this.props.setScrollEnabled && this.props.setScrollEnabled(!1)), null === this.swipeInitialX && (this.swipeInitialX = this._translateX._value), this.horizontalSwipeGestureBegan || (this.horizontalSwipeGestureBegan = !0, this.props.swipeGestureBegan && this.props.swipeGestureBegan());
        var u = this.swipeInitialX + o;
        this.props.disableLeftSwipe && u < 0 && (u = 0), this.props.disableRightSwipe && u > 0 && (u = 0), this.props.stopLeftSwipe && u > this.props.stopLeftSwipe && (u = this.props.stopLeftSwipe), this.props.stopRightSwipe && u < this.props.stopRightSwipe && (u = this.props.stopRightSwipe), this._translateX.setValue(u);
      }
    }
  }, {
    key: 'handlePanResponderEnd',
    value: function (t, n) {
      this.parentScrollEnabled || (this.parentScrollEnabled = !0, this.props.setScrollEnabled && this.props.setScrollEnabled(!0));
      var o = 0;
      this._translateX._value >= 0 ? this._translateX._value > this.props.leftOpenValue * (this.props.swipeToOpenPercent / 100) && (o = this.props.leftOpenValue) : this._translateX._value < this.props.rightOpenValue * (this.props.swipeToOpenPercent / 100) && (o = this.props.rightOpenValue), this.manuallySwipeRow(o);
    }
  }, {
    key: 'closeRow',
    value: function () {
      this.manuallySwipeRow(0);
    }
  }, {
    key: 'openLeftRow',
    value: function () {
      this.manuallySwipeRow(this.props.leftOpenValue);
    }
  }, {
    key: 'openRightRow',
    value: function () {
      this.manuallySwipeRow(this.props.rightOpenValue);
    }
  }, {
    key: 'manuallySwipeRow',
    value: function (t) {
      var n = this;
      p.Animated.spring(this._translateX, {
        toValue: t,
        friction: this.props.friction,
        tension: this.props.tension,
        useNativeDriver: !0
      }).start(function (o) {
        0 === t ? n.props.onRowDidClose && n.props.onRowDidClose() : n.props.onRowDidOpen && n.props.onRowDidOpen();
      }), 0 === t ? this.props.onRowClose && this.props.onRowClose() : this.props.onRowOpen && this.props.onRowOpen(t), this.swipeInitialX = null, this.horizontalSwipeGestureBegan = !1;
    }
  }, {
    key: 'renderMainContent',
    value: function () {
      var o = this;
      return this.state.dimensionsSet ? l.default.createElement(p.Animated.View, t({}, this._panResponder.panHandlers, {
        style: {
          transform: [{
            translateX: this._translateX
          }],
          zIndex: 2
        },
        __source: {
          fileName: n,
          lineNumber: 216
        }
      }), this.props.list ? l.default.createElement(p.View, {
        style: [{
          backgroundColor: '#FFF'
        }, this.props.style],
        __source: {
          fileName: n,
          lineNumber: 228
        }
      }, this.props.body) : l.default.createElement(v.ListItem, {
        list: !0,
        style: this.props.style,
        __source: {
          fileName: n,
          lineNumber: 224
        }
      }, this.props.body)) : l.default.createElement(p.Animated.View, t({}, this._panResponder.panHandlers, {
        onLayout: function (t) {
          return o.onContentLayout(t);
        },
        style: {
          transform: [{
            translateX: this._translateX
          }],
          zIndex: 2
        },
        __source: {
          fileName: n,
          lineNumber: 236
        }
      }), this.props.list ? l.default.createElement(p.View, {
        style: [{
          backgroundColor: '#FFF'
        }, this.props.style],
        __source: {
          fileName: n,
          lineNumber: 249
        }
      }, this.props.body) : l.default.createElement(v.ListItem, {
        list: !0,
        style: this.props.style,
        __source: {
          fileName: n,
          lineNumber: 245
        }
      }, this.props.body));
    }
  }, {
    key: 'render',
    value: function () {
      return l.default.createElement(p.View, {
        style: this.props.style ? this.props.style : void 0,
        __source: {
          fileName: n,
          lineNumber: 259
        }
      }, l.default.createElement(p.View, {
        style: [O.hidden, {
          height: this.state.hiddenHeight,
          flex: 1,
          flexDirection: 'row',
          justifyContent: 'space-between'
        }],
        __source: {
          fileName: n,
          lineNumber: 260
        }
      }, l.default.createElement(c.Left, {
        style: {
          width: this.props.leftOpenValue,
          zIndex: 1
        },
        __source: {
          fileName: n,
          lineNumber: 271
        }
      }, this.props.left), l.default.createElement(w.Body, {
        style: {
          flex: 0
        },
        __source: {
          fileName: n,
          lineNumber: 274
        }
      }), l.default.createElement(f.Right, {
        style: {
          width: -this.props.rightOpenValue,
          zIndex: 1
        },
        __source: {
          fileName: n,
          lineNumber: 275
        }
      }, this.props.right)), this.renderMainContent());
    }
  }]), h;
}();
S.defaultProps = {
  leftOpenValue: 0,
  rightOpenValue: 0,
  closeOnRowPress: !0,
  disableLeftSwipe: !1,
  disableRightSwipe: !1,
  recalculateHiddenLayout: !1,
  preview: !1,
  previewDuration: 300,
  directionalDistanceChangeThreshold: 2,
  swipeToOpenPercent: 50
};
var O = {
    container: {},
    hidden: {
      bottom: 0,
      left: 0,
      overflow: 'hidden',
      position: 'absolute',
      right: 0,
      top: 0
    }
  },
  P = (0, u.connectStyle)('NativeBase.SwipeRow', {}, h.default)(S);
e.SwipeRow = P;
}
