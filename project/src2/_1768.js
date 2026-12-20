/*!
 * module 1768
 * deps: [1727]
 */
export default function __module_1768__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE,
  n = t.Ident,
  s = t.String,
  c = t.Colon,
  h = t.LeftSquareBracket,
  o = t.RightSquareBracket,
  l = 36,
  u = 42,
  k = 61,
  p = 94,
  S = 124,
  f = 126;
function x() {
  this.scanner.eof && this.error('Unexpected end of input');
  var t = this.scanner.tokenStart,
    s = !1,
    h = !0;
  return this.scanner.isDelim(u) ? (s = !0, h = !1, this.scanner.next()) : this.scanner.isDelim(S) || this.eat(n), this.scanner.isDelim(S) ? this.scanner.source.charCodeAt(this.scanner.tokenStart + 1) !== k ? (this.scanner.next(), this.eat(n)) : s && this.error('Identifier is expected', this.scanner.tokenEnd) : s && this.error('Vertical line is expected'), h && this.scanner.tokenType === c && (this.scanner.next(), this.eat(n)), {
    type: 'Identifier',
    loc: this.getLocation(t, this.scanner.tokenStart),
    name: this.scanner.substrToCursor(t)
  };
}
function v() {
  var t = this.scanner.tokenStart,
    n = this.scanner.source.charCodeAt(t);
  return n !== k && n !== f && n !== p && n !== l && n !== u && n !== S && this.error('Attribute selector (=, ~=, ^=, $=, *=, |=) is expected'), this.scanner.next(), n !== k && (this.scanner.isDelim(k) || this.error('Equal sign is expected'), this.scanner.next()), this.scanner.substrToCursor(t);
}
m.exports = {
  name: 'AttributeSelector',
  structure: {
    name: 'Identifier',
    matcher: [String, null],
    value: ['String', 'Identifier', null],
    flags: [String, null]
  },
  parse: function () {
    var t,
      c = this.scanner.tokenStart,
      l = null,
      u = null,
      k = null;
    return this.eat(h), this.scanner.skipSC(), t = x.call(this), this.scanner.skipSC(), this.scanner.tokenType !== o && (this.scanner.tokenType !== n && (l = v.call(this), this.scanner.skipSC(), u = this.scanner.tokenType === s ? this.String() : this.Identifier(), this.scanner.skipSC()), this.scanner.tokenType === n && (k = this.scanner.getTokenValue(), this.scanner.next(), this.scanner.skipSC())), this.eat(o), {
      type: 'AttributeSelector',
      loc: this.getLocation(c, this.scanner.tokenStart),
      name: t,
      matcher: l,
      value: u,
      flags: k
    };
  },
  generate: function (t) {
    var n = ' ';
    this.chunk('['), this.node(t.name), null !== t.matcher && (this.chunk(t.matcher), null !== t.value && (this.node(t.value), 'String' === t.value.type && (n = ''))), null !== t.flags && (this.chunk(n), this.chunk(t.flags)), this.chunk(']');
  }
};

}
