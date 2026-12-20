/*!
 * module 1911
 * deps: [1,58,459,55,69,2,1887,1882,1909,1875]
 */
export default function __module_1911__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = y(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var c = l ? Object.getOwnPropertyDescriptor(t, f) : null;
      c && (c.get || c.set) ? Object.defineProperty(o, f, c) : o[f] = t[f];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[3])),
  l = r(d[4]),
  f = r(d[5]),
  c = r(d[6]),
  s = r(d[7]),
  p = t(r(d[8])),
  v = r(d[9]);
function y(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (y = function (t) {
    return t ? u : n;
  })(t);
}
var P = function (t) {
  var l = t.title,
    y = (0, o.useState)({}),
    P = (0, u.default)(y, 2),
    h = P[0],
    O = P[1],
    b = [s.Brandon, s.Jennifer, s.Ewa],
    j = f.Platform.select({
      ios: function () {
        var t = 50;
        if (h[l]) return v.constants.deviceHeight - h[l] < 0 ? t : t = v.constants.deviceHeight - 48 - v.sizes.headerHeight - h[l];
        return t;
      }(),
      android: 0
    });
  return o.default.createElement(f.View, {
    style: [p.default.content, {
      marginBottom: j
    }],
    onLayout: function (t) {
      return u = t, (o = (0, n.default)({}, h))[l] = u.nativeEvent.layout.height, void O((0, n.default)({}, o));
      var u, o;
    }
  }, o.default.createElement(f.Text, {
    style: p.default.contentText
  }, l), b.map(function (t) {
    return ('Popular Quizes' === l || l === t.type) && o.default.createElement(c.QuizListElement, {
      key: JSON.stringify(t),
      elements: t.cardsAmount,
      authorName: t.author,
      mainText: t.label,
      labelText: t.type,
      imageSource: t.image,
      onPress: function () {},
      pressUser: function () {}
    });
  }));
};
P.propTypes = {
  title: l.string
}, P.defaultProps = {
  title: 'Popular Quizes'
};
var h = P;
e.default = h;
}
