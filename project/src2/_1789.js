/*!
 * module 1789
 * deps: [1727]
 */
export default function __module_1789__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE,
  n = t.LeftParenthesis,
  s = t.RightParenthesis;
m.exports = {
  name: 'Parentheses',
  structure: {
    children: [[]]
  },
  parse: function (t, h) {
    var c,
      o = this.scanner.tokenStart;
    return this.eat(n), c = t.call(this, h), this.scanner.eof || this.eat(s), {
      type: 'Parentheses',
      loc: this.getLocation(o, this.scanner.tokenStart),
      children: c
    };
  },
  generate: function (t) {
    this.chunk('('), this.children(t), this.chunk(')');
  }
};

}
