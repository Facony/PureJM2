/*!
 * module 740
 * deps: [1,58,2,741,751,759,746,770,742,772,779,784,785,786,787,788,789,790,791,792]
 */
export default function __module_740__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
});
var n = {
  decay: !0,
  timing: !0,
  spring: !0,
  Easing: !0,
  Clock: !0,
  Value: !0,
  Node: !0,
  Transition: !0,
  Transitioning: !0,
  createTransitioningComponent: !0,
  SpringUtils: !0,
  useValue: !0
};
Object.defineProperty(e, "Easing", {
  enumerable: !0,
  get: function () {
    return l.default;
  }
}), Object.defineProperty(e, "Clock", {
  enumerable: !0,
  get: function () {
    return f.default;
  }
}), Object.defineProperty(e, "Value", {
  enumerable: !0,
  get: function () {
    return c.default;
  }
}), Object.defineProperty(e, "Node", {
  enumerable: !0,
  get: function () {
    return p.default;
  }
}), Object.defineProperty(e, "Transition", {
  enumerable: !0,
  get: function () {
    return V.Transition;
  }
}), Object.defineProperty(e, "Transitioning", {
  enumerable: !0,
  get: function () {
    return V.Transitioning;
  }
}), Object.defineProperty(e, "createTransitioningComponent", {
  enumerable: !0,
  get: function () {
    return V.createTransitioningComponent;
  }
}), Object.defineProperty(e, "SpringUtils", {
  enumerable: !0,
  get: function () {
    return _.default;
  }
}), Object.defineProperty(e, "useValue", {
  enumerable: !0,
  get: function () {
    return k.default;
  }
}), e.spring = e.timing = e.decay = e.default = void 0;
var u = t(r(d[1])),
  o = r(d[2]),
  l = t(r(d[3])),
  f = t(r(d[4])),
  c = t(r(d[5])),
  p = t(r(d[6])),
  s = t(r(d[7])),
  b = S(r(d[8]));
Object.keys(b).forEach(function (t) {
  "default" !== t && "__esModule" !== t && (Object.prototype.hasOwnProperty.call(n, t) || t in e && e[t] === b[t] || Object.defineProperty(e, t, {
    enumerable: !0,
    get: function () {
      return b[t];
    }
  }));
});
var y = S(r(d[9]));
Object.keys(y).forEach(function (t) {
  "default" !== t && "__esModule" !== t && (Object.prototype.hasOwnProperty.call(n, t) || t in e && e[t] === y[t] || Object.defineProperty(e, t, {
    enumerable: !0,
    get: function () {
      return y[t];
    }
  }));
});
var O = t(r(d[10])),
  P = t(r(d[11])),
  j = t(r(d[12])),
  v = t(r(d[13])),
  w = t(r(d[14])),
  T = r(d[15]),
  h = t(r(d[16])),
  V = r(d[17]),
  _ = t(r(d[18])),
  k = t(r(d[19]));
function C(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (C = function (t) {
    return t ? u : n;
  })(t);
}
function S(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var u = C(n);
  if (u && u.has(t)) return u.get(t);
  var o = {},
    l = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
    var c = l ? Object.getOwnPropertyDescriptor(t, f) : null;
    c && (c.get || c.set) ? Object.defineProperty(o, f, c) : o[f] = t[f];
  }
  return o.default = t, u && u.set(t, o), o;
}
var M = (0, h.default)(P.default, w.default.decayDefaultState);
e.decay = M;
var W = (0, h.default)(j.default, w.default.timingDefaultState);
e.timing = W;
var D = (0, h.default)(v.default, w.default.springDefaultState);
e.spring = D;
var N = (0, u.default)({
  View: (0, O.default)(o.View),
  Text: (0, O.default)(o.Text),
  Image: (0, O.default)(o.Image),
  ScrollView: (0, O.default)(o.ScrollView),
  Code: s.default,
  createAnimatedComponent: O.default,
  Clock: f.default,
  Value: c.default,
  Node: p.default
}, b, y, {
  decay: M,
  timing: W,
  spring: D,
  SpringUtils: _.default,
  addWhitelistedNativeProps: T.addWhitelistedNativeProps,
  addWhitelistedUIProps: T.addWhitelistedUIProps,
  useValue: k.default
});
e.default = N;
}
