/*!
 * module 212
 * deps: [25,26,40,36,38,35,12,213,55,217,207,218,45,186,228,77]
 */
export default function __module_212__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  o = r(d[2]),
  s = r(d[3]),
  l = r(d[4]),
  u = r(d[5]),
  p = r(d[6]);
function c() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (n) {
    return !1;
  }
}
var f = r(d[7]),
  h = r(d[8]),
  R = r(d[9]),
  v = r(d[10]),
  H = r(d[11]),
  T = r(d[12]),
  y = r(d[13]),
  b = r(d[14]),
  S = r(d[15]),
  w = {
    top: 20,
    left: 20,
    right: 20,
    bottom: 30
  },
  x = {
    validAttributes: p({}, R.UIView, {
      isHighlighted: !0,
      numberOfLines: !0,
      ellipsizeMode: !0,
      allowFontScaling: !0,
      maxFontSizeMultiplier: !0,
      disabled: !0,
      selectable: !0,
      selectionColor: !0,
      adjustsFontSizeToFit: !0,
      minimumFontScale: !0,
      textBreakStrategy: !0,
      onTextLayout: !0,
      onInlineViewLayout: !0,
      dataDetectorType: !0
    }),
    directEventTypes: {
      topTextLayout: {
        registrationName: 'onTextLayout'
      },
      topInlineViewLayout: {
        registrationName: 'onInlineViewLayout'
      }
    },
    uiViewClassName: 'RCTText'
  },
  P = function (f) {
    s(x, f);
    var R,
      T,
      y = (R = x, T = c(), function () {
        var n,
          t = u(R);
        if (T) {
          var o = u(this).constructor;
          n = Reflect.construct(t, arguments, o);
        } else n = t.apply(this, arguments);
        return l(this, n);
      });
    function x() {
      var t;
      n(this, x);
      for (var s = arguments.length, l = new Array(s), u = 0; u < s; u++) l[u] = arguments[u];
      return (t = y.call.apply(y, [this].concat(l))).state = p({}, H.Mixin.touchableGetInitialState(), {
        isHighlighted: !1,
        createResponderHandlers: t._createResponseHandlers.bind(o(t)),
        responseHandlers: null
      }), t;
    }
    return t(x, [{
      key: "render",
      value: function () {
        var n = this.props;
        return C(n) && (n = p({}, n, this.state.responseHandlers, {
          isHighlighted: this.state.isHighlighted
        })), null != n.selectionColor && (n = p({}, n, {
          selectionColor: S(n.selectionColor)
        })), h.createElement(v.Consumer, null, function (t) {
          return t ? h.createElement(V, p({}, n, {
            ref: n.forwardedRef
          })) : h.createElement(v.Provider, {
            value: !0
          }, h.createElement(M, p({}, n, {
            ref: n.forwardedRef
          })));
        });
      }
    }, {
      key: "_createResponseHandlers",
      value: function () {
        var n = this;
        return {
          onStartShouldSetResponder: function () {
            var t = n.props.onStartShouldSetResponder,
              o = null != t && t() || C(n.props);
            return o && n._attachTouchHandlers(), o;
          },
          onResponderGrant: function (t, o) {
            b(n.touchableHandleResponderGrant)(t, o), null != n.props.onResponderGrant && n.props.onResponderGrant.call(n, t, o);
          },
          onResponderMove: function (t) {
            b(n.touchableHandleResponderMove)(t), null != n.props.onResponderMove && n.props.onResponderMove.call(n, t);
          },
          onResponderRelease: function (t) {
            b(n.touchableHandleResponderRelease)(t), null != n.props.onResponderRelease && n.props.onResponderRelease.call(n, t);
          },
          onResponderTerminate: function (t) {
            b(n.touchableHandleResponderTerminate)(t), null != n.props.onResponderTerminate && n.props.onResponderTerminate.call(n, t);
          },
          onResponderTerminationRequest: function () {
            var t = n.props.onResponderTerminationRequest;
            return !!b(n.touchableHandleResponderTerminationRequest)() && (null == t || t());
          }
        };
      }
    }, {
      key: "_attachTouchHandlers",
      value: function () {
        var n = this;
        if (null == this.touchableGetPressRectOffset) {
          for (var t in H.Mixin) 'function' == typeof H.Mixin[t] && (this[t] = H.Mixin[t].bind(this));
          this.touchableHandleActivePressIn = function () {
            !n.props.suppressHighlighting && C(n.props) && n.setState({
              isHighlighted: !0
            });
          }, this.touchableHandleActivePressOut = function () {
            !n.props.suppressHighlighting && C(n.props) && n.setState({
              isHighlighted: !1
            });
          }, this.touchableHandlePress = function (t) {
            null != n.props.onPress && n.props.onPress(t);
          }, this.touchableHandleLongPress = function (t) {
            null != n.props.onLongPress && n.props.onLongPress(t);
          }, this.touchableGetPressRectOffset = function () {
            return null == n.props.pressRetentionOffset ? w : n.props.pressRetentionOffset;
          };
        }
      }
    }], [{
      key: "getDerivedStateFromProps",
      value: function (n, t) {
        return null == t.responseHandlers && C(n) ? {
          responseHandlers: t.createResponderHandlers()
        } : null;
      }
    }]), x;
  }(h.Component);
P.defaultProps = {
  accessible: !0,
  allowFontScaling: !0,
  ellipsizeMode: 'tail'
}, P.viewConfig = x;
var C = function (n) {
    return null != n.onPress || null != n.onLongPress || null != n.onStartShouldSetResponder;
  },
  M = y(x.uiViewClassName, function () {
    return x;
  }),
  V = null == T.getViewManagerConfig('RCTVirtualText') ? M : y('RCTVirtualText', function () {
    return {
      validAttributes: p({}, R.UIView, {
        isHighlighted: !0,
        maxFontSizeMultiplier: !0
      }),
      uiViewClassName: 'RCTVirtualText'
    };
  }),
  L = h.forwardRef(function (n, t) {
    return h.createElement(P, p({}, n, {
      forwardedRef: t
    }));
  });
L.displayName = 'Text', L.propTypes = f, m.exports = L;

}
