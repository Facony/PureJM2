/*!
 * module 1791
 * deps: [1727]
 */
export default function __module_1791__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE,
  n = t.Ident,
  s = t.Function,
  h = t.Colon,
  c = t.RightParenthesis;
m.exports = {
  name: 'PseudoClassSelector',
  structure: {
    name: String,
    children: [['Raw'], null]
  },
  parse: function () {
    var t,
      o,
      u = this.scanner.tokenStart,
      l = null;
    return this.eat(h), this.scanner.tokenType === s ? (o = (t = this.consumeFunctionName()).toLowerCase(), this.pseudo.hasOwnProperty(o) ? (this.scanner.skipSC(), l = this.pseudo[o].call(this), this.scanner.skipSC()) : (l = this.createList()).push(this.Raw(this.scanner.tokenIndex, null, !1)), this.eat(c)) : t = this.consume(n), {
      type: 'PseudoClassSelector',
      loc: this.getLocation(u, this.scanner.tokenStart),
      name: t,
      children: l
    };
  },
  generate: function (t) {
    this.chunk(':'), this.chunk(t.name), null !== t.children && (this.chunk('('), this.children(t), this.chunk(')'));
  },
  walkContext: 'function'
};

}
