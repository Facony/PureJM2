/*!
 * module 1903
 * deps: [1,459,55,2,69,1904,1905]
 */
export default function __module_1903__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  l = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var l = s(n);
    if (l && l.has(t)) return l.get(t);
    var u = {},
      o = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var c = o ? Object.getOwnPropertyDescriptor(t, f) : null;
      c && (c.get || c.set) ? Object.defineProperty(u, f, c) : u[f] = t[f];
    }
    u.default = t, l && l.set(t, u);
    return u;
  }(r(d[2])),
  u = r(d[3]),
  o = r(d[4]),
  f = t(r(d[5])),
  c = t(r(d[6]));
function s(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    l = new WeakMap();
  return (s = function (t) {
    return t ? l : n;
  })(t);
}
var p = function (t) {
  var o = t.data,
    s = o.question,
    p = o.cards,
    y = t.num,
    b = t.onPress,
    v = t.cardsAmount,
    O = (0, l.useState)(!1),
    P = (0, n.default)(O, 2),
    w = P[0],
    j = P[1];
  return l.default.createElement(u.TouchableOpacity, {
    onPress: b,
    style: f.default.container,
    activeOpacity: .95
  }, l.default.createElement(u.View, {
    style: f.default.labelContainer
  }, l.default.createElement(u.View, {
    style: f.default.labelTextContainer
  }, l.default.createElement(u.Text, {
    style: f.default.labelText
  }, y + 1 + "/" + v))), l.default.createElement(u.View, null, l.default.createElement(u.Text, {
    style: f.default.mainText
  }, s)), p.map(function (t) {
    return l.default.createElement(c.default, {
      key: t.question,
      reveal: function () {
        j(!0);
      },
      revealed: w,
      card: t
    });
  }));
};
p.propTypes = {
  onPress: o.func,
  data: (0, o.shape)({
    number: o.string,
    question: o.string,
    value: o.bool,
    revealed: o.bool,
    picked: o.bool
  }),
  num: o.number,
  cardsAmount: o.number
};
var y = p;
e.default = y;
}
