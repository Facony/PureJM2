/*!
 * module 1804
 * deps: [1805,1812,1818,1763]
 */
export default function __module_1804__(g,r,i,a,m,e,d) {
m.exports = {
  parseContext: {
    default: 'StyleSheet',
    stylesheet: 'StyleSheet',
    atrule: 'Atrule',
    atrulePrelude: function (t) {
      return this.AtrulePrelude(t.atrule ? String(t.atrule) : null);
    },
    mediaQueryList: 'MediaQueryList',
    mediaQuery: 'MediaQuery',
    rule: 'Rule',
    selectorList: 'SelectorList',
    selector: 'Selector',
    block: function () {
      return this.Block(!0);
    },
    declarationList: 'DeclarationList',
    declaration: 'Declaration',
    value: 'Value'
  },
  scope: r(d[0]),
  atrule: r(d[1]),
  pseudo: r(d[2]),
  node: r(d[3])
};

}
