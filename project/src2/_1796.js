/*!
 * module 1796
 * deps: [1727]
 */
export default function __module_1796__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE.Comma;
m.exports = {
  name: 'SelectorList',
  structure: {
    children: [['Selector', 'Raw']]
  },
  parse: function () {
    for (var n = this.createList(); !this.scanner.eof && (n.push(this.Selector()), this.scanner.tokenType === t);) this.scanner.next();
    return {
      type: 'SelectorList',
      loc: this.getLocationFromList(n),
      children: n
    };
  },
  generate: function (t) {
    this.children(t, function () {
      this.chunk(',');
    });
  },
  walkContext: 'selector'
};

}
