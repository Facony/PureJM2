/*!
 * module 1783
 * deps: [1727]
 */
export default function __module_1783__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE,
  n = t.Ident,
  s = t.Number,
  h = t.Dimension,
  o = t.LeftParenthesis,
  u = t.RightParenthesis,
  c = t.Colon,
  k = t.Delim;
m.exports = {
  name: 'MediaFeature',
  structure: {
    name: String,
    value: ['Identifier', 'Number', 'Dimension', 'Ratio', null]
  },
  parse: function () {
    var t,
      l = this.scanner.tokenStart,
      p = null;
    if (this.eat(o), this.scanner.skipSC(), t = this.consume(n), this.scanner.skipSC(), this.scanner.tokenType !== u) {
      switch (this.eat(c), this.scanner.skipSC(), this.scanner.tokenType) {
        case s:
          p = this.lookupNonWSType(1) === k ? this.Ratio() : this.Number();
          break;
        case h:
          p = this.Dimension();
          break;
        case n:
          p = this.Identifier();
          break;
        default:
          this.error('Number, dimension, ratio or identifier is expected');
      }
      this.scanner.skipSC();
    }
    return this.eat(u), {
      type: 'MediaFeature',
      loc: this.getLocation(l, this.scanner.tokenStart),
      name: t,
      value: p
    };
  },
  generate: function (t) {
    this.chunk('('), this.chunk(t.name), null !== t.value && (this.chunk(':'), this.node(t.value)), this.chunk(')');
  }
};

}
