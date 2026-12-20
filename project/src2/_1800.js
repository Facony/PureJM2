/*!
 * module 1800
 * deps: [1727]
 */
export default function __module_1800__(g,r,i,a,m,e,d) {
var t = r(d[0]).isHexDigit,
  n = r(d[0]).cmpChar,
  s = r(d[0]).TYPE,
  c = r(d[0]).NAME,
  o = s.Ident,
  h = s.Number,
  l = s.Dimension,
  u = 43,
  p = 45,
  x = 63;
function v(n, s) {
  for (var c = this.scanner.tokenStart + n, o = 0; c < this.scanner.tokenEnd; c++) {
    var h = this.scanner.source.charCodeAt(c);
    if (h === p && s && 0 !== o) return 0 === v.call(this, n + o + 1, !1) && this.error(), -1;
    t(h) || this.error(s && 0 !== o ? 'HyphenMinus' + (o < 6 ? ' or hex digit' : '') + ' is expected' : o < 6 ? 'Hex digit is expected' : 'Unexpected input', c), ++o > 6 && this.error('Too many hex digits', c);
  }
  return this.scanner.next(), o;
}
function k(t) {
  for (var n = 0; this.scanner.isDelim(x);) ++n > t && this.error('Too many question marks'), this.scanner.next();
}
function f(t) {
  this.scanner.source.charCodeAt(this.scanner.tokenStart) !== t && this.error(c[t] + ' is expected');
}
function y() {
  var t = 0;
  return this.scanner.isDelim(u) ? (this.scanner.next(), this.scanner.tokenType === o ? void ((t = v.call(this, 0, !0)) > 0 && k.call(this, 6 - t)) : this.scanner.isDelim(x) ? (this.scanner.next(), void k.call(this, 5)) : void this.error('Hex digit or question mark is expected')) : this.scanner.tokenType === h ? (f.call(this, u), t = v.call(this, 1, !0), this.scanner.isDelim(x) ? void k.call(this, 6 - t) : this.scanner.tokenType === l || this.scanner.tokenType === h ? (f.call(this, p), void v.call(this, 1, !1)) : void 0) : this.scanner.tokenType === l ? (f.call(this, u), void ((t = v.call(this, 1, !0)) > 0 && k.call(this, 6 - t))) : void this.error();
}
m.exports = {
  name: 'UnicodeRange',
  structure: {
    value: String
  },
  parse: function () {
    var t = this.scanner.tokenStart;
    return n(this.scanner.source, t, 117) || this.error('U is expected'), n(this.scanner.source, t + 1, u) || this.error('Plus sign is expected'), this.scanner.next(), y.call(this), {
      type: 'UnicodeRange',
      loc: this.getLocation(t, this.scanner.tokenStart),
      value: this.scanner.substrToCursor(t)
    };
  },
  generate: function (t) {
    this.chunk(t.value);
  }
};
}
