/*!
 * module 1786
 * deps: []
 */
export default function __module_1786__(g,r,i,a,m,e,d) {
m.exports = {
  name: 'Nth',
  structure: {
    nth: ['AnPlusB', 'Identifier'],
    selector: ['SelectorList', null]
  },
  parse: function (t) {
    this.scanner.skipSC();
    var n,
      s = this.scanner.tokenStart,
      o = s,
      h = null;
    return n = this.scanner.lookupValue(0, 'odd') || this.scanner.lookupValue(0, 'even') ? this.Identifier() : this.AnPlusB(), this.scanner.skipSC(), t && this.scanner.lookupValue(0, 'of') ? (this.scanner.next(), h = this.SelectorList(), this.needPositions && (o = this.getLastListNode(h.children).loc.end.offset)) : this.needPositions && (o = n.loc.end.offset), {
      type: 'Nth',
      loc: this.getLocation(s, o),
      nth: n,
      selector: h
    };
  },
  generate: function (t) {
    this.node(t.nth), null !== t.selector && (this.chunk(' of '), this.node(t.selector));
  }
};

}
