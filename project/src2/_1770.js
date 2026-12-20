/*!
 * module 1770
 * deps: [1727]
 */
export default function __module_1770__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE,
  n = t.LeftSquareBracket,
  c = t.RightSquareBracket;
m.exports = {
  name: 'Brackets',
  structure: {
    children: [[]]
  },
  parse: function (t, s) {
    var h,
      o = this.scanner.tokenStart;
    return this.eat(n), h = t.call(this, s), this.scanner.eof || this.eat(c), {
      type: 'Brackets',
      loc: this.getLocation(o, this.scanner.tokenStart),
      children: h
    };
  },
  generate: function (t) {
    this.chunk('['), this.children(t), this.chunk(']');
  }
};

}
