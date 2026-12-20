/*!
 * module 1711
 * deps: [1,440,155,156,157,159,162,459,55,1710,1712,1834]
 */
export default function __module_1711__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.SvgCss = F, e.SvgCssUri = function (t) {
  var n = t.uri,
    o = (0, p.useState)(null),
    u = (0, f.default)(o, 2),
    l = u[0],
    c = u[1];
  return (0, p.useEffect)(function () {
    n ? (0, v.fetchText)(n).then(c).catch(v.err) : c(null);
  }, [n]), p.default.createElement(F, {
    xml: l,
    override: t
  });
}, e.SvgWithCssUri = e.SvgWithCss = e.inlineStyles = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5])),
  s = t(r(d[6])),
  f = t(r(d[7])),
  p = S(r(d[8])),
  v = r(d[9]),
  h = S(r(d[10])),
  y = t(r(d[11]));
function b(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (b = function (t) {
    return t ? o : n;
  })(t);
}
function S(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var o = b(n);
  if (o && o.has(t)) return o.get(t);
  var u = {},
    l = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
    var s = l ? Object.getOwnPropertyDescriptor(t, c) : null;
    s && (s.get || s.set) ? Object.defineProperty(u, c, s) : u[c] = t[c];
  }
  return u.default = t, o && o.set(t, u), u;
}
function w(t) {
  var n = k();
  return function () {
    var o,
      u = (0, s.default)(t);
    if (n) {
      var l = (0, s.default)(this).constructor;
      o = Reflect.construct(u, arguments, l);
    } else o = u.apply(this, arguments);
    return (0, c.default)(this, o);
  };
}
function k() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
function x(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = j(t)) || n && t && "number" == typeof t.length) {
    o && (t = o);
    var u = 0;
    return function () {
      return u >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[u++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function j(t, n) {
  if (t) {
    if ("string" == typeof t) return P(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? P(t, n) : void 0;
  }
}
function P(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, u = new Array(n); o < n; o++) u[o] = t[o];
  return u;
}
var A = {
  xmlMode: !0,
  adapter: {
    removeSubsets: function (t) {
      for (var n, o, u, l = t.length; --l > -1;) {
        for (n = o = t[l], delete t[l], u = !0; o;) {
          if (t.includes(o)) {
            u = !1, t.splice(l, 1);
            break;
          }
          o = 'object' == typeof o && o.parent || null;
        }
        u && (t[l] = n);
      }
      return t;
    },
    existsOne: function t(n, o) {
      return o.some(function (o) {
        return 'object' == typeof o && (n(o) || t(n, o.children));
      });
    },
    getSiblings: function (t) {
      var n = 'object' == typeof t && t.parent;
      return n && n.children || [];
    },
    hasAttrib: function (t, n) {
      return t.props.hasOwnProperty(n);
    },
    findOne: function t(n, o) {
      for (var u, l = 0, c = o.length; l < c && !u; l++) {
        var s = o[l];
        if ('string' == typeof s) ;else if (n(s)) u = s;else {
          var f = s.children;
          0 !== f.length && (u = t(n, f));
        }
      }
      return u;
    },
    findAll: function t(n, o) {
      for (var u = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [], l = 0, c = o.length; l < c; l++) {
        var s = o[l];
        if ('object' == typeof s) {
          n(s) && u.push(s);
          var f = s.children;
          0 !== f.length && t(n, f, u);
        }
      }
      return u;
    },
    isTag: function (t) {
      return 'object' == typeof t;
    },
    getParent: function (t) {
      return 'object' == typeof t && t.parent || null;
    },
    getChildren: function (t) {
      return 'object' == typeof t && t.children || [];
    },
    getName: function (t) {
      return t.tag;
    },
    getText: function (t) {
      return '';
    },
    getAttributeValue: function (t, n) {
      return t.props[n] || null;
    }
  }
};
function C(t, n) {
  return (0, y.default)(t, n, A);
}
function O(t, n) {
  h.default.walk(t, {
    visit: 'Rule',
    enter: function (t) {
      var o = t,
        u = o.type,
        l = o.prelude;
      if ('Rule' === u) {
        var c = this.atrule;
        l.children.each(function (o, u) {
          var l = o.children,
            s = [];
          n.push({
            item: u,
            atrule: c,
            rule: t,
            pseudos: s
          }), l.each(function (t, n, o) {
            var u = t.type;
            'PseudoClassSelector' !== u && 'PseudoElementSelector' !== u || s.push({
              item: n,
              list: o
            });
          });
        });
      }
    }
  });
}
function E(t) {
  return t.filter(function (t) {
    var n = t.atrule;
    if (null === n) return !0;
    var o = n.name,
      u = n.prelude,
      l = u && u.children.first(),
      c = l && 'MediaQueryList' === l.type ? h.default.generate(u) : o;
    return M.includes(c);
  });
}
var M = ['', 'screen'];
function W(t) {
  return t.filter(function (t) {
    var n = t.pseudos;
    return T.includes(h.default.generate({
      type: 'Selector',
      children: new h.List().fromArray(n.map(function (t) {
        return t.item.data;
      }))
    }));
  });
}
var T = [''];
function D(t) {
  t.forEach(function (t) {
    return t.pseudos.forEach(function (t) {
      return t.list.remove(t.item);
    });
  });
}
function R(t) {
  var n = 0,
    o = 0,
    u = 0;
  return t.children.each(function t(l) {
    switch (l.type) {
      case 'SelectorList':
      case 'Selector':
        l.children.each(t);
        break;
      case 'IdSelector':
        n++;
        break;
      case 'ClassSelector':
      case 'AttributeSelector':
        o++;
        break;
      case 'PseudoClassSelector':
        switch (l.name.toLowerCase()) {
          case 'not':
            var c = l.children;
            c && c.each(t);
            break;
          case 'before':
          case 'after':
          case 'first-line':
          case 'first-letter':
            u++;
            break;
          default:
            o++;
        }
        break;
      case 'PseudoElementSelector':
        u++;
        break;
      case 'TypeSelector':
        var s = l.name;
        '*' !== s.charAt(s.length - 1) && u++;
    }
  }), [n, o, u];
}
function U(t, n) {
  for (var o = 0; o < 4; o += 1) {
    if (t[o] < n[o]) return -1;
    if (t[o] > n[o]) return 1;
  }
  return 0;
}
function _(t) {
  return {
    selector: t,
    specificity: R(t.item.data)
  };
}
function L(t, n, o, u) {
  var l,
    c,
    s,
    f,
    p,
    v,
    h,
    y = 2 * o,
    b = 0;
  for (l = 0; l < n; l += y) for (s = (c = l + o) + o, c > n && (c = n), s > n && (s = n), f = l, p = c;;) if (f < c && p < s) v = t[f], h = t[p], U(v.specificity, h.specificity) <= 0 ? u[b++] = t[f++] : u[b++] = t[p++];else if (f < c) u[b++] = t[f++];else {
    if (!(p < s)) break;
    u[b++] = t[p++];
  }
}
function I(t, n) {
  for (var o = new Array(n), u = 1; u < n; u *= 2) {
    L(t, n, u, o);
    var l = t;
    t = o, o = l;
  }
  return t;
}
function V(t) {
  var n = t.length;
  return n <= 1 ? t : I(t.map(_), n).map(function (t) {
    return t.selector;
  });
}
var B = {
  context: 'declarationList',
  parseValue: !1
};
function N(t) {
  var n = t.props,
    o = t.styles;
  n.style || (n.style = {});
  var u = n.style,
    l = new Map();
  if (t.style = u, t.priority = l, o && 0 !== o.length) try {
    h.default.parse(o, B).children.each(function (t) {
      try {
        var n = t,
          o = n.property,
          c = n.value,
          s = n.important,
          f = o.trim();
        l.set(f, s), u[(0, v.camelCase)(f)] = h.default.generate(c).trim();
      } catch (t) {
        'Unknown node type: undefined' !== t.message && console.warn("Warning: Parse error when parsing inline styles, style properties of this element cannot be used. The raw styles can still be get/set using .attr('style').value. Error details: " + t);
      }
    });
  } catch (t) {
    console.warn("Warning: Parse error when parsing inline styles, style properties of this element cannot be used. The raw styles can still be get/set using .attr('style').value. Error details: " + t);
  }
}
function Q(t) {
  return t.style || N(t), t;
}
function $(t, n) {
  for (var o = t; (o = o.parent) && o.tag !== n;);
  return o;
}
var q = {
    parseValue: !1,
    parseCustomProperty: !1
  },
  z = function (t) {
    var n = C('style', t);
    if (0 === n.length) return t;
    for (var o, u = [], l = x(n); !(o = l()).done;) {
      var c = o.value,
        s = c.children;
      if (s.length && !$(c, 'foreignObject')) try {
        var f = s.join('');
        O(h.default.parse(f, q), u);
      } catch (t) {
        console.warn('Warning: Parse error of styles of <style/> element, skipped. Error details: ' + t);
      }
    }
    var p = W(E(u));
    D(p);
    for (var y, b = x(V(p).reverse()); !(y = b()).done;) {
      var S = y.value,
        w = S.rule,
        k = S.item;
      if (null !== w) {
        var j = h.default.generate(k.data);
        try {
          if ("continue" === function () {
            var n = C(j, t).map(Q);
            if (0 === n.length) return "continue";
            h.default.walk(w, {
              visit: 'Declaration',
              enter: function (t) {
                for (var o, u = t, l = u.property, c = u.value, s = u.important, f = l.trim(), p = (0, v.camelCase)(f), y = h.default.generate(c).trim(), b = x(n); !(o = b()).done;) {
                  var S = o.value,
                    w = S.style,
                    k = S.priority,
                    j = k.get(f);
                  (void 0 === j || j < s) && (k.set(f, s), w[p] = y);
                }
              }
            });
          }()) continue;
        } catch (t) {
          if (t.constructor === SyntaxError) {
            console.warn('Warning: Syntax error when trying to select \n\n' + j + '\n\n, skipped. Error details: ' + t);
            continue;
          }
          throw t;
        }
      }
    }
    return t;
  };
function F(t) {
  var n = t.xml,
    o = t.override,
    u = (0, p.useMemo)(function () {
      return null !== n ? (0, v.parse)(n, z) : null;
    }, [n]);
  return p.default.createElement(v.SvgAst, {
    ast: u,
    override: o || t
  });
}
e.inlineStyles = z;
var G = function (t) {
  (0, l.default)(c, t);
  var n = w(c);
  function c() {
    var t;
    (0, o.default)(this, c);
    for (var u = arguments.length, l = new Array(u), s = 0; s < u; s++) l[s] = arguments[s];
    return (t = n.call.apply(n, [this].concat(l))).state = {
      ast: null
    }, t;
  }
  return (0, u.default)(c, [{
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
          ast: t ? (0, v.parse)(t, z) : null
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
      return p.default.createElement(v.SvgAst, {
        ast: n,
        override: t.override || t
      });
    }
  }]), c;
}(p.Component);
e.SvgWithCss = G;
var H = function (t) {
  (0, l.default)(s, t);
  var c = w(s);
  function s() {
    var t;
    (0, o.default)(this, s);
    for (var n = arguments.length, u = new Array(n), l = 0; l < n; l++) u[l] = arguments[l];
    return (t = c.call.apply(c, [this].concat(u))).state = {
      xml: null
    }, t;
  }
  return (0, u.default)(s, [{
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
      return n.default.async(function (o) {
        for (;;) switch (o.prev = o.next) {
          case 0:
            if (o.prev = 0, o.t0 = this, !t) {
              o.next = 8;
              break;
            }
            return o.next = 5, n.default.awrap((0, v.fetchText)(t));
          case 5:
            o.t1 = o.sent, o.next = 9;
            break;
          case 8:
            o.t1 = null;
          case 9:
            o.t2 = o.t1, o.t3 = {
              xml: o.t2
            }, o.t0.setState.call(o.t0, o.t3), o.next = 17;
            break;
          case 14:
            o.prev = 14, o.t4 = o.catch(0), console.error(o.t4);
          case 17:
          case "end":
            return o.stop();
        }
      }, null, this, [[0, 14]], Promise);
    }
  }, {
    key: "render",
    value: function () {
      var t = this.props,
        n = this.state.xml;
      return p.default.createElement(G, {
        xml: n,
        override: t
      });
    }
  }]), s;
}(p.Component);
e.SvgWithCssUri = H;
}
