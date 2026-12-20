/*!
 * module 1788
 * deps: []
 */
export default function __module_1788__(g,r,i,a,m,e,d) {
m.exports = {
  name: 'Operator',
  structure: {
    value: String
  },
  parse: function () {
    var t = this.scanner.tokenStart;
    return this.scanner.next(), {
      type: 'Operator',
      loc: this.getLocation(t, this.scanner.tokenStart),
      value: this.scanner.substrToCursor(t)
    };
  },
  generate: function (t) {
    this.chunk(t.value);
  }
};

}
