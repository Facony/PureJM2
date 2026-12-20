/*!
 * module 1886
 * deps: [1,459,55,2,69,1887,1875,1909,1882]
 */
export default function __module_1886__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = v(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var c = l ? Object.getOwnPropertyDescriptor(t, f) : null;
      c && (c.get || c.set) ? Object.defineProperty(o, f, c) : o[f] = t[f];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[2])),
  o = r(d[3]),
  l = r(d[4]),
  f = r(d[5]),
  c = r(d[6]),
  s = t(r(d[7])),
  p = r(d[8]);
function v(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (v = function (t) {
    return t ? u : n;
  })(t);
}
var y = function (t) {
  var l = t.user,
    p = (0, u.useState)(''),
    v = (0, n.default)(p, 2),
    y = v[0],
    h = v[1],
    b = [{
      id: '4850294857',
      elements: l.cardsAmount,
      authorName: l.author,
      mainText: l.label,
      labelText: l.type,
      imageSource: l.image
    }],
    x = o.Platform.select({
      ios: function () {
        var t = 0;
        if (y) return c.constants.deviceHeight - y < 0 ? t : t = c.constants.deviceHeight - 24 - c.sizes.headerHeight - y;
        return t;
      }(),
      android: 0
    });
  return u.default.createElement(o.View, {
    onLayout: function (t) {
      h(t.nativeEvent.layout.height);
    },
    style: [s.default.content, {
      marginBottom: x,
      paddingBottom: c.sizes.userScreenParallaxHeader
    }]
  }, u.default.createElement(o.Text, {
    style: s.default.contentText
  }, "Author's Quizes"), b.map(function (t) {
    return u.default.createElement(f.QuizListElement, {
      key: t.id,
      elements: t.elements,
      authorName: t.authorName,
      mainText: t.mainText,
      labelText: t.labelText,
      imageSource: t.imageSource
    });
  }));
};
y.propTypes = {
  user: (0, l.shape)({})
}, y.defaultProps = {
  user: p.Brandon
};
var h = y;
e.default = h;
}
