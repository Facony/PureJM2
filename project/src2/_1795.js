/*!
 * module 1795
 * deps: []
 */
export default function __module_1795__(g,r,i,a,m,e,d) {
m.exports = {
  name: 'Selector',
  structure: {
    children: [['TypeSelector', 'IdSelector', 'ClassSelector', 'AttributeSelector', 'PseudoClassSelector', 'PseudoElementSelector', 'Combinator', 'WhiteSpace']]
  },
  parse: function () {
    var t = this.readSequence(this.scope.Selector);
    return null === this.getFirstListNode(t) && this.error('Selector is expected'), {
      type: 'Selector',
      loc: this.getLocationFromList(t),
      children: t
    };
  },
  generate: function (t) {
    this.children(t);
  }
};

}
