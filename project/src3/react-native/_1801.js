/*!
 * module 1801
 * deps: [1727]
 */
export default function __module_1801__(g,r,i,a,m,e,d) {
var t = r(d[0]).isWhiteSpace,
  n = r(d[0]).cmpStr,
  s = r(d[0]).TYPE,
  c = s.Function,
  h = s.Url,
  o = s.RightParenthesis;
m.exports = {
  name: 'Url',
  structure: {
    value: ['String', 'Raw']
  },
  parse: function () {
    var s,
      u = this.scanner.tokenStart;
    switch (this.scanner.tokenType) {
      case h:
        for (var l = u + 4, k = this.scanner.tokenEnd - 1; l < k && t(this.scanner.source.charCodeAt(l));) l++;
        for (; l < k && t(this.scanner.source.charCodeAt(k - 1));) k--;
        s = {
          type: 'Raw',
          loc: this.getLocation(l, k),
          value: this.scanner.source.substring(l, k)
        }, this.eat(h);
        break;
      case c:
        n(this.scanner.source, this.scanner.tokenStart, this.scanner.tokenEnd, 'url(') || this.error('Function name must be `url`'), this.eat(c), this.scanner.skipSC(), s = this.String(), this.scanner.skipSC(), this.eat(o);
        break;
      default:
        this.error('Url or Function is expected');
    }
    return {
      type: 'Url',
      loc: this.getLocation(u, this.scanner.tokenStart),
      value: s
    };
  },
  generate: function (t) {
    this.chunk('url'), this.chunk('('), this.node(t.value), this.chunk(')');
  }
};

}
