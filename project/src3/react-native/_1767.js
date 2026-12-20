/*!
 * module 1767
 * deps: [1727]
 */
export default function __module_1767__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE,
  n = t.Semicolon,
  s = t.LeftCurlyBracket;
m.exports = {
  name: 'AtrulePrelude',
  structure: {
    children: [[]]
  },
  parse: function (t) {
    var l = null;
    return null !== t && (t = t.toLowerCase()), this.scanner.skipSC(), l = this.atrule.hasOwnProperty(t) && 'function' == typeof this.atrule[t].prelude ? this.atrule[t].prelude.call(this) : this.readSequence(this.scope.AtrulePrelude), this.scanner.skipSC(), !0 !== this.scanner.eof && this.scanner.tokenType !== s && this.scanner.tokenType !== n && this.error('Semicolon or block is expected'), null === l && (l = this.createList()), {
      type: 'AtrulePrelude',
      loc: this.getLocationFromList(l),
      children: l
    };
  },
  generate: function (t) {
    this.children(t);
  },
  walkContext: 'atrulePrelude'
};

}
