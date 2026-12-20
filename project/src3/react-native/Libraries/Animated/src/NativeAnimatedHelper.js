/*!
 * module 242
 * deps: [8,142,243,3]
 */
export default function __module_242__(g,r,i,a,m,e,d) {
var t,
  n = r(d[0]),
  o = n(r(d[1])),
  l = n(r(d[2])),
  u = n(r(d[3])),
  s = 1,
  f = 1,
  v = !1,
  c = [],
  N = {
    enableQueue: function () {
      v = !0;
    },
    disableQueue: function () {
      (0, u.default)(l.default, 'Native animated module is not available'), v = !1;
      for (var t = 0, n = c.length; t < n; t++) {
        var o = c[t];
        l.default.connectAnimatedNodes(o[0], o[1]);
      }
      c.length = 0;
    },
    createAnimatedNode: function (t, n) {
      (0, u.default)(l.default, 'Native animated module is not available'), l.default.createAnimatedNode(t, n);
    },
    startListeningToAnimatedNodeValue: function (t) {
      (0, u.default)(l.default, 'Native animated module is not available'), l.default.startListeningToAnimatedNodeValue(t);
    },
    stopListeningToAnimatedNodeValue: function (t) {
      (0, u.default)(l.default, 'Native animated module is not available'), l.default.stopListeningToAnimatedNodeValue(t);
    },
    connectAnimatedNodes: function (t, n) {
      (0, u.default)(l.default, 'Native animated module is not available'), v ? c.push([t, n]) : l.default.connectAnimatedNodes(t, n);
    },
    disconnectAnimatedNodes: function (t, n) {
      (0, u.default)(l.default, 'Native animated module is not available'), l.default.disconnectAnimatedNodes(t, n);
    },
    startAnimatingNode: function (t, n, o, s) {
      (0, u.default)(l.default, 'Native animated module is not available'), l.default.startAnimatingNode(t, n, o, s);
    },
    stopAnimation: function (t) {
      (0, u.default)(l.default, 'Native animated module is not available'), l.default.stopAnimation(t);
    },
    setAnimatedNodeValue: function (t, n) {
      (0, u.default)(l.default, 'Native animated module is not available'), l.default.setAnimatedNodeValue(t, n);
    },
    setAnimatedNodeOffset: function (t, n) {
      (0, u.default)(l.default, 'Native animated module is not available'), l.default.setAnimatedNodeOffset(t, n);
    },
    flattenAnimatedNodeOffset: function (t) {
      (0, u.default)(l.default, 'Native animated module is not available'), l.default.flattenAnimatedNodeOffset(t);
    },
    extractAnimatedNodeOffset: function (t) {
      (0, u.default)(l.default, 'Native animated module is not available'), l.default.extractAnimatedNodeOffset(t);
    },
    connectAnimatedNodeToView: function (t, n) {
      (0, u.default)(l.default, 'Native animated module is not available'), l.default.connectAnimatedNodeToView(t, n);
    },
    disconnectAnimatedNodeFromView: function (t, n) {
      (0, u.default)(l.default, 'Native animated module is not available'), l.default.disconnectAnimatedNodeFromView(t, n);
    },
    restoreDefaultValues: function (t) {
      (0, u.default)(l.default, 'Native animated module is not available'), null != l.default.restoreDefaultValues && l.default.restoreDefaultValues(t);
    },
    dropAnimatedNode: function (t) {
      (0, u.default)(l.default, 'Native animated module is not available'), l.default.dropAnimatedNode(t);
    },
    addAnimatedEventToView: function (t, n, o) {
      (0, u.default)(l.default, 'Native animated module is not available'), l.default.addAnimatedEventToView(t, n, o);
    },
    removeAnimatedEventFromView: function (t, n, o) {
      (0, u.default)(l.default, 'Native animated module is not available'), l.default.removeAnimatedEventFromView(t, n, o);
    }
  },
  p = {
    opacity: !0,
    transform: !0,
    borderRadius: !0,
    borderBottomEndRadius: !0,
    borderBottomLeftRadius: !0,
    borderBottomRightRadius: !0,
    borderBottomStartRadius: !0,
    borderTopEndRadius: !0,
    borderTopLeftRadius: !0,
    borderTopRightRadius: !0,
    borderTopStartRadius: !0,
    elevation: !0,
    zIndex: !0,
    shadowOpacity: !0,
    shadowRadius: !0,
    scaleX: !0,
    scaleY: !0,
    translateX: !0,
    translateY: !0
  },
  b = {
    translateX: !0,
    translateY: !0,
    scale: !0,
    scaleX: !0,
    scaleY: !0,
    rotate: !0,
    rotateX: !0,
    rotateY: !0,
    rotateZ: !0,
    perspective: !0
  },
  A = {
    inputRange: !0,
    outputRange: !0,
    extrapolate: !0,
    extrapolateRight: !0,
    extrapolateLeft: !0
  };
var h = !1;
m.exports = {
  API: N,
  addWhitelistedStyleProp: function (t) {
    p[t] = !0;
  },
  addWhitelistedTransformProp: function (t) {
    b[t] = !0;
  },
  addWhitelistedInterpolationParam: function (t) {
    A[t] = !0;
  },
  validateStyles: function (t) {
    for (var n in t) if (!p.hasOwnProperty(n)) throw new Error("Style property '" + n + "' is not supported by native animated module");
  },
  validateTransform: function (t) {
    t.forEach(function (t) {
      if (!b.hasOwnProperty(t.property)) throw new Error("Property '" + t.property + "' is not supported by native animated module");
    });
  },
  validateInterpolation: function (t) {
    for (var n in t) if (!A.hasOwnProperty(n)) throw new Error("Interpolation property '" + n + "' is not supported by native animated module");
  },
  generateNewNodeTag: function () {
    return s++;
  },
  generateNewAnimationId: function () {
    return f++;
  },
  assertNativeAnimatedModule: function () {
    (0, u.default)(l.default, 'Native animated module is not available');
  },
  shouldUseNativeDriver: function (t) {
    return null == t.useNativeDriver && console.warn("Animated: `useNativeDriver` was not specified. This is a required option and must be explicitly set to `true` or `false`"), !0 !== t.useNativeDriver || l.default ? t.useNativeDriver || !1 : (h || (console.warn("Animated: `useNativeDriver` is not supported because the native animated module is missing. Falling back to JS-based animation. To resolve this, add `RCTAnimation` module to this app, or remove `useNativeDriver`. Make sure to run `pod install` first. Read more about autolinking: https://github.com/react-native-community/cli/blob/master/docs/autolinking.md"), h = !0), !1);
  },
  transformDataType: function (t) {
    return 'string' != typeof t ? t : /deg$/.test(t) ? (parseFloat(t) || 0) * Math.PI / 180 : t;
  },
  get nativeEventEmitter() {
    return t || (t = new o.default(l.default)), t;
  }
};

}
