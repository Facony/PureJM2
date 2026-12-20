/*!
 * module 1779
 * deps: [1727]
 */
export default function __module_1779__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE.RightParenthesis;
m.exports = {
  name: 'Function',
  structure: {
    name: String,
    children: [[]]
  },
  parse: function (n, s) {
    var c,
      h = this.scanner.tokenStart,
      o = this.consumeFunctionName(),
      u = o.toLowerCase();
    return c = s.hasOwnProperty(u) ? s[u].call(this, s) : n.call(this, s), this.scanner.eof || this.eat(t), {
      type: 'Function',
      loc: this.getLocation(h, this.scanner.tokenStart),
      name: o,
      children: c
    };
  },
  generate: function (t) {
    this.chunk(t.name), this.chunk('('), this.children(t), this.chunk(')');
  },
  walkContext: 'function'
};

}
