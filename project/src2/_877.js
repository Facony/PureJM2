/*!
 * module 877
 * deps: [58,878,883,884]
 */
export default function __module_877__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]);
function n(t) {
  return t && 'object' == typeof t && 'default' in t ? t.default : t;
}
Object.defineProperty(e, '__esModule', {
  value: !0
});
var o,
  s = r(d[1]),
  u = n(s),
  l = n(r(d[2])),
  c = n(r(d[3])),
  f = /^(#(?:[0-9a-f]{3,4}){1,2})$/i,
  h = /^(rgba?|hsla?|hwb|lab|lch|gray|color)$/,
  p = function (t) {
    return function (n) {
      return t(n) ? '<token>' : null;
    };
  },
  v = function (t, n) {
    return void 0 === n && (n = String), function (o) {
      if ('word' !== o.type) return null;
      var s = o.value.match(t);
      return null === s ? null : n(s[1]);
    };
  },
  x = p(function (t) {
    return 'space' === t.type;
  }),
  w = p(function (t) {
    return 'div' === t.type && '/' === t.value;
  }),
  y = p(function (t) {
    return 'div' === t.type && ',' === t.value;
  }),
  b = (o = 'word', function (t) {
    return t.type === o ? t.value : null;
  }),
  k = v(/^(none)$/i),
  V = v(/^(auto)$/i),
  $ = v(/^([+-]?(?:\d*\.)?\d+(?:e[+-]?\d+)?)$/i, Number),
  T = v(/^(0$|(?:[+-]?(?:\d*\.)?\d+(?:e[+-]?\d+)?)(?=px$))/i, Number),
  C = v(/^([+-]?(?:\d*\.)?\d+(?:e[+-]?\d+)?(ch|em|ex|rem|vh|vw|vmin|vmax|cm|mm|in|pc|pt))$/i),
  S = v(/^([+-]?(?:\d*\.)?\d+(?:e[+-]?\d+)?(?:deg|rad))$/i, function (t) {
    return t.toLowerCase();
  }),
  E = v(/^([+-]?(?:\d*\.)?\d+(?:e[+-]?\d+)?%)$/i),
  L = v(/(^-?[_a-z][_a-z0-9-]*$)/i),
  R = function (t) {
    return 'string' !== t.type ? null : t.value.replace(/\\([0-9a-f]{1,6})(?:\s|$)/gi, function (t, n) {
      return String.fromCharCode(parseInt(n, 16));
    }).replace(/\\/g, '');
  },
  O = function (t) {
    return 'word' === t.type && (f.test(t.value) || t.value in c || 'transparent' === t.value) ? t.value : 'function' === t.type && h.test(t.value) ? s.stringify(t) : null;
  },
  F = v(/^(none|underline|line-through)$/i),
  B = v(/^(solid|dashed|dotted)$/),
  _ = function (t) {
    var n = t.types,
      o = void 0 === n ? [T, C, E] : n,
      s = t.directions,
      u = void 0 === s ? ['Top', 'Right', 'Bottom', 'Left'] : s,
      l = t.prefix,
      c = void 0 === l ? '' : l,
      f = t.suffix,
      h = void 0 === f ? '' : f;
    return function (t) {
      var n,
        s = [];
      for (s.push(t.expect.apply(t, o)); s.length < 4 && t.hasTokens();) t.expect(x), s.push(t.expect.apply(t, o));
      t.expectEmpty();
      var l = s[0],
        f = s[1],
        p = void 0 === f ? l : f,
        v = s[2],
        w = void 0 === v ? l : v,
        y = s[3],
        b = void 0 === y ? p : y,
        k = function (t) {
          return "" + c + u[t] + h;
        };
      return (n = {})[k(0)] = l, n[k(1)] = p, n[k(2)] = w, n[k(3)] = b, n;
    };
  },
  P = function (t) {
    var n = t.expect(T),
      o = t.matches(x) ? t.expect(T) : n;
    return t.expectEmpty(), {
      width: n,
      height: o
    };
  },
  W = function (t) {
    var n, o, s, u;
    if (t.matches(k)) return t.expectEmpty(), {
      offset: {
        width: 0,
        height: 0
      },
      radius: 0,
      color: 'black'
    };
    for (var l = !1; t.hasTokens();) l && t.expect(x), void 0 === n && t.matches(T, C) ? (n = t.lastValue, t.expect(x), o = t.expect(T, C), t.saveRewindPoint(), t.matches(x) && t.matches(T, C) ? s = t.lastValue : t.rewind()) : void 0 === u && t.matches(O) ? u = t.lastValue : t.throw(), l = !0;
    return void 0 === n && t.throw(), {
      offset: {
        width: n,
        height: o
      },
      radius: void 0 !== s ? s : 0,
      color: void 0 !== u ? u : 'black'
    };
  },
  Y = v(/(nowrap|wrap|wrap-reverse)/),
  D = v(/(row|row-reverse|column|column-reverse)/),
  M = function (t) {
    var n;
    if (t.matches(R)) n = t.lastValue;else for (n = t.expect(L); t.hasTokens();) {
      t.expect(x), n += " " + t.expect(L);
    }
    return t.expectEmpty(), {
      fontFamily: n
    };
  },
  I = v(/^(normal)$/),
  N = v(/^(italic)$/),
  j = v(/^([1-9]00|bold)$/),
  A = v(/^(small-caps)$/),
  X = [],
  H = v(/(flex-(?:start|end)|center|stretch|space-(?:between|around))/),
  z = v(/(flex-(?:start|end)|center|space-(?:between|around|evenly))/),
  G = v(/^(solid|double|dotted|dashed)$/),
  U = function (t) {
    return function (n) {
      var o = n.expect(t);
      return n.expectEmpty(), o;
    };
  },
  Z = U($),
  q = U(T),
  J = U(S),
  K = function (t) {
    return function (n, o) {
      return function (s) {
        var u,
          l,
          c,
          f = s.expect(t);
        if (s.hasTokens()) s.expect(y), c = s.expect(t);else {
          if (void 0 === o) return f;
          c = o;
        }
        return s.expectEmpty(), [(u = {}, u[n + "Y"] = c, u), (l = {}, l[n + "X"] = f, l)];
      };
    };
  },
  Q = K($),
  ee = K(T),
  te = K(S),
  ne = {
    perspective: Z,
    scale: Q('scale'),
    scaleX: Z,
    scaleY: Z,
    translate: ee('translate', 0),
    translateX: q,
    translateY: q,
    rotate: J,
    rotateX: J,
    rotateY: J,
    rotateZ: J,
    skewX: J,
    skewY: J,
    skew: te('skew', '0deg')
  },
  re = _({
    types: [O],
    prefix: 'border',
    suffix: 'Color'
  }),
  oe = _({
    directions: ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'],
    prefix: 'border',
    suffix: 'Radius'
  }),
  ie = _({
    prefix: 'border',
    suffix: 'Width'
  }),
  ae = _({
    types: [T, C, E, V],
    prefix: 'margin'
  }),
  se = _({
    prefix: 'padding'
  }),
  ue = {
    background: function (t) {
      return {
        backgroundColor: t.expect(O)
      };
    },
    border: function (t) {
      var n, o, s;
      if (t.matches(k)) return t.expectEmpty(), {
        borderWidth: 0,
        borderColor: 'black',
        borderStyle: 'solid'
      };
      for (var u = 0; u < 3 && t.hasTokens();) 0 !== u && t.expect(x), void 0 === n && t.matches(T, C) ? n = t.lastValue : void 0 === o && t.matches(O) ? o = t.lastValue : void 0 === s && t.matches(B) ? s = t.lastValue : t.throw(), u += 1;
      return t.expectEmpty(), void 0 === n && (n = 1), void 0 === o && (o = "black"), void 0 === s && (s = "solid"), {
        borderWidth: n,
        borderColor: o,
        borderStyle: s
      };
    },
    borderColor: re,
    borderRadius: oe,
    borderWidth: ie,
    boxShadow: function (t) {
      var n = W(t);
      return {
        shadowOffset: n.offset,
        shadowRadius: n.radius,
        shadowColor: n.color,
        shadowOpacity: 1
      };
    },
    flex: function (t) {
      var n, o, s;
      if (t.matches(k)) return t.expectEmpty(), {
        flexGrow: 0,
        flexShrink: 0,
        flexBasis: 'auto'
      };
      if (t.saveRewindPoint(), t.matches(V) && !t.hasTokens()) return {
        flexGrow: 1,
        flexShrink: 1,
        flexBasis: 'auto'
      };
      t.rewind();
      for (var u = 0; u < 2 && t.hasTokens();) 0 !== u && t.expect(x), void 0 === n && t.matches($) ? (n = t.lastValue, t.saveRewindPoint(), t.matches(x) && t.matches($) ? o = t.lastValue : t.rewind()) : void 0 === s && t.matches(T, C, E) ? s = t.lastValue : void 0 === s && t.matches(V) ? s = 'auto' : t.throw(), u += 1;
      return t.expectEmpty(), void 0 === n && (n = 1), void 0 === o && (o = 1), void 0 === s && (s = 0), {
        flexGrow: n,
        flexShrink: o,
        flexBasis: s
      };
    },
    flexFlow: function (t) {
      for (var n, o, s = 0; s < 2 && t.hasTokens();) 0 !== s && t.expect(x), void 0 === n && t.matches(Y) ? n = t.lastValue : void 0 === o && t.matches(D) ? o = t.lastValue : t.throw(), s += 1;
      return t.expectEmpty(), void 0 === n && (n = "nowrap"), void 0 === o && (o = "row"), {
        flexWrap: n,
        flexDirection: o
      };
    },
    font: function (t) {
      for (var n, o, s, u, l = 0; l < 3 && t.hasTokens();) {
        if (t.matches(I)) ;else if (void 0 === n && t.matches(N)) n = t.lastValue;else if (void 0 === o && t.matches(j)) o = t.lastValue;else {
          if (void 0 !== s || !t.matches(A)) break;
          s = [t.lastValue];
        }
        t.expect(x), l += 1;
      }
      var c = t.expect(T, C);
      t.matches(w) && (u = t.expect(T, C)), t.expect(x);
      var f = M(t).fontFamily;
      void 0 === n && (n = "normal"), void 0 === o && (o = "normal"), void 0 === s && (s = X);
      var h = {
        fontStyle: n,
        fontWeight: o,
        fontVariant: s,
        fontSize: c,
        fontFamily: f
      };
      return void 0 !== u && (h.lineHeight = u), h;
    },
    fontFamily: M,
    fontVariant: function (t) {
      return {
        fontVariant: [t.expect(L)]
      };
    },
    fontWeight: function (t) {
      return {
        fontWeight: t.expect(b)
      };
    },
    margin: ae,
    padding: se,
    placeContent: function (t) {
      var n,
        o = t.expect(H);
      return t.hasTokens() ? (t.expect(x), n = t.expect(z)) : n = 'stretch', t.expectEmpty(), {
        alignContent: o,
        justifyContent: n
      };
    },
    shadowOffset: function (t) {
      return {
        shadowOffset: P(t)
      };
    },
    textShadow: function (t) {
      var n = W(t);
      return {
        textShadowOffset: n.offset,
        textShadowRadius: n.radius,
        textShadowColor: n.color
      };
    },
    textShadowOffset: function (t) {
      return {
        textShadowOffset: P(t)
      };
    },
    textDecoration: function (t) {
      for (var n, o, s, u = !1; t.hasTokens();) {
        if (u && t.expect(x), void 0 === n && t.matches(F)) {
          var l = [t.lastValue.toLowerCase()];
          t.saveRewindPoint(), 'none' !== l[0] && t.matches(x) && t.matches(F) ? (l.push(t.lastValue.toLowerCase()), l.sort().reverse()) : t.rewind(), n = l.join(' ');
        } else void 0 === o && t.matches(G) ? o = t.lastValue : void 0 === s && t.matches(O) ? s = t.lastValue : t.throw();
        u = !0;
      }
      return {
        textDecorationLine: void 0 !== n ? n : "none",
        textDecorationColor: void 0 !== s ? s : "black",
        textDecorationStyle: void 0 !== o ? o : "solid"
      };
    },
    textDecorationLine: function (t) {
      for (var n = [], o = !1; t.hasTokens();) o && t.expect(x), n.push(t.expect(F).toLowerCase()), o = !0;
      return n.sort().reverse(), {
        textDecorationLine: n.join(' ')
      };
    },
    transform: function (t) {
      for (var n = [], o = !1; t.hasTokens();) {
        o && t.expect(x);
        var s,
          u = t.expectFunction(),
          l = u.functionName,
          c = ne[l](u);
        Array.isArray(c) || (c = [(s = {}, s[l] = c, s)]), n = c.concat(n), o = !0;
      }
      return {
        transform: n
      };
    }
  },
  le = function () {
    function t(t, n) {
      this.index = 0, this.nodes = t, this.functionName = null != n ? n.value : null, this.lastValue = null, this.rewindIndex = -1;
    }
    var n = t.prototype;
    return n.hasTokens = function () {
      return this.index <= this.nodes.length - 1;
    }, n.SYMBOL_MATCH = function () {
      if (!this.hasTokens()) return null;
      for (var t = this.nodes[this.index], n = 0; n < arguments.length; n += 1) {
        var o = (n < 0 || arguments.length <= n ? void 0 : arguments[n])(t);
        if (null !== o) return this.index += 1, this.lastValue = o, o;
      }
      return null;
    }, n.matches = function () {
      return null !== this.SYMBOL_MATCH.apply(this, arguments);
    }, n.expect = function () {
      var t = this.SYMBOL_MATCH.apply(this, arguments);
      return null !== t ? t : this.throw();
    }, n.matchesFunction = function () {
      var n = this.nodes[this.index];
      if ('function' !== n.type) return null;
      var o = new t(n.nodes, n);
      return this.index += 1, this.lastValue = null, o;
    }, n.expectFunction = function () {
      var t = this.matchesFunction();
      return null !== t ? t : this.throw();
    }, n.expectEmpty = function () {
      this.hasTokens() && this.throw();
    }, n.throw = function () {
      throw new Error("Unexpected token type: " + this.nodes[this.index].type);
    }, n.saveRewindPoint = function () {
      this.rewindIndex = this.index;
    }, n.rewind = function () {
      if (-1 === this.rewindIndex) throw new Error('Internal error');
      this.index = this.rewindIndex, this.lastValue = null;
    }, t;
  }(),
  ce = /^([+-]?(?:\d*\.)?\d+(?:e[+-]?\d+)?)(?:px)?$/i,
  de = /^true|false$/i,
  fe = /^null$/i,
  he = /^undefined$/i,
  pe = function (t, n) {
    var o = n.match(ce);
    if (null !== o) return Number(o[1]);
    var s = n.match(de);
    return null !== s ? 'true' === s[0].toLowerCase() : null !== n.match(fe) ? null : null === n.match(he) ? n : void 0;
  },
  ve = function (t, n) {
    var o = u(n),
      s = new le(o.nodes);
    return ue[t](s);
  },
  xe = function (t, n, o) {
    var s,
      u = !1 === o || !(t in ue),
      l = n.trim();
    return u ? ((s = {})[t] = pe(0, l), s) : ve(t, l);
  },
  me = function (t) {
    return /^--\w+/.test(t) ? t : l(t);
  };
e.default = function (n, o) {
  return void 0 === o && (o = []), n.reduce(function (n, s) {
    var u = me(s[0]),
      l = s[1],
      c = -1 === o.indexOf(u);
    return t(n, xe(u, l, c));
  }, {});
}, e.getPropertyName = me, e.getStylesForProperty = xe, e.transformRawValue = pe;
}
