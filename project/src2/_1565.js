/*!
 * module 1565
 * deps: [55,2,1430,1502,1458,1507,1509,1566]
 */
export default function __module_1565__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ToastContainer = void 0;
var t = Object.assign || function (t) {
    for (var o = 1; o < arguments.length; o++) {
      var n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  },
  o = 'src/basic/ToastContainer.js',
  n = function () {
    function t(t, o) {
      for (var n = 0; n < o.length; n++) {
        var s = o[n];
        s.enumerable = s.enumerable || !1, s.configurable = !0, "value" in s && (s.writable = !0), Object.defineProperty(t, s.key, s);
      }
    }
    return function (o, n, s) {
      return n && t(o.prototype, n), s && t(o, s), o;
    };
  }(),
  s = r(d[0]),
  u = v(s),
  l = r(d[1]),
  c = r(d[2]),
  y = v(r(d[3])),
  f = r(d[4]),
  h = r(d[5]),
  b = r(d[6]),
  p = r(d[7]);
function v(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function T(t, o) {
  var n = {};
  for (var s in t) o.indexOf(s) >= 0 || Object.prototype.hasOwnProperty.call(t, s) && (n[s] = t[s]);
  return n;
}
function S(t, o) {
  if (!(t instanceof o)) throw new TypeError("Cannot call a class as a function");
}
function _(t, o) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !o || "object" != typeof o && "function" != typeof o ? t : o;
}
function k(t, o) {
  if ("function" != typeof o && null !== o) throw new TypeError("Super expression must either be null or a function, not " + typeof o);
  t.prototype = Object.create(o && o.prototype, {
    constructor: {
      value: t,
      enumerable: !1,
      writable: !0,
      configurable: !0
    }
  }), o && (Object.setPrototypeOf ? Object.setPrototypeOf(t, o) : t.__proto__ = o);
}
var w = 'absolute',
  x = 'bottom',
  O = 'top',
  V = function (c) {
    function y(t) {
      S(this, y);
      var o = _(this, (y.__proto__ || Object.getPrototypeOf(y)).call(this, t));
      return o.state = {
        fadeAnim: new l.Animated.Value(0),
        pan: new l.Animated.ValueXY({
          x: 0,
          y: 0
        }),
        keyboardHeight: 0,
        isKeyboardVisible: !1,
        modalVisible: !1
      }, o.keyboardDidHide = o.keyboardDidHide.bind(o), o.keyboardDidShow = o.keyboardDidShow.bind(o), o._panResponder = l.PanResponder.create({
        onMoveShouldSetPanResponderCapture: function () {
          return !0;
        },
        onPanResponderRelease: function (t, n) {
          var s = n.dx;
          0 !== s && l.Animated.timing(o.state.pan, {
            toValue: {
              x: s,
              y: 0
            },
            duration: 100
          }).start(function () {
            return o.closeToast('swipe');
          });
        }
      }), o;
    }
    return k(y, s.Component), n(y, null, [{
      key: 'show',
      value: function (t) {
        var o = T(t, []);
        this.toastInstance._root.showToast({
          config: o
        });
      }
    }, {
      key: 'hide',
      value: function () {
        this.toastInstance._root.getModalState() && this.toastInstance._root.closeToast('functionCall');
      }
    }]), n(y, [{
      key: 'componentDidMount',
      value: function () {
        l.Keyboard.addListener('keyboardDidShow', this.keyboardDidShow), l.Keyboard.addListener('keyboardDidHide', this.keyboardDidHide);
      }
    }, {
      key: 'getToastStyle',
      value: function () {
        return {
          position: w,
          opacity: this.state.fadeAnim,
          width: '100%',
          elevation: 9,
          paddingHorizontal: l.Platform.OS === f.PLATFORM.IOS ? 20 : 0,
          top: this.state.position === O ? 30 : void 0,
          bottom: this.state.position === x ? this.getTop() : void 0
        };
      }
    }, {
      key: 'getTop',
      value: function () {
        return l.Platform.OS === f.PLATFORM.IOS ? this.state.isKeyboardVisible ? this.state.keyboardHeight : 30 : 0;
      }
    }, {
      key: 'getButtonText',
      value: function (t) {
        if (t) {
          if (0 === t.trim().length) return;
          return t;
        }
      }
    }, {
      key: 'getModalState',
      value: function () {
        return this.state.modalVisible;
      }
    }, {
      key: 'keyboardDidHide',
      value: function () {
        this.setState({
          keyboardHeight: 0,
          isKeyboardVisible: !1
        });
      }
    }, {
      key: 'keyboardDidShow',
      value: function (t) {
        this.setState({
          keyboardHeight: t.endCoordinates.height,
          isKeyboardVisible: !0
        });
      }
    }, {
      key: 'showToast',
      value: function (t) {
        var o = t.config;
        if (this.setState({
          modalVisible: !0,
          text: o.text,
          buttonText: this.getButtonText(o.buttonText),
          type: o.type,
          position: o.position ? o.position : x,
          supportedOrientations: o.supportedOrientations,
          style: o.style,
          buttonTextStyle: o.buttonTextStyle,
          buttonStyle: o.buttonStyle,
          textStyle: o.textStyle,
          onClose: o.onClose
        }), this.closeTimeout && clearTimeout(this.closeTimeout), 0 !== o.duration) {
          var n = o.duration > 0 ? o.duration : 1500;
          this.closeTimeout = setTimeout(this.closeToast.bind(this, 'timeout'), n);
        }
        l.Animated.timing(this.state.fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: !1
        }).start();
      }
    }, {
      key: 'closeModal',
      value: function (t) {
        this.setState({
          modalVisible: !1
        });
        var o = this.state.onClose;
        o && 'function' == typeof o && o(t);
      }
    }, {
      key: 'closeToast',
      value: function (t) {
        var o = this;
        clearTimeout(this.closeTimeout), l.Animated.timing(this.state.fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: !1
        }).start(function () {
          o.closeModal.bind(o, t), o.state.pan.setValue({
            x: 0,
            y: 0
          });
        });
      }
    }, {
      key: 'render',
      value: function () {
        var n = this;
        if (this.state.modalVisible) {
          var s = this.state.pan,
            c = s.x,
            y = s.y;
          return u.default.createElement(l.Animated.View, t({}, this._panResponder.panHandlers, {
            style: [this.getToastStyle(), {
              transform: [{
                translateX: c
              }, {
                translateY: y
              }]
            }],
            __source: {
              fileName: o,
              lineNumber: 175
            }
          }), u.default.createElement(p.Toast, {
            style: [this.state.style],
            danger: 'danger' === this.state.type,
            success: 'success' === this.state.type,
            warning: 'warning' === this.state.type,
            __source: {
              fileName: o,
              lineNumber: 182
            }
          }, u.default.createElement(h.Text, {
            style: this.state.textStyle,
            __source: {
              fileName: o,
              lineNumber: 188
            }
          }, this.state.text), this.state.buttonText && u.default.createElement(b.Button, {
            style: this.state.buttonStyle,
            onPress: function () {
              return n.closeToast('user');
            },
            __source: {
              fileName: o,
              lineNumber: 190
            }
          }, u.default.createElement(h.Text, {
            style: this.state.buttonTextStyle,
            __source: {
              fileName: o,
              lineNumber: 194
            }
          }, this.state.buttonText))));
        }
        return null;
      }
    }]), y;
  }();
V.propTypes = t({}, l.ViewPropTypes);
var P = (0, c.connectStyle)('NativeBase.ToastContainer', {}, y.default)(V);
e.ToastContainer = P;
}
