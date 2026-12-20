/*!
 * module 1544
 * deps: [1433]
 */
export default function __module_1544__(g,r,i,a,m,e,d) {
var t,
  n = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var u = arguments[n];
      for (var o in u) Object.prototype.hasOwnProperty.call(u, o) && (t[o] = u[o]);
    }
    return t;
  },
  u = r(d[0]),
  o = (t = u) && t.__esModule ? t : {
    default: t
  };
m.exports = function (t) {
  return o.default.isArray(t) ? o.default.reduce(t, function (t, u) {
    return n({}, t, u);
  }, {}) : t;
};

}
