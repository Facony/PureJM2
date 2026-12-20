/*!
 * module 1710
 * deps: [1,440,155,156,157,159,162,459,58,55,1668,1682,1683,1684,1687,1688,1689,1685,1691,1693,1694,1695,1696,1697,1698,1699,1700,1703,1704,1705,1706,1707,1708]
 */
export default function __module_1710__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.SvgAst = V, e.SvgXml = q, e.fetchText = H, e.SvgUri = function (t) {
  var n = t.onError,
    u = void 0 === n ? Z : n,
    l = t.uri,
    o = (0, v.useState)(null),
    c = (0, s.default)(o, 2),
    f = c[0],
    p = c[1];
  return (0, v.useEffect)(function () {
    l ? H(l).then(p).catch(u) : p(null);
  }, [u, l]), v.default.createElement(q, {
    xml: f,
    override: t
  });
}, e.getStyle = Y, e.astToReact = ee, e.parse = ie, e.camelCase = e.SvgFromUri = e.SvgFromXml = e.err = e.tags = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  l = t(r(d[3])),
  o = t(r(d[4])),
  c = t(r(d[5])),
  f = t(r(d[6])),
  s = t(r(d[7])),
  p = t(r(d[8])),
  v = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = z(n);
    if (u && u.has(t)) return u.get(t);
    var l = {},
      o = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var f = o ? Object.getOwnPropertyDescriptor(t, c) : null;
      f && (f.get || f.set) ? Object.defineProperty(l, c, f) : l[c] = t[c];
    }
    l.default = t, u && u.set(t, l);
    return l;
  }(r(d[9])),
  h = t(r(d[10])),
  y = t(r(d[11])),
  x = t(r(d[12])),
  b = t(r(d[13])),
  k = t(r(d[14])),
  w = t(r(d[15])),
  E = t(r(d[16])),
  S = t(r(d[17])),
  O = t(r(d[18])),
  P = t(r(d[19])),
  j = t(r(d[20])),
  M = t(r(d[21])),
  U = t(r(d[22])),
  D = t(r(d[23])),
  _ = t(r(d[24])),
  A = t(r(d[25])),
  C = t(r(d[26])),
  R = t(r(d[27])),
  T = t(r(d[28])),
  F = t(r(d[29])),
  G = t(r(d[30])),
  W = t(r(d[31])),
  X = t(r(d[32]));
function z(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (z = function (t) {
    return t ? u : n;
  })(t);
}
function B(t) {
  var n = N();
  return function () {
    var u,
      l = (0, f.default)(t);
    if (n) {
      var o = (0, f.default)(this).constructor;
      u = Reflect.construct(l, arguments, o);
    } else u = l.apply(this, arguments);
    return (0, c.default)(this, u);
  };
}
function N() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var $ = {
  svg: E.default,
  circle: y.default,
  ellipse: x.default,
  g: O.default,
  text: P.default,
  tspan: j.default,
  textPath: M.default,
  path: S.default,
  polygon: b.default,
  polyline: k.default,
  line: w.default,
  rect: h.default,
  use: U.default,
  image: D.default,
  symbol: _.default,
  defs: A.default,
  linearGradient: C.default,
  radialGradient: R.default,
  stop: T.default,
  clipPath: F.default,
  pattern: G.default,
  mask: W.default,
  marker: X.default
};
function I() {
  return null;
}
function V(t) {
  var n = t.ast,
    u = t.override;
  if (!n) return null;
  var l = n.props,
    o = n.children;
  return v.default.createElement(E.default, (0, p.default)({}, l, u), o);
}
e.tags = $;
var Z = console.error.bind(console);
function q(t) {
  var n = t.onError,
    u = void 0 === n ? Z : n,
    l = t.xml,
    o = t.override,
    c = (0, v.useMemo)(function () {
      return null !== l ? ie(l) : null;
    }, [l]);
  try {
    return v.default.createElement(V, {
      ast: c,
      override: o || t
    });
  } catch (t) {
    return u(t), null;
  }
}
function H(t) {
  var u;
  return n.default.async(function (l) {
    for (;;) switch (l.prev = l.next) {
      case 0:
        return l.next = 2, n.default.awrap(fetch(t));
      case 2:
        return u = l.sent, l.next = 5, n.default.awrap(u.text());
      case 5:
        return l.abrupt("return", l.sent);
      case 6:
      case "end":
        return l.stop();
    }
  }, null, null, null, Promise);
}
e.err = Z;
var J = function (t) {
  (0, o.default)(c, t);
  var n = B(c);
  function c() {
    var t;
    (0, u.default)(this, c);
    for (var l = arguments.length, o = new Array(l), f = 0; f < l; f++) o[f] = arguments[f];
    return (t = n.call.apply(n, [this].concat(o))).state = {
      ast: null
    }, t;
  }
  return (0, l.default)(c, [{
    key: "componentDidMount",
    value: function () {
      this.parse(this.props.xml);
    }
  }, {
    key: "componentDidUpdate",
    value: function (t) {
      var n = this.props.xml;
      n !== t.xml && this.parse(n);
    }
  }, {
    key: "parse",
    value: function (t) {
      try {
        this.setState({
          ast: t ? ie(t) : null
        });
      } catch (t) {
        console.error(t);
      }
    }
  }, {
    key: "render",
    value: function () {
      var t = this.props,
        n = this.state.ast;
      return v.default.createElement(V, {
        ast: n,
        override: t.override || t
      });
    }
  }]), c;
}(v.Component);
e.SvgFromXml = J;
var K = function (t) {
  (0, o.default)(f, t);
  var c = B(f);
  function f() {
    var t;
    (0, u.default)(this, f);
    for (var n = arguments.length, l = new Array(n), o = 0; o < n; o++) l[o] = arguments[o];
    return (t = c.call.apply(c, [this].concat(l))).state = {
      xml: null
    }, t;
  }
  return (0, l.default)(f, [{
    key: "componentDidMount",
    value: function () {
      this.fetch(this.props.uri);
    }
  }, {
    key: "componentDidUpdate",
    value: function (t) {
      var n = this.props.uri;
      n !== t.uri && this.fetch(n);
    }
  }, {
    key: "fetch",
    value: function (t) {
      return n.default.async(function (u) {
        for (;;) switch (u.prev = u.next) {
          case 0:
            if (u.prev = 0, u.t0 = this, !t) {
              u.next = 8;
              break;
            }
            return u.next = 5, n.default.awrap(H(t));
          case 5:
            u.t1 = u.sent, u.next = 9;
            break;
          case 8:
            u.t1 = null;
          case 9:
            u.t2 = u.t1, u.t3 = {
              xml: u.t2
            }, u.t0.setState.call(u.t0, u.t3), u.next = 17;
            break;
          case 14:
            u.prev = 14, u.t4 = u.catch(0), console.error(u.t4);
          case 17:
          case "end":
            return u.stop();
        }
      }, null, this, [[0, 14]], Promise);
    }
  }, {
    key: "render",
    value: function () {
      var t = this.props,
        n = this.state.xml;
      return v.default.createElement(J, {
        xml: n,
        override: t
      });
    }
  }]), f;
}(v.Component);
e.SvgFromUri = K;
var L = function (t, n) {
    return n.toUpperCase();
  },
  Q = function (t) {
    return t.replace(/[:-]([a-z])/g, L);
  };
function Y(t) {
  for (var n = {}, u = t.split(';'), l = u.length, o = 0; o < l; o++) {
    var c = u[o];
    if (0 !== c.length) {
      var f = c.split(':'),
        s = f[0],
        p = f[1];
      n[Q(s.trim())] = p.trim();
    }
  }
  return n;
}
function ee(t, n) {
  if ('object' == typeof t) {
    var u = t.Tag,
      l = t.props,
      o = t.children;
    return v.default.createElement(u, (0, p.default)({
      key: n
    }, l), o.map(ee));
  }
  return t;
}
function te(t, n) {
  for (var u = ''; n--;) u += t;
  return u;
}
e.camelCase = Q;
var re = function (t) {
  return te('  ', t.length);
};
function ne(t, n) {
  for (var u = t.split('\n'), l = u.length, o = n, c = 0; c < l; c++) {
    var f = u[c].length;
    if (!(o >= f)) break;
    o -= f;
  }
  var s = t.slice(0, n).replace(/^\t+/, re),
    p = /(^|\n).*$/.exec(s),
    v = p && p[0] || '',
    h = t.slice(n),
    y = /.*(\n|$)/.exec(h);
  return {
    line: c,
    column: o,
    snippet: "" + v + (y && y[0]) + "\n" + te(' ', v.length) + "^"
  };
}
var ae = /[a-zA-Z0-9:_-]/,
  ue = /[\s\t\r\n]/,
  le = /['"]/;
function ie(t, n) {
  var u,
    l = t.length,
    o = null,
    c = function () {
      for (; P + 1 < l && ('<' !== t[P] || !ae.test(t[P + 1]));) P++;
      return v();
    },
    f = null,
    s = [];
  function p(n) {
    var u = ne(t, P),
      l = u.line,
      o = u.column,
      c = u.snippet;
    throw new Error(n + " (" + l + ":" + o + "). If this is valid SVG, it's probably a bug. Please raise an issue\n\n" + c);
  }
  function v() {
    for (var n, u = ''; P < l && '<' !== (n = t[P]);) u += n, P += 1;
    return /\S/.test(u) && f.push(u), '<' === t[P] ? h : v;
  }
  function h() {
    var n = t[P];
    if ('?' === n) return v;
    if ('!' === n) {
      var l = P + 1;
      if ('--' === t.slice(l, P + 3)) return y;
      var c = P + 8;
      if ('[CDATA[' === t.slice(l, c)) return x;
      if (/doctype/i.test(t.slice(l, c))) return v;
    }
    if ('/' === n) return b;
    var h = k(),
      E = {},
      S = {
        tag: h,
        props: E,
        children: [],
        parent: o,
        Tag: $[h] || I
      };
    o ? f.push(S) : u = S, w(E);
    var O = E.style;
    'string' == typeof O && (S.styles = O, E.style = Y(O));
    var j = !1;
    return '/' === t[P] && (P += 1, j = !0), '>' !== t[P] && p('Expected >'), j || (o = S, f = S.children, s.push(S)), v;
  }
  function y() {
    var n = t.indexOf('--\x3e', P);
    return ~n || p('expected --\x3e'), P = n + 2, v;
  }
  function x() {
    var n = t.indexOf(']]>', P);
    return ~n || p('expected ]]>'), f.push(t.slice(P + 7, n)), P = n + 2, v;
  }
  function b() {
    var n = k();
    (n || p('Expected tag name'), o && n !== o.tag && p("Expected closing tag </" + n + "> to match opening tag <" + o.tag + ">"), '>' !== t[P] && p('Expected >'), s.pop(), o = s[s.length - 1]) && (f = o.children);
    return v;
  }
  function k() {
    for (var n, u = ''; P < l && ae.test(n = t[P]);) u += n, P += 1;
    return u;
  }
  function w(n) {
    for (; P < l;) {
      if (!ue.test(t[P])) return;
      O();
      var u = k();
      if (!u) return;
      var o = !0;
      O(), '=' === t[P] && (P += 1, O(), o = le.test(t[P]) ? S() : E(), isNaN(+o) || '' === o.trim() || (o = +o)), n[Q(u)] = o;
    }
  }
  function E() {
    var n = '';
    do {
      var u = t[P];
      if (' ' === u || '>' === u || '/' === u) return n;
      n += u, P += 1;
    } while (P < l);
    return n;
  }
  function S() {
    for (var n = t[P++], u = '', o = !1; P < l;) {
      var c = t[P++];
      if (c === n && !o) return u;
      '\\' !== c || o || (o = !0), u += o ? "\\" + c : c, o = !1;
    }
    return u;
  }
  function O() {
    for (; P < l && ue.test(t[P]);) P += 1;
  }
  for (var P = 0; P < l;) c || p('Unexpected character'), c = c(), P += 1;
  if (c !== v && p('Unexpected end of input'), u) {
    var j = (n ? n(u) : u) || u,
      M = j.children.map(ee),
      U = j;
    return U.children = M, U;
  }
  return null;
}
}
