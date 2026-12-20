/*!
 * module 422
 * deps: [1,58,418,417,423,424,430,431,432]
 */
export default function __module_422__(g,r,i,a,m,e,d) {
"use strict";

var t = r(d[0]);
e.__esModule = !0, e.createConnect = E, e.default = void 0;
var o = t(r(d[1])),
  n = t(r(d[2])),
  u = t(r(d[3])),
  p = t(r(d[4])),
  s = t(r(d[5])),
  l = t(r(d[6])),
  c = t(r(d[7])),
  f = t(r(d[8]));
function v(t, o, n) {
  for (var u = o.length - 1; u >= 0; u--) {
    var p = o[u](t);
    if (p) return p;
  }
  return function (o, u) {
    throw new Error("Invalid value of type " + typeof t + " for " + n + " argument when connecting component " + u.wrappedComponentName + ".");
  };
}
function P(t, o) {
  return t === o;
}
function E(t) {
  var E = void 0 === t ? {} : t,
    q = E.connectHOC,
    S = void 0 === q ? u.default : q,
    h = E.mapStateToPropsFactories,
    w = void 0 === h ? l.default : h,
    M = E.mapDispatchToPropsFactories,
    T = void 0 === M ? s.default : M,
    C = E.mergePropsFactories,
    y = void 0 === C ? c.default : C,
    D = E.selectorFactory,
    F = void 0 === D ? f.default : D;
  return function (t, u, s, l) {
    void 0 === l && (l = {});
    var c = l,
      f = c.pure,
      E = void 0 === f || f,
      q = c.areStatesEqual,
      h = void 0 === q ? P : q,
      M = c.areOwnPropsEqual,
      C = void 0 === M ? p.default : M,
      D = c.areStatePropsEqual,
      O = void 0 === D ? p.default : D,
      _ = c.areMergedPropsEqual,
      N = void 0 === _ ? p.default : _,
      H = (0, n.default)(c, ["pure", "areStatesEqual", "areOwnPropsEqual", "areStatePropsEqual", "areMergedPropsEqual"]),
      B = v(t, w, 'mapStateToProps'),
      I = v(u, T, 'mapDispatchToProps'),
      b = v(s, y, 'mergeProps');
    return S(F, (0, o.default)({
      methodName: 'connect',
      getDisplayName: function (t) {
        return "Connect(" + t + ")";
      },
      shouldHandleStateChanges: Boolean(t),
      initMapStateToProps: B,
      initMapDispatchToProps: I,
      initMergeProps: b,
      pure: E,
      areStatesEqual: h,
      areOwnPropsEqual: C,
      areStatePropsEqual: O,
      areMergedPropsEqual: N
    }, H));
  };
}
var q = E();
e.default = q;
}
