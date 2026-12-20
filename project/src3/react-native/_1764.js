/*!
 * module 1764
 * deps: [1727]
 */
export default function __module_1764__(g,r,i,a,m,e,d) {
var s = r(d[0]).cmpChar,
  n = r(d[0]).isDigit,
  t = r(d[0]).TYPE,
  c = t.WhiteSpace,
  h = t.Comment,
  o = t.Ident,
  l = t.Number,
  u = t.Dimension,
  k = 43,
  p = 45,
  S = 110,
  b = !0;
function f(s, t) {
  var c = this.scanner.tokenStart + s,
    h = this.scanner.source.charCodeAt(c);
  for (h !== k && h !== p || (t && this.error('Number sign is not allowed'), c++); c < this.scanner.tokenEnd; c++) n(this.scanner.source.charCodeAt(c)) || this.error('Integer is expected', c);
}
function x(s) {
  return f.call(this, 0, s);
}
function C(n, t) {
  if (!s(this.scanner.source, this.scanner.tokenStart + n, t)) {
    var c = '';
    switch (t) {
      case S:
        c = 'N is expected';
        break;
      case p:
        c = 'HyphenMinus is expected';
    }
    this.error(c, this.scanner.tokenStart + n);
  }
}
function T() {
  for (var s = 0, n = 0, t = this.scanner.tokenType; t === c || t === h;) t = this.scanner.lookupType(++s);
  if (t !== l) {
    if (!this.scanner.isDelim(k, s) && !this.scanner.isDelim(p, s)) return null;
    n = this.scanner.isDelim(k, s) ? k : p;
    do {
      t = this.scanner.lookupType(++s);
    } while (t === c || t === h);
    t !== l && (this.scanner.skip(s), x.call(this, b));
  }
  return s > 0 && this.scanner.skip(s), 0 === n && (t = this.scanner.source.charCodeAt(this.scanner.tokenStart)) !== k && t !== p && this.error('Number sign is expected'), x.call(this, 0 !== n), n === p ? '-' + this.consume(l) : this.consume(l);
}
m.exports = {
  name: 'AnPlusB',
  structure: {
    a: [String, null],
    b: [String, null]
  },
  parse: function () {
    var t = this.scanner.tokenStart,
      c = null,
      h = null;
    if (this.scanner.tokenType === l) x.call(this, !1), h = this.consume(l);else if (this.scanner.tokenType === o && s(this.scanner.source, this.scanner.tokenStart, p)) switch (c = '-1', C.call(this, 1, S), this.scanner.getTokenLength()) {
      case 2:
        this.scanner.next(), h = T.call(this);
        break;
      case 3:
        C.call(this, 2, p), this.scanner.next(), this.scanner.skipSC(), x.call(this, b), h = '-' + this.consume(l);
        break;
      default:
        C.call(this, 2, p), f.call(this, 3, b), this.scanner.next(), h = this.scanner.substrToCursor(t + 2);
    } else if (this.scanner.tokenType === o || this.scanner.isDelim(k) && this.scanner.lookupType(1) === o) {
      var A = 0;
      switch (c = '1', this.scanner.isDelim(k) && (A = 1, this.scanner.next()), C.call(this, 0, S), this.scanner.getTokenLength()) {
        case 1:
          this.scanner.next(), h = T.call(this);
          break;
        case 2:
          C.call(this, 1, p), this.scanner.next(), this.scanner.skipSC(), x.call(this, b), h = '-' + this.consume(l);
          break;
        default:
          C.call(this, 1, p), f.call(this, 2, b), this.scanner.next(), h = this.scanner.substrToCursor(t + A + 1);
      }
    } else if (this.scanner.tokenType === u) {
      for (var v = this.scanner.source.charCodeAt(this.scanner.tokenStart), y = (A = v === k || v === p, this.scanner.tokenStart + A); y < this.scanner.tokenEnd && n(this.scanner.source.charCodeAt(y)); y++);
      y === this.scanner.tokenStart + A && this.error('Integer is expected', this.scanner.tokenStart + A), C.call(this, y - this.scanner.tokenStart, S), c = this.scanner.source.substring(t, y), y + 1 === this.scanner.tokenEnd ? (this.scanner.next(), h = T.call(this)) : (C.call(this, y - this.scanner.tokenStart + 1, p), y + 2 === this.scanner.tokenEnd ? (this.scanner.next(), this.scanner.skipSC(), x.call(this, b), h = '-' + this.consume(l)) : (f.call(this, y - this.scanner.tokenStart + 2, b), this.scanner.next(), h = this.scanner.substrToCursor(y + 1)));
    } else this.error();
    return null !== c && c.charCodeAt(0) === k && (c = c.substr(1)), null !== h && h.charCodeAt(0) === k && (h = h.substr(1)), {
      type: 'AnPlusB',
      loc: this.getLocation(t, this.scanner.tokenStart),
      a: c,
      b: h
    };
  },
  generate: function (s) {
    var n = null !== s.a && void 0 !== s.a,
      t = null !== s.b && void 0 !== s.b;
    n ? (this.chunk('+1' === s.a ? '+n' : '1' === s.a ? 'n' : '-1' === s.a ? '-n' : s.a + 'n'), t && ('-' === (t = String(s.b)).charAt(0) || '+' === t.charAt(0) ? (this.chunk(t.charAt(0)), this.chunk(t.substr(1))) : (this.chunk('+'), this.chunk(t)))) : this.chunk(String(s.b));
  }
};
}
