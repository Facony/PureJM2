/*!
 * module 1780
 * deps: [1727]
 */
export default function __module_1780__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE.Hash;
m.exports = {
  name: 'Hash',
  structure: {
    value: String
  },
  parse: function () {
    var n = this.scanner.tokenStart;
    return this.eat(t), {
      type: 'Hash',
      loc: this.getLocation(n, this.scanner.tokenStart),
      value: this.scanner.substrToCursor(n + 1)
    };
  },
  generate: function (t) {
    this.chunk('#'), this.chunk(t.value);
  }
};

}
