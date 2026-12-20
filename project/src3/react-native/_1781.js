/*!
 * module 1781
 * deps: [1727]
 */
export default function __module_1781__(g,r,i,a,m,e,d) {
var n = r(d[0]).TYPE.Ident;
m.exports = {
  name: 'Identifier',
  structure: {
    name: String
  },
  parse: function () {
    return {
      type: 'Identifier',
      loc: this.getLocation(this.scanner.tokenStart, this.scanner.tokenEnd),
      name: this.consume(n)
    };
  },
  generate: function (n) {
    this.chunk(n.name);
  }
};

}
