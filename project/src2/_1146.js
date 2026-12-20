/*!
 * module 1146
 * deps: [1134,927,1099]
 */
export default function __module_1146__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  o = r(d[1]),
  n = r(d[2]);
m.exports = function () {
  if (0 === arguments.length) throw new Error('composeK requires at least one argument');
  var p = Array.prototype.slice.call(arguments),
    l = p.pop();
  return o(o.apply(this, n(t, p)), l);
};

}
