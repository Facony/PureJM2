/*!
 * module 1775
 * deps: [1727]
 */
export default function __module_1775__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE.Comment;
m.exports = {
  name: 'Comment',
  structure: {
    value: String
  },
  parse: function () {
    var n = this.scanner.tokenStart,
      s = this.scanner.tokenEnd;
    return this.eat(t), s - n + 2 >= 2 && 42 === this.scanner.source.charCodeAt(s - 2) && 47 === this.scanner.source.charCodeAt(s - 1) && (s -= 2), {
      type: 'Comment',
      loc: this.getLocation(n, this.scanner.tokenStart),
      value: this.scanner.source.substring(n + 2, s)
    };
  },
  generate: function (t) {
    this.chunk('/*'), this.chunk(t.value), this.chunk('*/');
  }
};

}
