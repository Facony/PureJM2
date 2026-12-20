/*!
 * module 565
 * deps: [1,566,569,570,571,572,573,640,641,610,618,633,636,605,644,645,646,616,617]
 */
export default function __module_565__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), Object.defineProperty(e, "createStackNavigator", {
  enumerable: !0,
  get: function () {
    return l.default;
  }
}), Object.defineProperty(e, "StackView", {
  enumerable: !0,
  get: function () {
    return c.default;
  }
}), Object.defineProperty(e, "Header", {
  enumerable: !0,
  get: function () {
    return p.default;
  }
}), Object.defineProperty(e, "HeaderTitle", {
  enumerable: !0,
  get: function () {
    return s.default;
  }
}), Object.defineProperty(e, "HeaderBackButton", {
  enumerable: !0,
  get: function () {
    return b.default;
  }
}), Object.defineProperty(e, "HeaderBackground", {
  enumerable: !0,
  get: function () {
    return y.default;
  }
}), Object.defineProperty(e, "CardAnimationContext", {
  enumerable: !0,
  get: function () {
    return O.default;
  }
}), Object.defineProperty(e, "HeaderHeightContext", {
  enumerable: !0,
  get: function () {
    return P.default;
  }
}), Object.defineProperty(e, "GestureHandlerRefContext", {
  enumerable: !0,
  get: function () {
    return j.default;
  }
}), Object.defineProperty(e, "useCardAnimation", {
  enumerable: !0,
  get: function () {
    return v.default;
  }
}), Object.defineProperty(e, "useHeaderHeight", {
  enumerable: !0,
  get: function () {
    return H.default;
  }
}), Object.defineProperty(e, "useGestureHandlerRef", {
  enumerable: !0,
  get: function () {
    return S.default;
  }
}), e.TransitionPresets = e.TransitionSpecs = e.HeaderStyleInterpolators = e.CardStyleInterpolators = e.Assets = void 0;
var n = C(r(d[1]));
e.CardStyleInterpolators = n;
var u = C(r(d[2]));
e.HeaderStyleInterpolators = u;
var o = C(r(d[3]));
e.TransitionSpecs = o;
var f = C(r(d[4]));
e.TransitionPresets = f;
var l = t(r(d[5])),
  c = t(r(d[6])),
  p = t(r(d[7])),
  s = t(r(d[8])),
  b = t(r(d[9])),
  y = t(r(d[10])),
  O = t(r(d[11])),
  P = t(r(d[12])),
  j = t(r(d[13])),
  v = t(r(d[14])),
  H = t(r(d[15])),
  S = t(r(d[16]));
function k(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (k = function (t) {
    return t ? u : n;
  })(t);
}
function C(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var u = k(n);
  if (u && u.has(t)) return u.get(t);
  var o = {},
    f = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
    var c = f ? Object.getOwnPropertyDescriptor(t, l) : null;
    c && (c.get || c.set) ? Object.defineProperty(o, l, c) : o[l] = t[l];
  }
  return o.default = t, u && u.set(t, o), o;
}
var w = [r(d[17]), r(d[18])];
e.Assets = w;
}
