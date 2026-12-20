/*!
 * module 122
 * deps: [120]
 */
export default function __module_122__(g,r,i,a,m,e,d) {
var n = r(d[0]);
m.exports = n, n.prototype.finally = function (t) {
  return this.then(function (o) {
    return n.resolve(t()).then(function () {
      return o;
    });
  }, function (o) {
    return n.resolve(t()).then(function () {
      throw o;
    });
  });
};

}
