/*!
 * module 1814
 * deps: [1727]
 */
export default function __module_1814__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE,
  s = t.String,
  n = t.Ident,
  h = t.Url,
  p = t.Function,
  u = t.LeftParenthesis;
m.exports = {
  parse: {
    prelude: function () {
      var t = this.createList();
      switch (this.scanner.skipSC(), this.scanner.tokenType) {
        case s:
          t.push(this.String());
          break;
        case h:
        case p:
          t.push(this.Url());
          break;
        default:
          this.error('String or url() is expected');
      }
      return this.lookupNonWSType(0) !== n && this.lookupNonWSType(0) !== u || (t.push(this.WhiteSpace()), t.push(this.MediaQueryList())), t;
    },
    block: null
  }
};

}
