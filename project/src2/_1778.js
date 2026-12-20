/*!
 * module 1778
 * deps: [1720,1727]
 */
export default function __module_1778__(g,r,i,a,m,e,d) {
var n = r(d[0]).consumeNumber,
  t = r(d[1]).TYPE.Dimension;
m.exports = {
  name: 'Dimension',
  structure: {
    value: String,
    unit: String
  },
  parse: function () {
    var s = this.scanner.tokenStart,
      u = n(this.scanner.source, s);
    return this.eat(t), {
      type: 'Dimension',
      loc: this.getLocation(s, this.scanner.tokenStart),
      value: this.scanner.source.substring(s, u),
      unit: this.scanner.source.substring(u, this.scanner.tokenStart)
    };
  },
  generate: function (n) {
    this.chunk(n.value), this.chunk(n.unit);
  }
};

}
