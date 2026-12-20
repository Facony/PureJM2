/*!
 * module 2156
 * deps: [1,58,2]
 */
export default function __module_2156__(g,r,i,a,m,e,d) {
var t = r(d[0])(r(d[1])),
  n = r(d[2]).NativeModules.RNUserAgent;
m.exports = (0, t.default)({}, n, {
  getUserAgent: function () {
    return n.userAgent;
  }
});

}
