/*!
 * module 1079
 * deps: [1,58,1080,55,2,998,997]
 */
export default function __module_1079__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.useListStyleSpecs = function () {
  return (0, l.useContext)(p);
}, e.default = function (t) {
  var u = t.children,
    f = (0, c.useSharedProps)().customListStyleSpecs,
    s = (0, l.useMemo)(function () {
      return y(null != f ? (0, n.default)({}, o.default, f) : o.default);
    }, [f]);
  return l.default.createElement(p.Provider, {
    value: s
  }, u);
};
var n = t(r(d[1])),
  u = r(d[2]),
  l = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = s(n);
    if (u && u.has(t)) return u.get(t);
    var l = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var o in t) if ("default" !== o && Object.prototype.hasOwnProperty.call(t, o)) {
      var c = f ? Object.getOwnPropertyDescriptor(t, o) : null;
      c && (c.get || c.set) ? Object.defineProperty(l, o, c) : l[o] = t[o];
    }
    l.default = t, u && u.set(t, l);
    return l;
  }(r(d[3])),
  f = r(d[4]),
  o = t(r(d[5])),
  c = r(d[6]);
function s(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (s = function (t) {
    return t ? u : n;
  })(t);
}
var p = (0, l.createContext)(o.default);
var y = (0, u.mapObjIndexed)(function (t) {
  return 'unitary' === t.type ? (0, n.default)({}, t, {
    renderMarker: (u = t, o = u.Component, c = u.counterStyleRenderer, s = c.renderPrefix(), p = c.renderSuffix(), function (t) {
      var u = t.style,
        c = t.markerTextStyle,
        y = t.counterIndex,
        v = t.rtlMarkerReversed;
      return l.default.createElement(f.View, {
        style: [u, {
          flexDirection: v ? 'row-reverse' : 'row',
          justifyContent: 'flex-end'
        }]
      }, !!s && l.default.createElement(f.Text, {
        style: c
      }, s), l.default.createElement(o, (0, n.default)({}, c, {
        index: y
      })), !!p && l.default.createElement(f.Text, {
        style: c
      }, p));
    })
  }) : t;
  var u, o, c, s, p;
});

}
