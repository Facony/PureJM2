/*!
 * module 1744
 * deps: [1727]
 */
export default function __module_1744__(g,r,i,a,m,e,d) {
var n = r(d[0]).TYPE,
  t = n.WhiteSpace,
  s = n.Comment;
m.exports = function (n) {
  var c = this.createList(),
    o = null,
    h = {
      recognizer: n,
      space: null,
      ignoreWS: !1,
      ignoreWSAfter: !1
    };
  for (this.scanner.skipSC(); !this.scanner.eof;) {
    switch (this.scanner.tokenType) {
      case s:
        this.scanner.next();
        continue;
      case t:
        h.ignoreWS ? this.scanner.next() : h.space = this.WhiteSpace();
        continue;
    }
    if (void 0 === (o = n.getNode.call(this, h))) break;
    null !== h.space && (c.push(h.space), h.space = null), c.push(o), h.ignoreWSAfter ? (h.ignoreWSAfter = !1, h.ignoreWS = !0) : h.ignoreWS = !1;
  }
  return c;
};
}
