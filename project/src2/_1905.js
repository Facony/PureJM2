/*!
 * module 1905
 * deps: [1,459,55,2,69,1906,1875,1907,1908]
 */
export default function __module_1905__(g,r,i,a,m,e,d) {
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
  c = r(d[6]);
function s(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    l = new WeakMap();
  return (s = function (t) {
    return t ? l : n;
  })(t);
}
var p = function (t) {
  var o = t.reveal,
    s = t.revealed,
    p = t.card,
    y = p.number,
    v = p.question,
    b = p.value,
    w = (0, l.useState)(!1),
    E = (0, n.default)(w, 2),
    O = E[0],
    h = E[1],
    j = (0, l.useState)(0),
    P = (0, n.default)(j, 2),
    k = P[0],
    x = P[1],
    V = function (t) {
      var n = t.nativeEvent.layout.height;
      x(n > 40 ? n / 2.5 : 0);
    };
  if (s) {
    var _ = 'white',
      C = 'black';
    return O && (C = 'white'), O && b && (_ = c.colors.jade), O && !b && (_ = c.colors.coralPink), l.default.createElement(u.View, {
      style: [f.default.container, {
        backgroundColor: _
      }]
    }, l.default.createElement(u.View, {
      style: [f.default.letterContainer, {
        paddingVertical: k
      }]
    }, b ? l.default.createElement(u.Image, {
      source: r(d[7])
    }) : l.default.createElement(u.Image, {
      source: r(d[8])
    })), l.default.createElement(u.View, {
      onLayout: function (t) {
        V(t);
      },
      style: f.default.textContainer
    }, l.default.createElement(u.Text, {
      style: [f.default.text, {
        color: C
      }]
    }, v)));
  }
  return l.default.createElement(u.TouchableOpacity, {
    onPress: function () {
      o(), h(!0);
    },
    style: f.default.container
  }, l.default.createElement(u.View, {
    style: [f.default.letterContainer, {
      paddingVertical: k
    }]
  }, l.default.createElement(u.Text, {
    style: f.default.letter
  }, y)), l.default.createElement(u.View, {
    onLayout: function (t) {
      V(t);
    },
    style: f.default.textContainer
  }, l.default.createElement(u.Text, {
    style: f.default.text
  }, v)));
};
p.propTypes = {
  card: (0, o.shape)({
    number: o.string,
    question: o.string,
    value: o.bool,
    picked: o.bool
  }),
  reveal: o.func,
  revealed: o.bool
};
var y = p;
e.default = y;
}
