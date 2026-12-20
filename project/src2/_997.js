/*!
 * module 997
 * deps: [1,58,55,998,1023,1028]
 */
export default function __module_997__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.useSharedProps = p, e.useDefaultContainerProps = function () {
  var t = p();
  return {
    viewProps: (0, u.default)({}, l.default.defaultViewProps, t.defaultViewProps),
    textProps: (0, u.default)({}, l.default.defaultTextProps, t.defaultTextProps)
  };
}, e.useComputeMaxWidthForTag = function (t) {
  var u = p().computeEmbeddedMaxWidth;
  return (0, n.useCallback)(function (n) {
    return u(n, t);
  }, [u, t]);
}, e.default = function (t) {
  var l = (0, n.useMemo)(function () {
    return (0, u.default)({}, (0, f.default)(t), {
      customListStyleSpecs: (0, u.default)({}, o.default, t.customListStyleSpecs)
    });
  }, Object.values((0, f.default)(t)));
  return n.default.createElement(s.Provider, {
    value: l
  }, t.children);
};
var u = t(r(d[1])),
  n = function (t, u) {
    if (!u && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var n = c(u);
    if (n && n.has(t)) return n.get(t);
    var o = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var s = f ? Object.getOwnPropertyDescriptor(t, l) : null;
      s && (s.get || s.set) ? Object.defineProperty(o, l, s) : o[l] = t[l];
    }
    o.default = t, n && n.set(t, o);
    return o;
  }(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  l = t(r(d[5]));
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var u = new WeakMap(),
    n = new WeakMap();
  return (c = function (t) {
    return t ? n : u;
  })(t);
}
var s = n.default.createContext(l.default);
function p() {
  return n.default.useContext(s);
}

}
