/*!
 * module 1808
 * deps: [1727]
 */
export default function __module_1808__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE,
  s = t.Delim,
  c = t.Ident,
  n = t.Dimension,
  o = t.Percentage,
  h = t.Number,
  u = t.Hash,
  l = t.Colon,
  S = t.LeftSquareBracket,
  p = 35,
  k = 42,
  C = 43,
  b = 47,
  f = 46,
  P = 62,
  T = 124,
  y = 126;
m.exports = {
  getNode: function (t) {
    switch (this.scanner.tokenType) {
      case S:
        return this.AttributeSelector();
      case u:
        return this.IdSelector();
      case l:
        return this.scanner.lookupType(1) === l ? this.PseudoElementSelector() : this.PseudoClassSelector();
      case c:
        return this.TypeSelector();
      case h:
      case o:
        return this.Percentage();
      case n:
        this.scanner.source.charCodeAt(this.scanner.tokenStart) === f && this.error('Identifier is expected', this.scanner.tokenStart + 1);
        break;
      case s:
        switch (this.scanner.source.charCodeAt(this.scanner.tokenStart)) {
          case C:
          case P:
          case y:
            return t.space = null, t.ignoreWSAfter = !0, this.Combinator();
          case b:
            return this.Combinator();
          case f:
            return this.ClassSelector();
          case k:
          case T:
            return this.TypeSelector();
          case p:
            return this.IdSelector();
        }
    }
  }
};

}
