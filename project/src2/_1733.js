/*!
 * module 1733
 * deps: [1717]
 */
export default function __module_1733__(g,r,i,a,m,e,d) {
var n = r(d[0]);
m.exports = function (t, s, o) {
  var f = n('SyntaxError', t);
  return f.input = s, f.offset = o, f.rawMessage = t, f.message = f.rawMessage + "\n  " + f.input + "\n--" + new Array((f.offset || f.input.length) + 1).join('-') + '^', f;
};

}
