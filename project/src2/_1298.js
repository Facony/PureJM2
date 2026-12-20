/*!
 * module 1298
 * deps: [932]
 */
export default function __module_1298__(g,r,i,a,m,e,d) {
var n = function n(u) {
    return {
      value: u,
      map: function (t) {
        return n(t(u));
      }
    };
  },
  u = r(d[0])(function (u, t, o) {
    return u(function (u) {
      return n(t(u));
    })(o).value;
  });
m.exports = u;

}
