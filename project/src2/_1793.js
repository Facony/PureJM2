/*!
 * module 1793
 * deps: [1727]
 */
export default function __module_1793__(g,r,i,a,m,e,d) {
var t = r(d[0]).isDigit,
  n = r(d[0]).TYPE,
  s = n.Number,
  h = n.Delim,
  o = 46;
function c() {
  this.scanner.skipWS();
  for (var n = this.consume(s), h = 0; h < n.length; h++) {
    var c = n.charCodeAt(h);
    t(c) || c === o || this.error('Unsigned number is expected', this.scanner.tokenStart - n.length + h);
  }
  return 0 === Number(n) && this.error('Zero number is not allowed', this.scanner.tokenStart - n.length), n;
}
m.exports = {
  name: 'Ratio',
  structure: {
    left: String,
    right: String
  },
  parse: function () {
    var t,
      n = this.scanner.tokenStart,
      s = c.call(this);
    return this.scanner.skipWS(), this.scanner.isDelim(47) || this.error('Solidus is expected'), this.eat(h), t = c.call(this), {
      type: 'Ratio',
      loc: this.getLocation(n, this.scanner.tokenStart),
      left: s,
      right: t
    };
  },
  generate: function (t) {
    this.chunk(t.left), this.chunk('/'), this.chunk(t.right);
  }
};

}
