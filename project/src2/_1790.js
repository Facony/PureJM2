/*!
 * module 1790
 * deps: [1720,1727]
 */
export default function __module_1790__(g,r,i,a,m,e,d) {
var t = r(d[0]).consumeNumber,
  n = r(d[1]).TYPE.Percentage;
m.exports = {
  name: 'Percentage',
  structure: {
    value: String
  },
  parse: function () {
    var s = this.scanner.tokenStart,
      c = t(this.scanner.source, s);
    return this.eat(n), {
      type: 'Percentage',
      loc: this.getLocation(s, this.scanner.tokenStart),
      value: this.scanner.source.substring(s, c)
    };
  },
  generate: function (t) {
    this.chunk(t.value), this.chunk('%');
  }
};

}
