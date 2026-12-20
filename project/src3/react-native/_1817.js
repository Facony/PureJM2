/*!
 * module 1817
 * deps: [1727]
 */
export default function __module_1817__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE,
  n = t.WhiteSpace,
  s = t.Comment,
  c = t.Ident,
  o = t.Function,
  h = t.Colon,
  u = t.LeftParenthesis;
function l() {
  return this.createSingleNodeList(this.Raw(this.scanner.tokenIndex, null, !1));
}
function p() {
  return this.scanner.skipSC(), this.scanner.tokenType === c && this.lookupNonWSType(1) === h ? this.createSingleNodeList(this.Declaration()) : k.call(this);
}
function k() {
  var t,
    h = this.createList(),
    k = null;
  this.scanner.skipSC();
  e: for (; !this.scanner.eof;) {
    switch (this.scanner.tokenType) {
      case n:
        k = this.WhiteSpace();
        continue;
      case s:
        this.scanner.next();
        continue;
      case o:
        t = this.Function(l, this.scope.AtrulePrelude);
        break;
      case c:
        t = this.Identifier();
        break;
      case u:
        t = this.Parentheses(p, this.scope.AtrulePrelude);
        break;
      default:
        break e;
    }
    null !== k && (h.push(k), k = null), h.push(t);
  }
  return h;
}
m.exports = {
  parse: {
    prelude: function () {
      var t = k.call(this);
      return null === this.getFirstListNode(t) && this.error('Condition is expected'), t;
    },
    block: function () {
      return this.Block(!1);
    }
  }
};

}
