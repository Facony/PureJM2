/*!
 * module 817
 * deps: [1,58,456,155,156,157,159,162,818,819,820,55,69,812]
 */
export default function __module_817__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var O, C;
  return C = O = function (v) {
    (0, c.default)(x, v);
    var O,
      j,
      C = (O = x, j = k(), function () {
        var t,
          n = (0, f.default)(O);
        if (j) {
          var o = (0, f.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, s.default)(this, t);
      });
    function x() {
      return (0, l.default)(this, x), C.apply(this, arguments);
    }
    return (0, u.default)(x, [{
      key: "render",
      value: function () {
        var l = this.props,
          u = l.style,
          c = l.iconStyle,
          s = l.children,
          f = (0, o.default)(l, ["style", "iconStyle", "children"]),
          v = (0, b.default)(f, w, 'style', 'name', 'size', 'color'),
          O = (0, b.default)(f, R),
          k = (0, p.default)(f, Object.keys(v), Object.keys(O), 'iconStyle', 'borderRadius', 'backgroundColor');
        v.style = c ? [S.icon, c] : S.icon;
        var j = (0, b.default)(this.props, 'color'),
          C = (0, b.default)(this.props, 'backgroundColor', 'borderRadius');
        return h.default.createElement(P.TouchableHighlight, (0, n.default)({
          style: [S.touchable, C]
        }, O), h.default.createElement(P.View, (0, n.default)({
          style: [S.container, C, u]
        }, k), h.default.createElement(t, v), (0, y.default)(s) ? h.default.createElement(P.Text, {
          style: [S.text, j]
        }, s) : s));
      }
    }]), x;
  }(h.PureComponent), O.propTypes = {
    backgroundColor: v.default.oneOfType([v.default.string, v.default.number]),
    borderRadius: v.default.number,
    color: v.default.any,
    size: v.default.number,
    iconStyle: v.default.any,
    style: v.default.any,
    children: v.default.node
  }, O.defaultProps = {
    backgroundColor: j,
    borderRadius: 5,
    color: 'white',
    size: 20
  }, C;
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  c = t(r(d[5])),
  s = t(r(d[6])),
  f = t(r(d[7])),
  y = t(r(d[8])),
  p = t(r(d[9])),
  b = t(r(d[10])),
  h = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = O(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var s = u ? Object.getOwnPropertyDescriptor(t, c) : null;
      s && (s.get || s.set) ? Object.defineProperty(l, c, s) : l[c] = t[c];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[11])),
  v = t(r(d[12])),
  P = r(d[13]);
function O(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (O = function (t) {
    return t ? o : n;
  })(t);
}
function k() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var S = P.StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      padding: 8
    },
    touchable: {
      overflow: 'hidden'
    },
    icon: {
      marginRight: 10
    },
    text: {
      fontWeight: '600',
      backgroundColor: 'transparent'
    }
  }),
  j = '#007AFF',
  w = ['ellipsizeMode', 'numberOfLines', 'textBreakStrategy', 'selectable', 'suppressHighlighting', 'allowFontScaling', 'adjustsFontSizeToFit', 'minimumFontScale'],
  R = ['accessible', 'accessibilityLabel', 'accessibilityHint', 'accessibilityComponentType', 'accessibilityRole', 'accessibilityStates', 'accessibilityTraits', 'onFocus', 'onBlur', 'disabled', 'onPress', 'onPressIn', 'onPressOut', 'onLayout', 'onLongPress', 'nativeID', 'testID', 'delayPressIn', 'delayPressOut', 'delayLongPress', 'activeOpacity', 'underlayColor', 'selectionColor', 'onShowUnderlay', 'onHideUnderlay', 'hasTVPreferredFocus', 'tvParallaxProperties'];

}
