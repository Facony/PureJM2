/*!
 * module 1765
 * deps: [1727,1766]
 */
export default function __module_1765__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE,
  n = r(d[1]).mode,
  s = t.AtKeyword,
  l = t.Semicolon,
  u = t.LeftCurlyBracket,
  c = t.RightCurlyBracket;
function o(t) {
  return this.Raw(t, n.leftCurlyBracketOrSemicolon, !0);
}
function h() {
  for (var t, n = 1; t = this.scanner.lookupType(n); n++) {
    if (t === c) return !0;
    if (t === u || t === s) return !1;
  }
  return !1;
}
m.exports = {
  name: 'Atrule',
  structure: {
    name: String,
    prelude: ['AtrulePrelude', 'Raw', null],
    block: ['Block', null]
  },
  parse: function () {
    var t,
      n,
      c = this.scanner.tokenStart,
      k = null,
      p = null;
    switch (this.eat(s), n = (t = this.scanner.substrToCursor(c + 1)).toLowerCase(), this.scanner.skipSC(), !1 === this.scanner.eof && this.scanner.tokenType !== u && this.scanner.tokenType !== l && (this.parseAtrulePrelude ? 'AtrulePrelude' === (k = this.parseWithFallback(this.AtrulePrelude.bind(this, t), o)).type && null === k.children.head && (k = null) : k = o.call(this, this.scanner.tokenIndex), this.scanner.skipSC()), this.scanner.tokenType) {
      case l:
        this.scanner.next();
        break;
      case u:
        p = this.atrule.hasOwnProperty(n) && 'function' == typeof this.atrule[n].block ? this.atrule[n].block.call(this) : this.Block(h.call(this));
    }
    return {
      type: 'Atrule',
      loc: this.getLocation(c, this.scanner.tokenStart),
      name: t,
      prelude: k,
      block: p
    };
  },
  generate: function (t) {
    this.chunk('@'), this.chunk(t.name), null !== t.prelude && (this.chunk(' '), this.node(t.prelude)), t.block ? this.node(t.block) : this.chunk(';');
  },
  walkContext: 'atrule'
};

}
