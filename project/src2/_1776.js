/*!
 * module 1776
 * deps: [1725,1727,1766]
 */
export default function __module_1776__(g,r,i,a,m,e,d) {
var t = r(d[0]).isCustomProperty,
  n = r(d[1]).TYPE,
  s = r(d[2]).mode,
  c = n.Ident,
  o = n.Hash,
  h = n.Colon,
  l = n.Semicolon,
  p = n.Delim,
  u = n.WhiteSpace,
  k = 33,
  y = 35,
  S = 36,
  f = 38,
  x = 42,
  v = 43,
  C = 47;
function D(t) {
  return this.Raw(t, s.exclamationMarkOrSemicolon, !0);
}
function T(t) {
  return this.Raw(t, s.exclamationMarkOrSemicolon, !1);
}
function w() {
  var t = this.scanner.tokenIndex,
    n = this.Value();
  return 'Raw' !== n.type && !1 === this.scanner.eof && this.scanner.tokenType !== l && !1 === this.scanner.isDelim(k) && !1 === this.scanner.isBalanceEdge(t) && this.error(), n;
}
function I() {
  var t = this.scanner.tokenStart;
  if (this.scanner.tokenType === p) switch (this.scanner.source.charCodeAt(this.scanner.tokenStart)) {
    case x:
    case S:
    case v:
    case y:
    case f:
      this.scanner.next();
      break;
    case C:
      this.scanner.next(), this.scanner.isDelim(C) && this.scanner.next();
  }
  return this.scanner.tokenType === o ? this.eat(o) : this.eat(c), this.scanner.substrToCursor(t);
}
function b() {
  this.eat(p), this.scanner.skipSC();
  var t = this.consume(c);
  return 'important' === t || t;
}
m.exports = {
  name: 'Declaration',
  structure: {
    important: [Boolean, String],
    property: String,
    value: ['Value', 'Raw']
  },
  parse: function () {
    var n,
      s = this.scanner.tokenStart,
      c = this.scanner.tokenIndex,
      o = I.call(this),
      p = t(o),
      y = p ? this.parseCustomProperty : this.parseValue,
      S = p ? T : D,
      f = !1;
    this.scanner.skipSC(), this.eat(h);
    var x = this.scanner.tokenIndex;
    if (p || this.scanner.skipSC(), n = y ? this.parseWithFallback(w, S) : S.call(this, this.scanner.tokenIndex), p && 'Value' === n.type && n.children.isEmpty()) for (var v = x - this.scanner.tokenIndex; v <= 0; v++) if (this.scanner.lookupType(v) === u) {
      n.children.appendData({
        type: 'WhiteSpace',
        loc: null,
        value: ' '
      });
      break;
    }
    return this.scanner.isDelim(k) && (f = b.call(this), this.scanner.skipSC()), !1 === this.scanner.eof && this.scanner.tokenType !== l && !1 === this.scanner.isBalanceEdge(c) && this.error(), {
      type: 'Declaration',
      loc: this.getLocation(s, this.scanner.tokenStart),
      important: f,
      property: o,
      value: n
    };
  },
  generate: function (t) {
    this.chunk(t.property), this.chunk(':'), this.node(t.value), t.important && this.chunk(!0 === t.important ? '!important' : '!' + t.important);
  },
  walkContext: 'declaration'
};

}
