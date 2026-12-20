/*!
 * module 1799
 * deps: [1727]
 */
export default function __module_1799__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE.Ident,
  n = 42;
function s() {
  this.scanner.tokenType !== t && !1 === this.scanner.isDelim(n) && this.error('Identifier or asterisk is expected'), this.scanner.next();
}
m.exports = {
  name: 'TypeSelector',
  structure: {
    name: String
  },
  parse: function () {
    var t = this.scanner.tokenStart;
    return this.scanner.isDelim(124) ? (this.scanner.next(), s.call(this)) : (s.call(this), this.scanner.isDelim(124) && (this.scanner.next(), s.call(this))), {
      type: 'TypeSelector',
      loc: this.getLocation(t, this.scanner.tokenStart),
      name: this.scanner.substrToCursor(t)
    };
  },
  generate: function (t) {
    this.chunk(t.name);
  }
};

}
