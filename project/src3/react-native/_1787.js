/*!
 * module 1787
 * deps: [1727]
 */
export default function __module_1787__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE.Number;
m.exports = {
  name: 'Number',
  structure: {
    value: String
  },
  parse: function () {
    return {
      type: 'Number',
      loc: this.getLocation(this.scanner.tokenStart, this.scanner.tokenEnd),
      value: this.consume(t)
    };
  },
  generate: function (t) {
    this.chunk(t.value);
  }
};

}
