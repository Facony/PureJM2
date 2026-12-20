/*!
 * module 2009
 * deps: [1,412,58,459,456,55,2,2010,2011]
 */
export default function __module_2009__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  l = r(d[1]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = n(r(d[2])),
  t = n(r(d[3])),
  u = n(r(d[4])),
  s = l(r(d[5])),
  f = r(d[6]),
  c = n(r(d[7])),
  p = n(r(d[8])),
  v = "/home/runner/work/Accordion-Collapse-react-native/Accordion-Collapse-react-native/src/components/Collapse/index.js",
  h = s.default.forwardRef(function (n, l) {
    var h = n.isExpanded,
      b = void 0 !== h && h,
      _ = n.disabled,
      C = void 0 !== _ && _,
      w = n.onToggle,
      E = void 0 === w ? function () {} : w,
      P = n.handleLongPress,
      y = void 0 === P ? function () {} : P,
      N = n.children,
      x = (0, u.default)(n, ["isExpanded", "disabled", "onToggle", "handleLongPress", "children"]),
      L = (0, s.useState)(b),
      T = (0, t.default)(L, 2),
      j = T[0],
      k = T[1];
    (0, s.useEffect)(function () {
      k(b);
    }, [b]);
    var A = null,
      O = null;
    return s.default.Children.forEach(N, function (n) {
      n.type === c.default ? A = n : n.type === p.default && (O = n);
    }), null === A ? (console.warn("header wasn't found to be rendered. Please make sure you have wrapped an CollapseHeader in the Collapse Component."), null) : s.default.createElement(f.View, (0, o.default)({
      ref: l
    }, x, {
      __source: {
        fileName: v,
        lineNumber: 42
      }
    }), s.default.createElement(f.TouchableOpacity, {
      disabled: C,
      onPress: function () {
        E(!j), k(!j);
      },
      onLongPress: y,
      __source: {
        fileName: v,
        lineNumber: 43
      }
    }, A), j && O);
  });
e.default = h;
}
