/*!
 * module 2129
 * deps: [1,58,459,55,2,2130,2131]
 */
export default function __module_2129__(g,r,i,a,m,e,d) {
'use strict';

var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = n(r(d[1])),
  l = n(r(d[2])),
  t = function (n, o) {
    if (!o && n && n.__esModule) return n;
    if (null === n || "object" != typeof n && "function" != typeof n) return {
      default: n
    };
    var l = f(o);
    if (l && l.has(n)) return l.get(n);
    var t = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in n) if ("default" !== c && Object.prototype.hasOwnProperty.call(n, c)) {
      var s = u ? Object.getOwnPropertyDescriptor(n, c) : null;
      s && (s.get || s.set) ? Object.defineProperty(t, c, s) : t[c] = n[c];
    }
    t.default = n, l && l.set(n, t);
    return t;
  }(r(d[3])),
  u = r(d[4]),
  c = n(r(d[5])),
  s = n(r(d[6]));
function f(n) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    l = new WeakMap();
  return (f = function (n) {
    return n ? l : o;
  })(n);
}
var p = 'picker',
  v = 'dropdown';
var b = t.forwardRef(function (n, f) {
  var b = t.useRef(null);
  t.useImperativeHandle(f, function () {
    var o = u.UIManager.getViewManagerConfig(n.mode === v ? 'RNCAndroidDialogPicker' : 'RNCAndroidDropdownPicker');
    return {
      blur: function () {
        o.Commands && u.UIManager.dispatchViewManagerCommand((0, u.findNodeHandle)(b.current), o.Commands.blur, []);
      },
      focus: function () {
        o.Commands && u.UIManager.dispatchViewManagerCommand((0, u.findNodeHandle)(b.current), o.Commands.focus, []);
      }
    };
  });
  var C = t.useMemo(function () {
      var l = 0;
      return [t.Children.map(n.children, function (t, c) {
        if (null === t) return null;
        t.props.value === n.selectedValue && (l = c);
        var s = t.props.enabled,
          f = void 0 === s || s,
          p = t.props,
          v = p.color,
          b = p.label,
          C = p.style,
          y = void 0 === C ? {} : C,
          w = (0, u.processColor)(v);
        return {
          color: null == v ? null : w,
          label: b,
          enabled: f,
          style: (0, o.default)({}, y, {
            color: y.color ? (0, u.processColor)(y.color) : null,
            backgroundColor: y.color ? (0, u.processColor)(y.backgroundColor) : null
          })
        };
      }), l];
    }, [n.children, n.selectedValue]),
    y = (0, l.default)(C, 2),
    w = y[0],
    h = y[1],
    M = t.useCallback(function (o) {
      var l = o.nativeEvent.position,
        u = n.onValueChange;
      if (null != u) if (l >= 0) {
        var c = t.Children.toArray(n.children).filter(function (n) {
          return null != n;
        })[l].props.value;
        n.selectedValue !== c && u(c, l);
      } else u(null, l);
      var s = b.current;
      s[p] && h !== l && s[p].setNativeProps({
        selected: h
      });
    }, [n.children, n.onValueChange, n.selectedValue, h]),
    k = n.mode === v ? s.default : c.default,
    O = {
      accessibilityLabel: n.accessibilityLabel,
      enabled: n.enabled,
      items: w,
      onBlur: n.onBlur,
      onFocus: n.onFocus,
      onSelect: M,
      prompt: n.prompt,
      ref: b,
      selected: h,
      style: n.style,
      backgroundColor: n.backgroundColor,
      dropdownIconColor: (0, u.processColor)(n.dropdownIconColor),
      testID: n.testID,
      numberOfLines: n.numberOfLines
    };
  return t.createElement(k, (0, o.default)({
    ref: p
  }, O));
});
e.default = b;
}
