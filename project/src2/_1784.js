/*!
 * module 1784
 * deps: [1727]
 */
export default function __module_1784__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE,
  n = t.WhiteSpace,
  s = t.Comment,
  c = t.Ident,
  h = t.LeftParenthesis;
m.exports = {
  name: 'MediaQuery',
  structure: {
    children: [['Identifier', 'MediaFeature', 'WhiteSpace']]
  },
  parse: function () {
    this.scanner.skipSC();
    var t = this.createList(),
      u = null,
      o = null;
    e: for (; !this.scanner.eof;) {
      switch (this.scanner.tokenType) {
        case s:
          this.scanner.next();
          continue;
        case n:
          o = this.WhiteSpace();
          continue;
        case c:
          u = this.Identifier();
          break;
        case h:
          u = this.MediaFeature();
          break;
        default:
          break e;
      }
      null !== o && (t.push(o), o = null), t.push(u);
    }
    return null === u && this.error('Identifier or parenthesis is expected'), {
      type: 'MediaQuery',
      loc: this.getLocationFromList(t),
      children: t
    };
  },
  generate: function (t) {
    this.children(t);
  }
};

}
