/*!
 * module 1811
 * deps: [1727,1766]
 */
export default function __module_1811__(g,r,i,a,m,e,d) {
var n = r(d[0]).TYPE,
  t = r(d[1]).mode,
  s = n.Comma,
  h = n.WhiteSpace;
m.exports = function () {
  var n = this.createList();
  if (this.scanner.skipSC(), n.push(this.Identifier()), this.scanner.skipSC(), this.scanner.tokenType === s) {
    n.push(this.Operator());
    var o = this.scanner.tokenIndex,
      p = this.parseCustomProperty ? this.Value(null) : this.Raw(this.scanner.tokenIndex, t.exclamationMarkOrSemicolon, !1);
    if ('Value' === p.type && p.children.isEmpty()) for (var c = o - this.scanner.tokenIndex; c <= 0; c++) if (this.scanner.lookupType(c) === h) {
      p.children.appendData({
        type: 'WhiteSpace',
        loc: null,
        value: ' '
      });
      break;
    }
    n.push(p);
  }
  return n;
};

}
