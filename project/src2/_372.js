/*!
 * module 372
 * deps: []
 */
export default function __module_372__(g,r,i,a,m,e,d) {
m.exports = function () {
  for (var o = arguments.length, n = new Array(o), s = 0; s < o; s++) n[s] = arguments[s];
  if (1 === n.length && n[0] instanceof Error) {
    var t = n[0];
    console.error('Error: "' + t.message + '".  Stack:\n' + t.stack);
  } else console.error.apply(console, n);
};

}
