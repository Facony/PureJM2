/*!
 * module 347
 * deps: [12,13,348,49,55,86,59,212,207,183,349,3,228,267,184]
 */
export default function __module_347__(g,r,i,a,m,e,d) {
'use strict';

var t,
  n,
  u,
  l,
  o = r(d[0]),
  c = r(d[1]),
  s = r(d[2]),
  f = (r(d[3]), r(d[4])),
  v = (r(d[5]), r(d[6])),
  p = r(d[7]),
  y = r(d[8]),
  b = r(d[9]),
  C = r(d[10]),
  I = r(d[11]),
  h = r(d[12]),
  E = r(d[13]),
  F = f.useEffect,
  R = f.useRef,
  S = f.useState;
function x(s) {
  var v,
    x,
    T = R(null),
    w = null == s.selection ? null : {
      start: s.selection.start,
      end: null != (v = s.selection.end) ? v : s.selection.start
    },
    B = S(0),
    L = c(B, 2),
    D = L[0],
    k = L[1],
    A = S(s.value),
    P = c(A, 2),
    V = P[0],
    j = P[1],
    z = S({
      selection: w,
      mostRecentEventCount: D
    }),
    U = c(z, 2),
    _ = U[0],
    N = U[1],
    O = _.selection;
  _.mostRecentEventCount < D && (w = null), x = n || (s.multiline ? l : u);
  var q = 'string' == typeof s.value ? s.value : 'string' == typeof s.defaultValue ? s.defaultValue : '';
  function G() {
    null != T.current && x.setTextAndSelection(T.current, D, '', 0, 0);
  }
  function H() {
    return b.currentlyFocusedInput() === T.current;
  }
  function J() {
    return T.current;
  }
  F(function () {
    var t,
      n,
      u,
      l,
      o = {};
    (V !== s.value && 'string' == typeof s.value && (o.text = s.value, j(s.value)), w && O && (O.start !== w.start || O.end !== w.end) && (o.selection = w, N({
      selection: w,
      mostRecentEventCount: D
    })), 0 !== Object.keys(o).length) && null != T.current && x.setTextAndSelection(T.current, D, q, null != (t = null == (n = w) ? void 0 : n.start) ? t : -1, null != (u = null == (l = w) ? void 0 : l.end) ? u : -1);
  }, [D, T, s.value, s.defaultValue, V, w, O, q, x]), F(function () {
    var t = T.current;
    if (null != t) return b.registerInput(t), function () {
      b.unregisterInput(t);
    };
  }, [T]), F(function () {
    return function () {
      H() && h(T.current).blur();
    };
  }, [T]);
  var K,
    M = E({
      getForwardedRef: function () {
        return s.forwardedRef;
      },
      setLocalRef: function (t) {
        T.current = t, t && (t.clear = G, t.isFocused = H, t.getNativeRef = J);
      }
    }),
    Q = o({}, null),
    W = [s.style],
    X = s.autoCapitalize || 'sentences',
    Y = s.children,
    Z = 0;
  return f.Children.forEach(Y, function () {
    return ++Z;
  }), I(!(s.value && Z), 'Cannot specify both value and children.'), Z > 1 && (Y = f.createElement(p, null, Y)), K = f.createElement(t, o({
    ref: M
  }, s, {
    autoCapitalize: X,
    children: Y,
    disableFullscreenUI: s.disableFullscreenUI,
    mostRecentEventCount: D,
    onBlur: function (t) {
      b.blurInput(T.current), s.onBlur && s.onBlur(t);
    },
    onChange: function (t) {
      var n = t.nativeEvent.text;
      s.onChange && s.onChange(t), s.onChangeText && s.onChangeText(n), null != T.current && (j(n), k(t.nativeEvent.eventCount));
    },
    onFocus: function (t) {
      b.focusInput(T.current), s.onFocus && s.onFocus(t);
    },
    onScroll: function (t) {
      s.onScroll && s.onScroll(t);
    },
    onSelectionChange: function (t) {
      s.onSelectionChange && s.onSelectionChange(t), null != T.current && N({
        selection: t.nativeEvent.selection,
        mostRecentEventCount: D
      });
    },
    selection: w,
    style: W,
    text: q,
    textBreakStrategy: s.textBreakStrategy
  })), f.createElement(y.Provider, {
    value: !0
  }, f.createElement(C, o({
    onLayout: s.onLayout,
    onPress: function (t) {
      (s.editable || void 0 === s.editable) && h(T.current).focus();
    },
    accessible: s.accessible,
    accessibilityLabel: s.accessibilityLabel,
    accessibilityRole: s.accessibilityRole,
    accessibilityState: s.accessibilityState,
    nativeID: s.nativeID,
    testID: s.testID
  }, Q), K));
}
t = r(d[14]).default, n = r(d[14]).Commands;
var T = f.forwardRef(function (t, n) {
  return f.createElement(x, o({}, t, {
    forwardedRef: n
  }));
});
T.defaultProps = {
  allowFontScaling: !0,
  rejectResponderTermination: !0,
  underlineColorAndroid: 'transparent'
}, T.propTypes = s, T.State = {
  currentlyFocusedInput: b.currentlyFocusedInput,
  currentlyFocusedField: b.currentlyFocusedField,
  focusTextInput: b.focusTextInput,
  blurTextInput: b.blurTextInput
};
v.create({
  multilineInput: {
    paddingTop: 5
  }
});
m.exports = T;
}
