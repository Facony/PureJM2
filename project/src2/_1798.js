/*!
 * module 1798
 * deps: [1727]
 */
export default function __module_1798__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE,
  n = t.WhiteSpace,
  s = t.Comment,
  c = t.AtKeyword,
  h = t.CDO,
  o = t.CDC;
function l(t) {
  return this.Raw(t, null, !1);
}
m.exports = {
  name: 'StyleSheet',
  structure: {
    children: [['Comment', 'CDO', 'CDC', 'Atrule', 'Rule', 'Raw']]
  },
  parse: function () {
    for (var t, u = this.scanner.tokenStart, C = this.createList(); !this.scanner.eof;) {
      switch (this.scanner.tokenType) {
        case n:
          this.scanner.next();
          continue;
        case s:
          if (33 !== this.scanner.source.charCodeAt(this.scanner.tokenStart + 2)) {
            this.scanner.next();
            continue;
          }
          t = this.Comment();
          break;
        case h:
          t = this.CDO();
          break;
        case o:
          t = this.CDC();
          break;
        case c:
          t = this.parseWithFallback(this.Atrule, l);
          break;
        default:
          t = this.parseWithFallback(this.Rule, l);
      }
      C.push(t);
    }
    return {
      type: 'StyleSheet',
      loc: this.getLocation(u, this.scanner.tokenStart),
      children: C
    };
  },
  generate: function (t) {
    this.children(t);
  },
  walkContext: 'stylesheet'
};

}
