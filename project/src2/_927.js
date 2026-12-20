/*!
 * module 927
 * deps: [928,943]
 */
export default function __module_927__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]);
m.exports = function () {
  if (0 === arguments.length) throw new Error('compose requires at least one argument');
  return t.apply(this, n(arguments));
};

}
