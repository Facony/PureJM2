/*!
 * module 607
 * deps: [1,58,456,155,156,157,159,162,55,2]
 */
export default function __module_607__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  c = t(r(d[2])),
  o = t(r(d[3])),
  u = t(r(d[4])),
  l = t(r(d[5])),
  f = t(r(d[6])),
  v = t(r(d[7])),
  S = t(r(d[8])),
  s = r(d[9]);
function p(t) {
  var n = h();
  return function () {
    var c,
      o = (0, v.default)(t);
    if (n) {
      var u = (0, v.default)(this).constructor;
      c = Reflect.construct(o, arguments, u);
    } else c = o.apply(this, arguments);
    return (0, f.default)(this, c);
  };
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
var N = !1;
var b, k, y, C, w, R;
var H = {
    get NativeScreen() {
      return b = b || (0, s.requireNativeComponent)('RNSScreen');
    },
    get NativeScreenContainer() {
      return k = k || (0, s.requireNativeComponent)('RNSScreenContainer');
    },
    get NativeScreenStack() {
      return y = y || (0, s.requireNativeComponent)('RNSScreenStack');
    },
    get NativeScreenStackHeaderConfig() {
      return C = C || (0, s.requireNativeComponent)('RNSScreenStackHeaderConfig');
    },
    get NativeScreenStackHeaderSubview() {
      return w = w || (0, s.requireNativeComponent)('RNSScreenStackHeaderSubview');
    }
  },
  E = function (t) {
    (0, l.default)(v, t);
    var f = p(v);
    function v() {
      var t;
      (0, o.default)(this, v);
      for (var n = arguments.length, c = new Array(n), u = 0; u < n; u++) c[u] = arguments[u];
      return (t = f.call.apply(f, [this].concat(c))).ref = null, t.setRef = function (n) {
        t.ref = n, null == t.props.onComponentRef || t.props.onComponentRef(n);
      }, t;
    }
    return (0, u.default)(v, [{
      key: "setNativeProps",
      value: function (t) {
        var n;
        null == (n = this.ref) || n.setNativeProps(t);
      }
    }, {
      key: "render",
      value: function () {
        var t = this.props.enabled;
        if (N && (void 0 === t || t)) {
          R = R || s.Animated.createAnimatedComponent(H.NativeScreen);
          var o = this.props,
            u = (o.enabled, o.active),
            l = o.activityState,
            f = (0, c.default)(o, ["enabled", "active", "activityState"]);
          return void 0 !== u && void 0 === l && (console.warn('It appears that you are using old version of react-navigation library. Please update @react-navigation/bottom-tabs, @react-navigation/stack and @react-navigation/drawer to version 5.10.0 or above to take full advantage of new functionality added to react-native-screens'), l = 0 !== u ? 2 : 0), S.default.createElement(R, (0, n.default)({}, f, {
            activityState: l,
            ref: this.setRef
          }));
        }
        var v = this.props,
          p = (v.active, v.enabled, v.onComponentRef, (0, c.default)(v, ["active", "enabled", "onComponentRef"]));
        return S.default.createElement(s.Animated.View, (0, n.default)({}, p, {
          ref: this.setRef
        }));
      }
    }]), v;
  }(S.default.Component),
  A = function (t) {
    (0, l.default)(f, t);
    var n = p(f);
    function f() {
      return (0, o.default)(this, f), n.apply(this, arguments);
    }
    return (0, u.default)(f, [{
      key: "render",
      value: function () {
        var t = this.props,
          n = t.enabled,
          o = void 0 === n || n,
          u = (0, c.default)(t, ["enabled"]);
        return N && o ? S.default.createElement(H.NativeScreenContainer, this.props) : S.default.createElement(s.View, u);
      }
    }]), f;
  }(S.default.Component),
  V = s.StyleSheet.create({
    headerSubview: {
      position: 'absolute',
      top: 0,
      right: 0,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    }
  });
m.exports = {
  Screen: E,
  ScreenContainer: A,
  get NativeScreen() {
    return H.NativeScreen;
  },
  get NativeScreenContainer() {
    return H.NativeScreenContainer;
  },
  get ScreenStack() {
    return H.NativeScreenStack;
  },
  get ScreenStackHeaderConfig() {
    return H.NativeScreenStackHeaderConfig;
  },
  get ScreenStackHeaderSubview() {
    return H.NativeScreenStackHeaderSubview;
  },
  ScreenStackHeaderBackButtonImage: function (t) {
    return S.default.createElement(H.NativeScreenStackHeaderSubview, {
      type: "back",
      style: V.headerSubview
    }, S.default.createElement(s.Image, (0, n.default)({
      resizeMode: "center",
      fadeDuration: 0
    }, t)));
  },
  ScreenStackHeaderRightView: function (t) {
    return S.default.createElement(H.NativeScreenStackHeaderSubview, (0, n.default)({}, t, {
      type: "right",
      style: V.headerSubview
    }));
  },
  ScreenStackHeaderLeftView: function (t) {
    return S.default.createElement(H.NativeScreenStackHeaderSubview, (0, n.default)({}, t, {
      type: "left",
      style: V.headerSubview
    }));
  },
  ScreenStackHeaderCenterView: function (t) {
    return S.default.createElement(H.NativeScreenStackHeaderSubview, (0, n.default)({}, t, {
      type: "center",
      style: V.headerSubview
    }));
  },
  enableScreens: function () {
    var t = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
    (N = t) && !s.UIManager.getViewManagerConfig('RNSScreen') && console.error("Screen native module hasn't been linked. Please check the react-native-screens README for more details");
  },
  screensEnabled: function () {
    return N;
  },
  shouldUseActivityState: !0
};
}
