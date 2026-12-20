/*!
 * module 1742
 * deps: [1743,1716,1718,1715,1727,1719,1720,1744]
 */
export default function __module_1742__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  o = r(d[2]),
  s = r(d[3]),
  c = r(d[4]),
  u = r(d[5]),
  l = r(d[6]),
  p = l.findWhiteSpaceStart,
  f = l.cmpStr,
  h = r(d[7]),
  P = function () {},
  k = u.TYPE,
  v = u.NAME,
  x = k.WhiteSpace,
  w = k.Comment,
  E = k.Ident,
  L = k.Function,
  y = k.Url,
  S = k.Hash,
  T = k.Percentage,
  C = k.Number;
function M(n) {
  return function () {
    return this[n]();
  };
}
function N(n) {
  var t = {
    context: {},
    scope: {},
    atrule: {},
    pseudo: {}
  };
  if (n.parseContext) for (var o in n.parseContext) switch (typeof n.parseContext[o]) {
    case 'function':
      t.context[o] = n.parseContext[o];
      break;
    case 'string':
      t.context[o] = M(n.parseContext[o]);
  }
  if (n.scope) for (var o in n.scope) t.scope[o] = n.scope[o];
  if (n.atrule) for (var o in n.atrule) {
    var s = n.atrule[o];
    s.parse && (t.atrule[o] = s.parse);
  }
  if (n.pseudo) for (var o in n.pseudo) {
    var c = n.pseudo[o];
    c.parse && (t.pseudo[o] = c.parse);
  }
  if (n.node) for (var o in n.node) t[o] = n.node[o].parse;
  return t;
}
m.exports = function (u) {
  var l = {
    scanner: new o(),
    locationMap: new n(),
    filename: '<unknown>',
    needPositions: !1,
    onParseError: P,
    onParseErrorThrow: !1,
    parseAtrulePrelude: !0,
    parseRulePrelude: !0,
    parseValue: !0,
    parseCustomProperty: !1,
    readSequence: h,
    createList: function () {
      return new s();
    },
    createSingleNodeList: function (n) {
      return new s().appendData(n);
    },
    getFirstListNode: function (n) {
      return n && n.first();
    },
    getLastListNode: function (n) {
      return n.last();
    },
    parseWithFallback: function (n, t) {
      var o = this.scanner.tokenIndex;
      try {
        return n.call(this);
      } catch (n) {
        if (this.onParseErrorThrow) throw n;
        var s = t.call(this, o);
        return this.onParseErrorThrow = !0, this.onParseError(n, s), this.onParseErrorThrow = !1, s;
      }
    },
    lookupNonWSType: function (n) {
      do {
        var t = this.scanner.lookupType(n++);
        if (t !== x) return t;
      } while (0 !== t);
      return 0;
    },
    eat: function (n) {
      if (this.scanner.tokenType !== n) {
        var t = this.scanner.tokenStart,
          o = v[n] + ' is expected';
        switch (n) {
          case E:
            this.scanner.tokenType === L || this.scanner.tokenType === y ? (t = this.scanner.tokenEnd - 1, o = 'Identifier is expected but function found') : o = 'Identifier is expected';
            break;
          case S:
            this.scanner.isDelim(35) && (this.scanner.next(), t++, o = 'Name is expected');
            break;
          case T:
            this.scanner.tokenType === C && (t = this.scanner.tokenEnd, o = 'Percent sign is expected');
            break;
          default:
            this.scanner.source.charCodeAt(this.scanner.tokenStart) === n && (t += 1);
        }
        this.error(o, t);
      }
      this.scanner.next();
    },
    consume: function (n) {
      var t = this.scanner.getTokenValue();
      return this.eat(n), t;
    },
    consumeFunctionName: function () {
      var n = this.scanner.source.substring(this.scanner.tokenStart, this.scanner.tokenEnd - 1);
      return this.eat(L), n;
    },
    getLocation: function (n, t) {
      return this.needPositions ? this.locationMap.getLocationRange(n, t, this.filename) : null;
    },
    getLocationFromList: function (n) {
      if (this.needPositions) {
        var t = this.getFirstListNode(n),
          o = this.getLastListNode(n);
        return this.locationMap.getLocationRange(null !== t ? t.loc.start.offset - this.locationMap.startOffset : this.scanner.tokenStart, null !== o ? o.loc.end.offset - this.locationMap.startOffset : this.scanner.tokenStart, this.filename);
      }
      return null;
    },
    error: function (n, o) {
      var s = void 0 !== o && o < this.scanner.source.length ? this.locationMap.getLocation(o) : this.scanner.eof ? this.locationMap.getLocation(p(this.scanner.source, this.scanner.source.length - 1)) : this.locationMap.getLocation(this.scanner.tokenStart);
      throw new t(n || 'Unexpected input', this.scanner.source, s.offset, s.line, s.column);
    }
  };
  for (var k in u = N(u || {})) l[k] = u[k];
  return function (n, t) {
    var o,
      s = (t = t || {}).context || 'default',
      u = t.onComment;
    if (c(n, l.scanner), l.locationMap.setSource(n, t.offset, t.line, t.column), l.filename = t.filename || '<unknown>', l.needPositions = Boolean(t.positions), l.onParseError = 'function' == typeof t.onParseError ? t.onParseError : P, l.onParseErrorThrow = !1, l.parseAtrulePrelude = !('parseAtrulePrelude' in t) || Boolean(t.parseAtrulePrelude), l.parseRulePrelude = !('parseRulePrelude' in t) || Boolean(t.parseRulePrelude), l.parseValue = !('parseValue' in t) || Boolean(t.parseValue), l.parseCustomProperty = 'parseCustomProperty' in t && Boolean(t.parseCustomProperty), !l.context.hasOwnProperty(s)) throw new Error('Unknown context `' + s + '`');
    return 'function' == typeof u && l.scanner.forEachToken(function (t, o, s) {
      if (t === w) {
        var c = l.getLocation(o, s),
          p = f(n, s - 2, s, '*/') ? n.slice(o + 2, s - 2) : n.slice(o + 2, s);
        u(p, c);
      }
    }), o = l.context[s].call(l, t), l.scanner.eof || l.error(), o;
  };
};
}
