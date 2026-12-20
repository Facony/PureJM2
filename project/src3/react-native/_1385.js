/*!
 * module 1385
 * deps: [1,58,456,1158,55,2,69,1386,1387,1388,1392,1393,855,1069,1394,985]
 */
export default function __module_1385__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.renderSourcePropTypes = void 0;
var u = t(r(d[1])),
  n = t(r(d[2])),
  o = t(r(d[3])),
  f = function (t, u) {
    if (!u && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var n = O(u);
    if (n && n.has(t)) return n.get(t);
    var o = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var c = f ? Object.getOwnPropertyDescriptor(t, l) : null;
      c && (c.get || c.set) ? Object.defineProperty(o, l, c) : o[l] = t[l];
    }
    o.default = t, n && n.set(t, o);
    return o;
  }(r(d[4])),
  l = r(d[5]),
  c = t(r(d[6])),
  s = t(r(d[7])),
  p = t(r(d[8])),
  v = t(r(d[9])),
  y = t(r(d[10])),
  h = t(r(d[11])),
  b = (t(r(d[12])), t(r(d[13]))),
  T = t(r(d[14])),
  M = t(r(d[15]));
function O(t) {
  if ("function" != typeof WeakMap) return null;
  var u = new WeakMap(),
    n = new WeakMap();
  return (O = function (t) {
    return t ? n : u;
  })(t);
}
var j = {
  source: c.default.oneOfType([c.default.shape({
    html: c.default.string.isRequired,
    baseUrl: c.default.string
  }), c.default.shape({
    dom: c.default.object.isRequired,
    baseUrl: c.default.string
  }), c.default.shape({
    uri: c.default.string.isRequired,
    method: c.default.string,
    body: c.default.any,
    headers: c.default.object
  })]),
  onTTreeChange: c.default.func,
  onHTMLLoaded: c.default.func,
  onDocumentMetadataLoaded: c.default.func,
  contentWidth: c.default.number
};
function P(t) {
  return !t || 'string' != typeof t.uri && 'string' != typeof t.html && !t.dom;
}
function w(t) {
  var o = t.source,
    l = (0, n.default)(t, ["source"]);
  return P(o) ? null : (0, p.default)(o) ? f.default.createElement(v.default, (0, u.default)({
    source: o
  }, l)) : (0, T.default)(o) ? f.default.createElement(h.default, (0, u.default)({
    source: o
  }, l)) : f.default.createElement(y.default, (0, u.default)({
    source: o
  }, l));
}
function D(t, u) {
  if (!(0, o.default)(Object.keys(t), Object.keys(u))) return !1;
  for (var n in t) if (t[n] !== u[n]) return !1;
  return !0;
}
e.renderSourcePropTypes = j;
var L = (0, f.memo)(function (t) {
  var u = t.onDocumentMetadataLoaded,
    o = t.onTTreeChange,
    c = t.contentWidth,
    p = (0, n.default)(t, ["onDocumentMetadataLoaded", "onTTreeChange", "contentWidth"]),
    v = (0, M.default)({
      prop: 'onDocumentMetadataLoaded or onTTreeChange'
    }),
    y = (0, f.useMemo)(function () {
      return {
        onDocumentMetadataLoaded: u,
        onTTreeChange: o
      };
    }, [u, o, v]);
  return f.default.createElement(s.default.Provider, {
    value: y
  }, f.default.createElement(b.default.Provider, {
    value: c || l.Dimensions.get('window').width
  }, f.default.createElement(w, p)));
}, function (t, u) {
  var o = t.source,
    f = (0, n.default)(t, ["source"]),
    l = u.source,
    c = (0, n.default)(u, ["source"]);
  return D(o, l) && D(f, c);
});
L.propTypes = j;
var E = L;
e.default = E;
}
