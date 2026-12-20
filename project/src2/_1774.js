/*!
 * module 1774
 * deps: [1727]
 */
export default function __module_1774__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE.Ident;
m.exports = {
  name: 'Combinator',
  structure: {
    name: String
  },
  parse: function () {
    var n = this.scanner.tokenStart;
    switch (this.scanner.source.charCodeAt(this.scanner.tokenStart)) {
      case 62:
      case 43:
      case 126:
        this.scanner.next();
        break;
      case 47:
        this.scanner.next(), this.scanner.tokenType === t && !1 !== this.scanner.lookupValue(0, 'deep') || this.error('Identifier `deep` is expected'), this.scanner.next(), this.scanner.isDelim(47) || this.error('Solidus is expected'), this.scanner.next();
        break;
      default:
        this.error('Combinator is expected');
    }
    return {
      type: 'Combinator',
      loc: this.getLocation(n, this.scanner.tokenStart),
      name: this.scanner.substrToCursor(n)
    };
  },
  generate: function (t) {
    this.chunk(t.name);
  }
};

}
