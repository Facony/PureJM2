/*!
 * module 1312
 * deps: [933,1087]
 */
export default function __module_1312__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  l = t(function (t, l) {
    return n(l.length, function () {
      for (var n = [], c = 0; c < l.length;) n.push(l[c].call(this, arguments[c])), c += 1;
      return t.apply(this, n.concat(Array.prototype.slice.call(arguments, l.length)));
    });
  });
m.exports = l;

}
