/*!
 * module 332
 * deps: [8,13,333,334,55,59,3,77]
 */
export default function __module_332__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  l = v(r(d[2])),
  o = v(r(d[3])),
  u = v(r(d[4])),
  c = t(r(d[5])),
  f = t(r(d[6])),
  p = t(r(d[7]));
function s(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    l = new WeakMap();
  return (s = function (t) {
    return t ? l : n;
  })(t);
}
function v(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var l = s(n);
  if (l && l.has(t)) return l.get(t);
  var o = {},
    u = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
    var f = u ? Object.getOwnPropertyDescriptor(t, c) : null;
    f && (f.get || f.set) ? Object.defineProperty(o, c, f) : o[c] = t[c];
  }
  return o.default = t, l && l.set(t, o), o;
}
var b = c.default.create({
  pickerAndroid: {
    height: 50
  }
});
m.exports = function (t) {
  var s = u.useRef(null),
    v = u.useMemo(function () {
      var n = 0;
      return [u.Children.map(t.children, function (l, o) {
        if (null === l) return null;
        l.props.value === t.selectedValue && (n = o);
        var u = l.props,
          c = u.color,
          s = u.label,
          v = (0, p.default)(c);
        return (0, f.default)(null == v || 'number' == typeof v, 'Unexpected color given for PickerAndroid color prop'), {
          color: null == c ? null : v,
          label: s
        };
      }), n];
    }, [t.children, t.selectedValue]),
    y = (0, n.default)(v, 2),
    h = y[0],
    k = y[1],
    C = u.useCallback(function (n) {
      var c = n.nativeEvent.position,
        f = t.onValueChange;
      if (null != f) if (c >= 0) {
        var p = u.Children.toArray(t.children).filter(function (t) {
          return null != t;
        })[c].props.value;
        t.selectedValue !== p && f(p, c);
      } else f(null, c);
      var v = s.current;
      null != v && c !== k && ('dropdown' === t.mode ? l.Commands : o.Commands).setNativeSelectedPosition(v, k);
    }, [t.children, t.onValueChange, t.selectedValue, t.mode, k]),
    O = {
      accessibilityLabel: t.accessibilityLabel,
      enabled: t.enabled,
      items: h,
      onSelect: C,
      prompt: t.prompt,
      ref: s,
      selected: k,
      style: c.default.compose(b.pickerAndroid, t.style),
      backgroundColor: t.backgroundColor,
      testID: t.testID
    };
  return 'dropdown' === t.mode ? u.createElement(l.default, O) : u.createElement(o.default, O);
};

}
