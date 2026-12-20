/*!
 * module 1771
 * deps: [1727]
 */
export default function __module_1771__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE.CDC;
m.exports = {
  name: 'CDC',
  structure: [],
  parse: function () {
    var n = this.scanner.tokenStart;
    return this.eat(t), {
      type: 'CDC',
      loc: this.getLocation(n, this.scanner.tokenStart)
    };
  },
  generate: function () {
    this.chunk('--\x3e');
  }
};

}
