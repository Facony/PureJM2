/*!
 * module 1432
 * deps: []
 */
export default function __module_1432__(g,r,i,a,m,e,d) {
var t = {
    childContextTypes: !0,
    contextTypes: !0,
    defaultProps: !0,
    displayName: !0,
    getDefaultProps: !0,
    mixins: !0,
    propTypes: !0,
    type: !0
  },
  o = {
    name: !0,
    length: !0,
    prototype: !0,
    caller: !0,
    arguments: !0,
    arity: !0
  },
  n = 'function' == typeof Object.getOwnPropertySymbols;
m.exports = function (p, s, y) {
  if ('string' != typeof s) {
    var c = Object.getOwnPropertyNames(s);
    n && (c = c.concat(Object.getOwnPropertySymbols(s)));
    for (var f = 0; f < c.length; ++f) if (!(t[c[f]] || o[c[f]] || y && y[c[f]])) try {
      p[c[f]] = s[c[f]];
    } catch (t) {}
  }
  return p;
};

}
