/*!
 * module 928
 * deps: [929,930,931,940]
 */
export default function __module_928__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  o = r(d[2]),
  u = r(d[3]);
m.exports = function () {
  if (0 === arguments.length) throw new Error('pipe requires at least one argument');
  return n(arguments[0].length, o(t, arguments[0], u(arguments)));
};

}
