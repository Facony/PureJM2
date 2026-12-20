/*!
 * module 1794
 * deps: [1727,1766]
 */
export default function __module_1794__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE,
  n = r(d[1]).mode,
  s = t.LeftCurlyBracket;
function o(t) {
  return this.Raw(t, n.leftCurlyBracket, !0);
}
function c() {
  var t = this.SelectorList();
  return 'Raw' !== t.type && !1 === this.scanner.eof && this.scanner.tokenType !== s && this.error(), t;
}
m.exports = {
  name: 'Rule',
  structure: {
    prelude: ['SelectorList', 'Raw'],
    block: ['Block']
  },
  parse: function () {
    var t,
      n,
      s = this.scanner.tokenIndex,
      l = this.scanner.tokenStart;
    return t = this.parseRulePrelude ? this.parseWithFallback(c, o) : o.call(this, s), n = this.Block(!0), {
      type: 'Rule',
      loc: this.getLocation(l, this.scanner.tokenStart),
      prelude: t,
      block: n
    };
  },
  generate: function (t) {
    this.node(t.prelude), this.node(t.block);
  },
  walkContext: 'rule'
};

}
