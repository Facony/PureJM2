/*!
 * module 1773
 * deps: [1727]
 */
export default function __module_1773__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE.Ident;
m.exports = {
  name: 'ClassSelector',
  structure: {
    name: String
  },
  parse: function () {
    return this.scanner.isDelim(46) || this.error('Full stop is expected'), this.scanner.next(), {
      type: 'ClassSelector',
      loc: this.getLocation(this.scanner.tokenStart - 1, this.scanner.tokenEnd),
      name: this.consume(t)
    };
  },
  generate: function (t) {
    this.chunk('.'), this.chunk(t.name);
  }
};

}
