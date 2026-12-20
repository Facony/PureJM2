/*!
 * module 1308
 * deps: [1146,943]
 */
export default function __module_1308__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]);
m.exports = function () {
  if (0 === arguments.length) throw new Error('pipeK requires at least one argument');
  return t.apply(this, n(arguments));
};

}
