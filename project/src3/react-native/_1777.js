/*!
 * module 1777
 * deps: [1727,1766]
 */
export default function __module_1777__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE,
  n = r(d[1]).mode,
  c = t.WhiteSpace,
  s = t.Comment,
  o = t.Semicolon;
function h(t) {
  return this.Raw(t, n.semicolonIncluded, !0);
}
m.exports = {
  name: 'DeclarationList',
  structure: {
    children: [['Declaration']]
  },
  parse: function () {
    for (var t = this.createList(); !this.scanner.eof;) switch (this.scanner.tokenType) {
      case c:
      case s:
      case o:
        this.scanner.next();
        break;
      default:
        t.push(this.parseWithFallback(this.Declaration, h));
    }
    return {
      type: 'DeclarationList',
      loc: this.getLocationFromList(t),
      children: t
    };
  },
  generate: function (t) {
    this.children(t, function (t) {
      'Declaration' === t.type && this.chunk(';');
    });
  }
};

}
