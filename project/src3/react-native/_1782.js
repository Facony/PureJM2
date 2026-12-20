/*!
 * module 1782
 * deps: [1727]
 */
export default function __module_1782__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE.Hash;
m.exports = {
  name: 'IdSelector',
  structure: {
    name: String
  },
  parse: function () {
    var n = this.scanner.tokenStart;
    return this.eat(t), {
      type: 'IdSelector',
      loc: this.getLocation(n, this.scanner.tokenStart),
      name: this.scanner.substrToCursor(n + 1)
    };
  },
  generate: function (t) {
    this.chunk('#'), this.chunk(t.name);
  }
};

}
