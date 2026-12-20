/*!
 * module 1405
 * deps: [1406,1408,1409]
 */
export default function __module_1405__(g,r,i,a,m,e,d) {
m.exports = function (s, c, l) {
  var u, h, f;
  (l.useNamedReferences || l.useShortestReferences) && (u = o(s, c, l.omitOptionalSemicolons, l.attribute));
  !l.useShortestReferences && u || (h = t(s, c, l.omitOptionalSemicolons), l.useShortestReferences && (f = n(s, c, l.omitOptionalSemicolons)).length < h.length && (h = f));
  return u && (!l.useShortestReferences || u.length < h.length) ? u : h;
};
var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]);

}
