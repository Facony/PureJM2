/*!
 * module 1772
 * deps: [1727]
 */
export default function __module_1772__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE.CDO;
m.exports = {
  name: 'CDO',
  structure: [],
  parse: function () {
    var n = this.scanner.tokenStart;
    return this.eat(t), {
      type: 'CDO',
      loc: this.getLocation(n, this.scanner.tokenStart)
    };
  },
  generate: function () {
    this.chunk('\x3c!--');
  }
};

}
