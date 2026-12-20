/*!
 * module 1404
 * deps: []
 */
export default function __module_1404__(g,r,i,a,m,e,d) {
function t(t) {
  for (var u = [], n = -1; ++n < t.length;) u.push(t[n].replace(/[|\\{}()[\]^$+*?.]/g, '\\$&'));
  return new RegExp('(?:' + u.join('|') + ')', 'g');
}
m.exports = function (u, n) {
  if (u = u.replace(n.subset ? t(n.subset) : /["&'<>`]/g, c), n.subset || n.escapeOnly) return u;
  return u.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, function (t, u, c) {
    return n.format(1024 * (t.charCodeAt(0) - 55296) + t.charCodeAt(1) - 56320 + 65536, c.charCodeAt(u + 2), n);
  }).replace(/[\x01-\t\v\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g, c);
  function c(t, u, c) {
    return n.format(t.charCodeAt(0), c.charCodeAt(u + 1), n);
  }
};

}
