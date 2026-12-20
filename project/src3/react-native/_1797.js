/*!
 * module 1797
 * deps: [1727]
 */
export default function __module_1797__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE.String;
m.exports = {
  name: 'String',
  structure: {
    value: String
  },
  parse: function () {
    return {
      type: 'String',
      loc: this.getLocation(this.scanner.tokenStart, this.scanner.tokenEnd),
      value: this.consume(t)
    };
  },
  generate: function (t) {
    this.chunk(t.value);
  }
};

}
