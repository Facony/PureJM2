/*!
 * module 1785
 * deps: [1727]
 */
export default function __module_1785__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE.Comma;
m.exports = {
  name: 'MediaQueryList',
  structure: {
    children: [['MediaQuery']]
  },
  parse: function (n) {
    var s = this.createList();
    for (this.scanner.skipSC(); !this.scanner.eof && (s.push(this.MediaQuery(n)), this.scanner.tokenType === t);) this.scanner.next();
    return {
      type: 'MediaQueryList',
      loc: this.getLocationFromList(s),
      children: s
    };
  },
  generate: function (t) {
    this.children(t, function () {
      this.chunk(',');
    });
  }
};

}
