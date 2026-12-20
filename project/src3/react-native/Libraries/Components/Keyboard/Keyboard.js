/*!
 * module 287
 * deps: [8,288,289,142,290,3]
 */
export default function __module_287__(g,r,i,a,m,e,d) {
var n = r(d[0])(r(d[1])),
  t = r(d[2]),
  u = r(d[3]),
  o = r(d[4]),
  s = (r(d[5]), new u(n.default));
s.dismiss = o, s.scheduleLayoutAnimation = function (n) {
  var u = n.duration,
    o = n.easing;
  null != u && 0 !== u && t.configureNext({
    duration: u,
    update: {
      duration: u,
      type: null != o && t.Types[o] || 'keyboard'
    }
  });
}, m.exports = s;

}
