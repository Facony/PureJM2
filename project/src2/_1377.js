/*!
 * module 1377
 * deps: [1087,924]
 */
export default function __module_1377__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1])(function (t) {
    return n(t.length, function () {
      var n = arguments;
      return function () {
        return t.apply(this, n);
      };
    });
  });
m.exports = t;

}
