/*!
 * module 1932
 * deps: [1,456,2,623,1933,1934,1935,1936,1937]
 */
export default function __module_1932__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), Object.defineProperty(e, "color", {
  enumerable: !0,
  get: function () {
    return u.default;
  }
}), Object.defineProperty(e, "renderNode", {
  enumerable: !0,
  get: function () {
    return c.default;
  }
}), Object.defineProperty(e, "getIconType", {
  enumerable: !0,
  get: function () {
    return l.default;
  }
}), Object.defineProperty(e, "normalizeText", {
  enumerable: !0,
  get: function () {
    return f.default;
  }
}), Object.defineProperty(e, "nodeType", {
  enumerable: !0,
  get: function () {
    return p.default;
  }
}), Object.defineProperty(e, "ImageSourceType", {
  enumerable: !0,
  get: function () {
    return b.ImageSourceType;
  }
}), e.conditionalStyle = e.isIOS = e.ScreenHeight = e.ScreenWidth = e.patchWebProps = void 0;
var n = t(r(d[1])),
  o = r(d[2]),
  u = t(r(d[3])),
  c = t(r(d[4])),
  l = t(r(d[5])),
  f = t(r(d[6])),
  p = t(r(d[7])),
  b = r(d[8]),
  h = o.Dimensions.get('window'),
  y = h.width;
e.ScreenWidth = y;
var S = h.height;
e.ScreenHeight = S;
var O = 'ios' === o.Platform.OS;
e.isIOS = O;
e.conditionalStyle = function (t, n) {
  return t ? n : {};
};
e.patchWebProps = function (t) {
  t.updateTheme, t.replaceTheme, t.onClear;
  return (0, n.default)(t, ["updateTheme", "replaceTheme", "onClear"]);
};
}
