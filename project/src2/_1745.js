/*!
 * module 1745
 * deps: [1746]
 */
export default function __module_1745__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = Object.prototype.hasOwnProperty;
function o(n, t) {
  var o = n.children,
    c = null;
  'function' != typeof t ? o.forEach(this.node, this) : o.forEach(function (n) {
    null !== c && t.call(this, c), this.node(n), c = n;
  }, this);
}
m.exports = function (c) {
  function u(n) {
    if (!t.call(f, n.type)) throw new Error('Unknown node type: ' + n.type);
    f[n.type].call(this, n);
  }
  var f = {};
  if (c.node) for (var l in c.node) f[l] = c.node[l].generate;
  return function (t, c) {
    var f = '',
      l = {
        children: o,
        node: u,
        chunk: function (n) {
          f += n;
        },
        result: function () {
          return f;
        }
      };
    return c && ('function' == typeof c.decorator && (l = c.decorator(l)), c.sourceMap && (l = n(l))), l.node(t), l.result();
  };
};

}
