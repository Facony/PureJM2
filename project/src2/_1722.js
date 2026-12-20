/*!
 * module 1722
 * deps: [459,1723,1725,1726,1731,1724,1734,1735,1736,1737,1738,1739,1740]
 */
export default function __module_1722__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]).SyntaxReferenceError,
  s = r(d[1]).SyntaxMatchError,
  o = r(d[2]),
  u = r(d[3]),
  c = r(d[4]),
  p = r(d[5]),
  l = r(d[6]),
  h = r(d[7]),
  y = r(d[8]).buildMatchGraph,
  f = r(d[9]).matchAsTree,
  v = r(d[10]),
  w = r(d[11]),
  x = r(d[12]).getStructureFromConfig,
  A = y('inherit | initial | unset'),
  P = y('inherit | initial | unset | <-ms-legacy-expression>');
function k(t, n, s) {
  var o = {};
  for (var u in t) t[u].syntax && (o[u] = s ? t[u].syntax : p(t[u].syntax, {
    compact: n
  }));
  return o;
}
function D(n, s, o) {
  for (var u = {}, c = 0, l = Object.entries(n); c < l.length; c++) {
    var h = l[c],
      y = t(h, 2),
      f = y[0],
      v = y[1];
    u[f] = {
      prelude: v.prelude && (o ? v.prelude.syntax : p(v.prelude.syntax, {
        compact: s
      })),
      descriptors: v.descriptors && k(v.descriptors, s, o)
    };
  }
  return u;
}
function T(t) {
  for (var n = 0; n < t.length; n++) if ('var(' === t[n].value.toLowerCase()) return !0;
  return !1;
}
function b(t, n, s) {
  return {
    matched: t,
    iterations: s,
    error: n,
    getTrace: v.getTrace,
    isType: v.isType,
    isProperty: v.isProperty,
    isKeyword: v.isKeyword
  };
}
function O(t, n, o, u) {
  var c,
    p = h(o, t.syntax);
  return T(p) ? b(null, new Error('Matching for a tree with var() is not supported')) : (u && (c = f(p, t.valueCommonSyntax, t)), u && c.match || (c = f(p, n.match, t)).match ? b(c.match, null, c.iterations) : b(null, new s(c.reason, n.syntax, o, c), c.iterations));
}
var S = function (t, n, s) {
  if (this.valueCommonSyntax = A, this.syntax = n, this.generic = !1, this.atrules = {}, this.properties = {}, this.types = {}, this.structure = s || x(t), t) {
    if (t.types) for (var o in t.types) this.addType_(o, t.types[o]);
    if (t.generic) for (var o in this.generic = !0, u) this.addType_(o, u[o]);
    if (t.atrules) for (var o in t.atrules) this.addAtrule_(o, t.atrules[o]);
    if (t.properties) for (var o in t.properties) this.addProperty_(o, t.properties[o]);
  }
};
S.prototype = {
  structure: {},
  checkStructure: function (t) {
    function n(t, n) {
      o.push({
        node: t,
        message: n
      });
    }
    var s = this.structure,
      o = [];
    return this.syntax.walk(t, function (t) {
      s.hasOwnProperty(t.type) ? s[t.type].check(t, n) : n(t, 'Unknown node type `' + t.type + '`');
    }), !!o.length && o;
  },
  createDescriptor: function (t, n, s) {
    var o = {
        type: n,
        name: s
      },
      u = {
        type: n,
        name: s,
        parent: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        syntax: null,
        match: null
      };
    return 'function' == typeof t ? u.match = y(t, o) : ('string' == typeof t ? Object.defineProperty(u, 'syntax', {
      get: function () {
        return Object.defineProperty(u, 'syntax', {
          value: c(t)
        }), u.syntax;
      }
    }) : u.syntax = t, Object.defineProperty(u, 'match', {
      get: function () {
        return Object.defineProperty(u, 'match', {
          value: y(u.syntax, o)
        }), u.match;
      }
    })), u;
  },
  addAtrule_: function (t, n) {
    var s = this;
    n && (this.atrules[t] = {
      type: 'Atrule',
      name: t,
      prelude: n.prelude ? this.createDescriptor(n.prelude, 'AtrulePrelude', t) : null,
      descriptors: n.descriptors ? Object.keys(n.descriptors).reduce(function (o, u) {
        return o[u] = s.createDescriptor(n.descriptors[u], 'AtruleDescriptor', u, t), o;
      }, {}) : null
    });
  },
  addProperty_: function (t, n) {
    n && (this.properties[t] = this.createDescriptor(n, 'Property', t));
  },
  addType_: function (t, n) {
    n && (this.types[t] = this.createDescriptor(n, 'Type', t), n === u['-ms-legacy-expression'] && (this.valueCommonSyntax = P));
  },
  checkAtruleName: function (t) {
    if (!this.getAtrule(t)) return new n('Unknown at-rule', '@' + t);
  },
  checkAtrulePrelude: function (t, n) {
    var s = this.checkAtruleName(t);
    if (s) return s;
    var o = this.getAtrule(t);
    return !o.prelude && n ? new SyntaxError('At-rule `@' + t + '` should not contain a prelude') : o.prelude && !n ? new SyntaxError('At-rule `@' + t + '` should contain a prelude') : void 0;
  },
  checkAtruleDescriptorName: function (t, s) {
    var u = this.checkAtruleName(t);
    if (u) return u;
    var c = this.getAtrule(t),
      p = o.keyword(s);
    return c.descriptors ? c.descriptors[p.name] || c.descriptors[p.basename] ? void 0 : new n('Unknown at-rule descriptor', s) : new SyntaxError('At-rule `@' + t + '` has no known descriptors');
  },
  checkPropertyName: function (t) {
    return o.property(t).custom ? new Error('Lexer matching doesn\'t applicable for custom properties') : this.getProperty(t) ? void 0 : new n('Unknown property', t);
  },
  matchAtrulePrelude: function (t, n) {
    var s = this.checkAtrulePrelude(t, n);
    return s ? b(null, s) : n ? O(this, this.getAtrule(t).prelude, n, !1) : b(null, null);
  },
  matchAtruleDescriptor: function (t, n, s) {
    var u = this.checkAtruleDescriptorName(t, n);
    if (u) return b(null, u);
    var c = this.getAtrule(t),
      p = o.keyword(n);
    return O(this, c.descriptors[p.name] || c.descriptors[p.basename], s, !1);
  },
  matchDeclaration: function (t) {
    return 'Declaration' !== t.type ? b(null, new Error('Not a Declaration node')) : this.matchProperty(t.property, t.value);
  },
  matchProperty: function (t, n) {
    var s = this.checkPropertyName(t);
    return s ? b(null, s) : O(this, this.getProperty(t), n, !0);
  },
  matchType: function (t, s) {
    var o = this.getType(t);
    return o ? O(this, o, s, !1) : b(null, new n('Unknown type', t));
  },
  match: function (t, s) {
    return 'string' == typeof t || t && t.type ? ('string' != typeof t && t.match || (t = this.createDescriptor(t, 'Type', 'anonymous')), O(this, t, s, !1)) : b(null, new n('Bad syntax'));
  },
  findValueFragments: function (t, n, s, o) {
    return w.matchFragments(this, n, this.matchProperty(t, n), s, o);
  },
  findDeclarationValueFragments: function (t, n, s) {
    return w.matchFragments(this, t.value, this.matchDeclaration(t), n, s);
  },
  findAllFragments: function (t, n, s) {
    var o = [];
    return this.syntax.walk(t, {
      visit: 'Declaration',
      enter: function (t) {
        o.push.apply(o, this.findDeclarationValueFragments(t, n, s));
      }.bind(this)
    }), o;
  },
  getAtrule: function (t) {
    var n = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
      s = o.keyword(t);
    return (s.vendor && n ? this.atrules[s.name] || this.atrules[s.basename] : this.atrules[s.name]) || null;
  },
  getAtrulePrelude: function (t) {
    var n = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
      s = this.getAtrule(t, n);
    return s && s.prelude || null;
  },
  getAtruleDescriptor: function (t, n) {
    return this.atrules.hasOwnProperty(t) && this.atrules.declarators && this.atrules[t].declarators[n] || null;
  },
  getProperty: function (t) {
    var n = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
      s = o.property(t);
    return (s.vendor && n ? this.properties[s.name] || this.properties[s.basename] : this.properties[s.name]) || null;
  },
  getType: function (t) {
    return this.types.hasOwnProperty(t) ? this.types[t] : null;
  },
  validate: function () {
    function t(o, u, c, p) {
      if (c.hasOwnProperty(u)) return c[u];
      c[u] = !1, null !== p.syntax && l(p.syntax, function (p) {
        if ('Type' === p.type || 'Property' === p.type) {
          var l = 'Type' === p.type ? o.types : o.properties,
            h = 'Type' === p.type ? n : s;
          l.hasOwnProperty(p.name) && !t(o, p.name, h, l[p.name]) || (c[u] = !0);
        }
      }, this);
    }
    var n = {},
      s = {};
    for (var o in this.types) t(this, o, n, this.types[o]);
    for (var o in this.properties) t(this, o, s, this.properties[o]);
    return n = Object.keys(n).filter(function (t) {
      return n[t];
    }), s = Object.keys(s).filter(function (t) {
      return s[t];
    }), n.length || s.length ? {
      types: n,
      properties: s
    } : null;
  },
  dump: function (t, n) {
    return {
      generic: this.generic,
      types: k(this.types, !n, t),
      properties: k(this.properties, !n, t),
      atrules: D(this.atrules, !n, t)
    };
  },
  toString: function () {
    return JSON.stringify(this.dump());
  }
}, m.exports = S;
}
