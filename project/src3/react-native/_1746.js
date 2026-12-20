/*!
 * module 1746
 * deps: [1747]
 */
export default function __module_1746__(g,r,i,a,m,e,d) {
var n = r(d[0]).SourceMapGenerator,
  l = {
    Atrule: !0,
    Selector: !0,
    Declaration: !0
  };
m.exports = function (o) {
  var c = new n(),
    t = 1,
    u = 0,
    p = {
      line: 1,
      column: 0
    },
    s = {
      line: 0,
      column: 0
    },
    f = !1,
    h = {
      line: 1,
      column: 0
    },
    v = {
      generated: h
    },
    y = o.node;
  o.node = function (n) {
    if (n.loc && n.loc.start && l.hasOwnProperty(n.type)) {
      var o = n.loc.start.line,
        M = n.loc.start.column - 1;
      0 === o && 0 === M || (s.line = o, s.column = M, p.line = t, p.column = u, f && (f = !1, 1 === 1 && 0 === 0 || c.addMapping(v)), f = !0, c.addMapping({
        source: n.loc.source,
        original: s,
        generated: p
      }));
    }
    y.call(this, n), f && l.hasOwnProperty(n.type) && (h.line = t, h.column = u);
  };
  var M = o.chunk;
  o.chunk = function (n) {
    for (var l = 0; l < n.length; l++) 10 === n.charCodeAt(l) ? (t++, u = 0) : u++;
    M(n);
  };
  var w = o.result;
  return o.result = function () {
    return f && c.addMapping(v), {
      css: w(),
      map: c
    };
  }, o;
};

}
