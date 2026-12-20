/*!
 * module 1149
 * deps: []
 */
export default function __module_1149__(g,r,i,a,m,e,d) {
m.exports = function (n, t) {
  return function () {
    var u = this;
    return n.apply(u, arguments).then(function (n) {
      return t.call(u, n);
    });
  };
};

}
