/*!
 * module 1147
 * deps: [1148,943]
 */
export default function __module_1147__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]);
m.exports = function () {
  if (0 === arguments.length) throw new Error('composeP requires at least one argument');
  return t.apply(this, n(arguments));
};

}
