/*!
 * module 941
 * deps: [936]
 */
export default function __module_941__(g,r,i,a,m,e,d) {
var t = r(d[0]);
m.exports = function (n, o) {
  return function () {
    var p = arguments.length;
    if (0 === p) return o();
    var u = arguments[p - 1];
    return t(u) || 'function' != typeof u[n] ? o.apply(this, arguments) : u[n].apply(u, Array.prototype.slice.call(arguments, 0, p - 1));
  };
};

}
