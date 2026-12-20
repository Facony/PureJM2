/*!
 * module 342
 * deps: [8,12,53,343,49,55,59]
 */
export default function __module_342__(g,r,i,a,m,e,d) {
'use strict';

var n,
  l = r(d[0]),
  t = l(r(d[1])),
  u = l(r(d[2])),
  o = l(r(d[3])),
  v = (r(d[4]), r(d[5])),
  s = r(d[6]),
  f = v.forwardRef(function (l, f) {
    var c = s.compose(n.slider, l.style),
      p = l.disabled,
      V = void 0 !== p && p,
      C = l.value,
      S = void 0 === C ? .5 : C,
      h = l.minimumValue,
      E = void 0 === h ? 0 : h,
      b = l.maximumValue,
      x = void 0 === b ? 1 : b,
      R = l.step,
      y = void 0 === R ? 0 : R,
      U = l.onValueChange,
      _ = l.onSlidingComplete,
      q = (0, u.default)(l, ["disabled", "value", "minimumValue", "maximumValue", "step", "onValueChange", "onSlidingComplete"]),
      w = U ? function (n) {
        null != n.nativeEvent.fromUser && n.nativeEvent.fromUser && U(n.nativeEvent.value);
      } : null,
      T = w,
      j = _ ? function (n) {
        _(n.nativeEvent.value);
      } : null;
    return v.createElement(o.default, (0, t.default)({}, q, {
      enabled: !V,
      disabled: V,
      maximumValue: x,
      minimumValue: E,
      onChange: T,
      onResponderTerminationRequest: function () {
        return !1;
      },
      onSlidingComplete: j,
      onStartShouldSetResponder: function () {
        return !0;
      },
      onValueChange: w,
      ref: f,
      step: y,
      style: c,
      value: S
    }));
  });
n = s.create({
  slider: {}
}), m.exports = f;
}
