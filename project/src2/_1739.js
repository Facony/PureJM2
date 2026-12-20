/*!
 * module 1739
 * deps: [1715]
 */
export default function __module_1739__(g,r,i,a,m,e,d) {
var n = r(d[0]);
function t(n) {
  return 'node' in n ? n.node : t(n.match[0]);
}
function c(n) {
  return 'node' in n ? n.node : c(n.match[n.match.length - 1]);
}
m.exports = {
  matchFragments: function (o, u, h, f, l) {
    var s = [];
    return null !== h.matched && function h(y) {
      if (null !== y.syntax && y.syntax.type === f && y.syntax.name === l) {
        var p = t(y),
          x = c(y);
        o.syntax.walk(u, function (t, c, o) {
          if (t === p) {
            var u = new n();
            do {
              if (u.appendData(c.data), c.data === x) break;
              c = c.next;
            } while (null !== c);
            s.push({
              parent: o,
              nodes: u
            });
          }
        });
      }
      Array.isArray(y.match) && y.match.forEach(h);
    }(h.matched), s;
  }
};

}
