/*!
 * module 628
 * deps: [629,631]
 */
export default function __module_628__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  o = r(d[1]),
  t = {};
function c(n) {
  var o = function (o) {
    return void 0 === o || null === o ? o : (arguments.length > 1 && (o = Array.prototype.slice.call(arguments)), n(o));
  };
  return 'conversion' in n && (o.conversion = n.conversion), o;
}
function l(n) {
  var o = function (o) {
    if (void 0 === o || null === o) return o;
    arguments.length > 1 && (o = Array.prototype.slice.call(arguments));
    var t = n(o);
    if ('object' == typeof t) for (var c = t.length, l = 0; l < c; l++) t[l] = Math.round(t[l]);
    return t;
  };
  return 'conversion' in n && (o.conversion = n.conversion), o;
}
Object.keys(n).forEach(function (u) {
  t[u] = {}, Object.defineProperty(t[u], 'channels', {
    value: n[u].channels
  }), Object.defineProperty(t[u], 'labels', {
    value: n[u].labels
  });
  var v = o(u);
  Object.keys(v).forEach(function (n) {
    var o = v[n];
    t[u][n] = l(o), t[u][n].raw = c(o);
  });
}), m.exports = t;
}
