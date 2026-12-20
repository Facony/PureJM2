/*!
 * module 1035
 * deps: [1,58,456,55,2,997]
 */
export default function __module_1035__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var o = t.style,
    f = t.children,
    b = t.borderless,
    h = void 0 !== b && b,
    p = (0, u.default)(t, ["style", "children", "borderless"]),
    v = (0, c.useSharedProps)(),
    y = v.pressableHightlightColor,
    E = v.GenericPressable;
  if (E) return n.default.createElement(E, (0, l.default)({
    style: o
  }, p), f);
  if ('android' === s.Platform.OS) return n.default.createElement(s.View, {
    style: o
  }, n.default.createElement(s.TouchableNativeFeedback, (0, l.default)({
    useForeground: !0,
    background: s.TouchableNativeFeedback.Ripple(y, h)
  }, p), n.default.createElement(s.View, {
    testID: "generic-pressable"
  }, f)));
  return n.default.createElement(s.TouchableHighlight, (0, l.default)({
    underlayColor: y,
    style: o
  }, p), n.default.createElement(s.View, {
    testID: "generic-pressable"
  }, f));
};
var l = t(r(d[1])),
  u = t(r(d[2])),
  n = t(r(d[3])),
  s = r(d[4]),
  c = r(d[5]);
}
