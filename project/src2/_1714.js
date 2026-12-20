/*!
 * module 1714
 * deps: [1715,1716,1718,1722,1741,1727,1742,1745,1753,1754,1755,1725,1756]
 */
export default function __module_1714__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  o = r(d[2]),
  f = r(d[3]),
  u = r(d[4]),
  c = r(d[5]),
  l = r(d[6]),
  s = r(d[7]),
  p = r(d[8]),
  y = r(d[9]),
  x = r(d[10]),
  P = r(d[11]),
  k = r(d[12]);
function b(j) {
  var v = l(j),
    w = y(j),
    L = s(j),
    O = p(w),
    S = {
      List: n,
      SyntaxError: t,
      TokenStream: o,
      Lexer: f,
      vendorPrefix: P.vendorPrefix,
      keyword: P.keyword,
      property: P.property,
      isCustomProperty: P.isCustomProperty,
      definitionSyntax: u,
      lexer: null,
      createLexer: function (n) {
        return new f(n, S, S.lexer.structure);
      },
      tokenize: c,
      parse: v,
      walk: w,
      generate: L,
      find: w.find,
      findLast: w.findLast,
      findAll: w.findAll,
      clone: x,
      fromPlainObject: O.fromPlainObject,
      toPlainObject: O.toPlainObject,
      createSyntax: function (n) {
        return b(k({}, n));
      },
      fork: function (n) {
        var t = k({}, j);
        return b('function' == typeof n ? n(t, Object.assign) : k(t, n));
      }
    };
  return S.lexer = new f({
    generic: !0,
    types: j.types,
    atrules: j.atrules,
    properties: j.properties,
    node: j.node
  }, S), S;
}
e.create = function (n) {
  return b(k({}, n));
};

}
