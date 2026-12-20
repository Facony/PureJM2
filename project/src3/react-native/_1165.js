/*!
 * module 1165
 * deps: []
 */
export default function __module_1165__(g,r,i,a,m,e,d) {
var t = function (t) {
    return (t < 10 ? '0' : '') + t;
  },
  n = 'function' == typeof Date.prototype.toISOString ? function (t) {
    return t.toISOString();
  } : function (n) {
    return n.getUTCFullYear() + '-' + t(n.getUTCMonth() + 1) + '-' + t(n.getUTCDate()) + 'T' + t(n.getUTCHours()) + ':' + t(n.getUTCMinutes()) + ':' + t(n.getUTCSeconds()) + '.' + (n.getUTCMilliseconds() / 1e3).toFixed(3).slice(2, 5) + 'Z';
  };
m.exports = n;

}
