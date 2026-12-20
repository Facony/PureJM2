/*!
 * module 1570
 * deps: [1,440,459,155,156,157,159,162,481,58,55,2,567]
 */
export default function __module_1570__(g,r,i,a,m,e,d) {
var o = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = o(r(d[1])),
  n = o(r(d[2])),
  l = o(r(d[3])),
  s = o(r(d[4])),
  c = o(r(d[5])),
  u = o(r(d[6])),
  p = o(r(d[7])),
  f = o(r(d[8])),
  h = o(r(d[9])),
  y = o(r(d[10])),
  b = r(d[11]);
function S() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (o) {
    return !1;
  }
}
var v = (0, r(d[12]).isIphoneX)() ? 83 : 49,
  k = ['keyboardWillShow', 'keyboardDidShow', 'keyboardWillHide', 'keyboardDidHide', 'keyboardWillChangeFrame', 'keyboardDidChangeFrame'],
  T = function (o) {
    return 'on' + o[0].toUpperCase() + o.substring(1);
  };
k.reduce(function (o, t) {
  return (0, h.default)({}, o, (0, f.default)({}, T(t), Function));
}, {});
var I = {
  enableOnAndroid: !1,
  contentContainerStyle: void 0,
  enableAutomaticScroll: !0,
  extraHeight: 75,
  extraScrollHeight: 0,
  enableResetScrollToCoords: !0,
  keyboardOpeningTime: 250,
  viewIsInsideTabBar: !1,
  refPropName: 'ref',
  extractNativeRef: function (o) {
    return o.getNode ? o.getNode() : o;
  }
};
function w(o) {
  var w,
    _,
    R,
    x = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    H = (0, h.default)({}, I, x);
  return _ = w = function (I) {
    (0, c.default)(x, I);
    var w,
      _,
      R = (w = x, _ = S(), function () {
        var o,
          t = (0, p.default)(w);
        if (_) {
          var n = (0, p.default)(this).constructor;
          o = Reflect.construct(t, arguments, n);
        } else o = t.apply(this, arguments);
        return (0, u.default)(this, o);
      });
    function x(o) {
      var s;
      (0, l.default)(this, x), (s = R.call(this, o)).getScrollResponder = function () {
        return s._rnkasv_keyboardView && s._rnkasv_keyboardView.getScrollResponder && s._rnkasv_keyboardView.getScrollResponder();
      }, s.scrollToPosition = function (o, t) {
        var n = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          l = s.getScrollResponder();
        l && l.scrollResponderScrollTo({
          x: o,
          y: t,
          animated: n
        });
      }, s.scrollToEnd = function () {
        var o = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          t = s.getScrollResponder();
        t && t.scrollResponderScrollToEnd({
          animated: o
        });
      }, s.scrollForExtraHeightOnAndroid = function (o) {
        s.scrollToPosition(0, s.position.y + o, !0);
      }, s.scrollToFocusedInput = function (o, t, n) {
        void 0 === t && (t = s.props.extraHeight || 0), void 0 === n && (n = s.props.keyboardOpeningTime || 0), setTimeout(function () {
          if (s.mountedComponent) {
            var n = s.getScrollResponder();
            n && n.scrollResponderScrollNativeHandleToKeyboard(o, t, !0);
          }
        }, n);
      }, s.scrollIntoView = function (o) {
        var l,
          c,
          u,
          p,
          f,
          h,
          y,
          b,
          S,
          v,
          k = arguments;
        return t.default.async(function (T) {
          for (;;) switch (T.prev = T.next) {
            case 0:
              if (l = k.length > 1 && void 0 !== k[1] ? k[1] : {}, s._rnkasv_keyboardView && o) {
                T.next = 3;
                break;
              }
              return T.abrupt("return");
            case 3:
              return T.next = 5, t.default.awrap(Promise.all([s._measureElement(s._rnkasv_keyboardView), s._measureElement(o)]));
            case 5:
              c = T.sent, u = (0, n.default)(c, 2), p = u[0], f = u[1], h = l.getScrollPosition || s._defaultGetScrollPosition, y = h(p, f, s.position), b = y.x, S = y.y, v = y.animated, s.scrollToPosition(b, S, v);
            case 12:
            case "end":
              return T.stop();
          }
        }, null, null, null, Promise);
      }, s._defaultGetScrollPosition = function (o, t, n) {
        return {
          x: 0,
          y: Math.max(0, t.y - o.y + n.y),
          animated: !0
        };
      }, s._measureElement = function (o) {
        var t = (0, b.findNodeHandle)(o);
        return new Promise(function (o) {
          b.UIManager.measureInWindow(t, function (t, n, l, s) {
            o({
              x: t,
              y: n,
              width: l,
              height: s
            });
          });
        });
      }, s._updateKeyboardSpace = function (o) {
        if (s.props.enableAutomaticScroll) {
          var t = o.endCoordinates.height + s.props.extraScrollHeight;
          s.props.viewIsInsideTabBar && (t -= v), s.setState({
            keyboardSpace: t
          });
          var n = b.TextInput.State.currentlyFocusedField(),
            l = s.getScrollResponder();
          if (!n || !l) return;
          b.UIManager.viewIsDescendantOf(n, l.getInnerViewNode(), function (l) {
            l && b.UIManager.measureInWindow(n, function (l, c, u, p) {
              var f = c + p,
                h = o.endCoordinates.screenY,
                y = s.props.extraScrollHeight + s.props.extraHeight;
              'ios' === b.Platform.OS ? f > h - y && s._scrollToFocusedInputWithNodeHandle(n) : f > h ? (t -= f - h, s.setState({
                keyboardSpace: t
              }), s.scrollForExtraHeightOnAndroid(y)) : f > h - y && s.scrollForExtraHeightOnAndroid(y - (h - f));
            });
          });
        }
        s.props.resetScrollToCoords || s.defaultResetScrollToCoords || (s.defaultResetScrollToCoords = s.position);
      }, s._resetKeyboardSpace = function () {
        var o = s.props.viewIsInsideTabBar ? v : 0;
        s.setState({
          keyboardSpace: o
        }), !1 !== s.props.enableResetScrollToCoords ? s.props.resetScrollToCoords ? s.scrollToPosition(s.props.resetScrollToCoords.x, s.props.resetScrollToCoords.y, !0) : s.defaultResetScrollToCoords ? (s.scrollToPosition(s.defaultResetScrollToCoords.x, s.defaultResetScrollToCoords.y, !0), s.defaultResetScrollToCoords = null) : s.scrollToPosition(0, 0, !0) : s.defaultResetScrollToCoords = null;
      }, s._scrollToFocusedInputWithNodeHandle = function (o, t, n) {
        void 0 === t && (t = s.props.extraHeight);
        var l = (0, b.findNodeHandle)(o);
        s.scrollToFocusedInput(l, t + s.props.extraScrollHeight, void 0 !== n ? n : s.props.keyboardOpeningTime || 0);
      }, s._handleOnScroll = function (o) {
        s.position = o.nativeEvent.contentOffset;
      }, s._handleRef = function (o) {
        s._rnkasv_keyboardView = o ? H.extractNativeRef(o) : o, s.props.innerRef && s.props.innerRef(s._rnkasv_keyboardView);
      }, s.update = function () {
        var o = b.TextInput.State.currentlyFocusedField(),
          t = s.getScrollResponder();
        o && t && s._scrollToFocusedInputWithNodeHandle(o);
      }, s.keyboardWillShowEvent = void 0, s.keyboardWillHideEvent = void 0, s.callbacks = {}, s.position = {
        x: 0,
        y: 0
      }, s.defaultResetScrollToCoords = null;
      var c = o.viewIsInsideTabBar ? v : 0;
      return s.state = {
        keyboardSpace: c
      }, s;
    }
    return (0, s.default)(x, [{
      key: "componentDidMount",
      value: function () {
        var o = this;
        this.mountedComponent = !0, 'ios' === b.Platform.OS ? (this.keyboardWillShowEvent = b.Keyboard.addListener('keyboardWillShow', this._updateKeyboardSpace), this.keyboardWillHideEvent = b.Keyboard.addListener('keyboardWillHide', this._resetKeyboardSpace)) : 'android' === b.Platform.OS && this.props.enableOnAndroid && (this.keyboardWillShowEvent = b.Keyboard.addListener('keyboardDidShow', this._updateKeyboardSpace), this.keyboardWillHideEvent = b.Keyboard.addListener('keyboardDidHide', this._resetKeyboardSpace)), k.forEach(function (t) {
          var n = T(t);
          o.props[n] && (o.callbacks[t] = b.Keyboard.addListener(t, o.props[n]));
        });
      }
    }, {
      key: "componentDidUpdate",
      value: function (o) {
        if (this.props.viewIsInsideTabBar !== o.viewIsInsideTabBar) {
          var t = this.props.viewIsInsideTabBar ? v : 0;
          this.state.keyboardSpace !== t && this.setState({
            keyboardSpace: t
          });
        }
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        this.mountedComponent = !1, this.keyboardWillShowEvent && this.keyboardWillShowEvent.remove(), this.keyboardWillHideEvent && this.keyboardWillHideEvent.remove(), Object.values(this.callbacks).forEach(function (o) {
          return o.remove();
        });
      }
    }, {
      key: "render",
      value: function () {
        var t,
          n = this.props,
          l = n.enableOnAndroid,
          s = n.contentContainerStyle,
          c = n.onScroll;
        'android' === b.Platform.OS && l && (t = [].concat(s).concat({
          paddingBottom: ((s || {}).paddingBottom || 0) + this.state.keyboardSpace
        }));
        var u = (0, f.default)({}, H.refPropName, this._handleRef);
        return y.default.createElement(o, (0, h.default)({}, u, {
          keyboardDismissMode: "interactive",
          contentInset: {
            bottom: this.state.keyboardSpace
          },
          automaticallyAdjustContentInsets: !1,
          showsVerticalScrollIndicator: !0,
          scrollEventThrottle: 1
        }, this.props, {
          contentContainerStyle: t || s,
          keyboardSpace: this.state.keyboardSpace,
          getScrollResponder: this.getScrollResponder,
          scrollToPosition: this.scrollToPosition,
          scrollToEnd: this.scrollToEnd,
          scrollForExtraHeightOnAndroid: this.scrollForExtraHeightOnAndroid,
          scrollToFocusedInput: this.scrollToFocusedInput,
          scrollIntoView: this.scrollIntoView,
          resetKeyboardSpace: this._resetKeyboardSpace,
          handleOnScroll: this._handleOnScroll,
          update: this.update,
          onScroll: b.Animated.forkEvent(c, this._handleOnScroll)
        }));
      }
    }]), x;
  }(y.default.Component), w.displayName = "KeyboardAware" + ((R = o) && (R.displayName || R.name) || 'Component'), w.defaultProps = {
    enableAutomaticScroll: H.enableAutomaticScroll,
    extraHeight: H.extraHeight,
    extraScrollHeight: H.extraScrollHeight,
    enableResetScrollToCoords: H.enableResetScrollToCoords,
    keyboardOpeningTime: H.keyboardOpeningTime,
    viewIsInsideTabBar: H.viewIsInsideTabBar,
    enableOnAndroid: H.enableOnAndroid
  }, _;
}
var _ = function (o) {
  return 'object' != typeof o || o.displayName ? w(o) : function (t) {
    return w(t, o);
  };
};
e.default = _;
}
