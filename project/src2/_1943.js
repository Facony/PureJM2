/*!
 * module 1943
 * deps: [1,58,456,155,156,157,159,162,55,69,2,1932,1922]
 */
export default function __module_1943__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Image = void 0;
var o = t(r(d[1])),
  n = t(r(d[2])),
  l = t(r(d[3])),
  c = t(r(d[4])),
  s = t(r(d[5])),
  u = t(r(d[6])),
  f = t(r(d[7])),
  h = t(r(d[8])),
  p = t(r(d[9])),
  y = r(d[10]),
  v = r(d[11]),
  S = r(d[12]);
function b() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var I = function (t) {
  (0, s.default)(I, t);
  var p,
    v,
    S = (p = I, v = b(), function () {
      var t,
        o = (0, f.default)(p);
      if (v) {
        var n = (0, f.default)(this).constructor;
        t = Reflect.construct(o, arguments, n);
      } else t = o.apply(this, arguments);
      return (0, u.default)(this, t);
    });
  function I() {
    var t;
    (0, l.default)(this, I);
    for (var o = arguments.length, n = new Array(o), c = 0; c < o; c++) n[c] = arguments[c];
    return (t = S.call.apply(S, [this].concat(n))).state = {
      placeholderOpacity: new y.Animated.Value(1)
    }, t.onLoad = function (o) {
      var n = t.props,
        l = n.transition,
        c = n.onLoad;
      if (l) {
        var s = 200 * Math.random();
        setTimeout(function () {
          y.Animated.timing(t.state.placeholderOpacity, {
            toValue: 0,
            duration: 350,
            useNativeDriver: 'android' !== y.Platform.OS
          }).start();
        }, 'android' === y.Platform.OS ? 0 : Math.floor(100 + s)), c && c(o);
      } else t.state.placeholderOpacity.setValue(0);
    }, t;
  }
  return (0, c.default)(I, [{
    key: "render",
    value: function () {
      var t = this.props,
        l = t.onPress,
        c = t.onLongPress,
        s = t.Component,
        u = void 0 === s ? l || c ? y.TouchableOpacity : y.View : s,
        f = t.placeholderStyle,
        p = t.PlaceholderContent,
        v = t.containerStyle,
        S = t.style,
        b = t.ImageComponent,
        I = t.children,
        P = (0, n.default)(t, ["onPress", "onLongPress", "Component", "placeholderStyle", "PlaceholderContent", "containerStyle", "style", "ImageComponent", "children"]),
        O = Boolean(P.source),
        T = y.StyleSheet.flatten(S),
        w = T.width,
        _ = T.height,
        E = (0, n.default)(T, ["width", "height"]);
      return h.default.createElement(u, {
        onPress: l,
        onLongPress: c,
        accessibilityIgnoresInvertColors: !0,
        style: y.StyleSheet.flatten([C.container, v])
      }, h.default.createElement(b, (0, o.default)({
        testID: "RNE__Image"
      }, P, {
        onLoad: this.onLoad,
        style: y.StyleSheet.flatten([y.StyleSheet.absoluteFill, {
          width: w,
          height: _
        }, E])
      })), h.default.createElement(y.Animated.View, {
        pointerEvents: O ? 'none' : 'auto',
        accessibilityElementsHidden: O,
        importantForAccessibility: O ? 'no-hide-descendants' : 'yes',
        style: [C.placeholderContainer, {
          opacity: O ? this.state.placeholderOpacity : 1
        }]
      }, h.default.createElement(y.View, {
        testID: "RNE__Image__placeholder",
        style: y.StyleSheet.flatten([S, C.placeholder, f])
      }, p)), h.default.createElement(y.View, {
        style: S
      }, I));
    }
  }]), I;
}(h.default.Component);
e.Image = I;
var C = {
  container: {
    backgroundColor: 'transparent',
    position: 'relative',
    overflow: 'hidden'
  },
  placeholderContainer: (0, o.default)({}, y.StyleSheet.absoluteFillObject),
  placeholder: {
    backgroundColor: '#bdbdbd',
    alignItems: 'center',
    justifyContent: 'center'
  }
};
I.propTypes = (0, o.default)({}, y.Image.propTypes, {
  Component: p.default.oneOf([y.View, y.TouchableOpacity, y.TouchableHighlight, y.TouchableNativeFeedback, y.TouchableWithoutFeedback]),
  onPress: p.default.func,
  onLongPress: p.default.func,
  ImageComponent: p.default.elementType,
  PlaceholderContent: v.nodeType,
  containerStyle: p.default.oneOfType([p.default.object, p.default.array]),
  placeholderStyle: p.default.oneOfType([p.default.object, p.default.array]),
  transition: p.default.bool
}), I.defaultProps = {
  ImageComponent: y.Image,
  style: {},
  transition: !0
}, I.getSize = y.Image.getSize, I.getSizeWithHeaders = y.Image.getSizeWithHeaders, I.prefetch = y.Image.prefetch, I.abortPrefetch = y.Image.abortPrefetch, I.queryCache = y.Image.queryCache, I.resolveAssetSource = y.Image.resolveAssetSource;
var P = (0, S.withTheme)(I, 'Image');
e.default = P;
}
