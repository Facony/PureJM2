/*!
 * module 64
 * deps: [12,65,68,72,73,69]
 */
export default function __module_64__(g,r,i,a,m,e,d) {
var o = r(d[0]),
  t = r(d[1]),
  n = r(d[2]),
  b = r(d[3]),
  u = r(d[4]),
  s = r(d[5]),
  c = o({}, n, b, u, {
    resizeMode: s.oneOf(['center', 'contain', 'cover', 'repeat', 'stretch']),
    backfaceVisibility: s.oneOf(['visible', 'hidden']),
    backgroundColor: t,
    borderColor: t,
    borderWidth: s.number,
    borderRadius: s.number,
    overflow: s.oneOf(['visible', 'hidden']),
    tintColor: t,
    opacity: s.number,
    overlayColor: s.string,
    borderTopLeftRadius: s.number,
    borderTopRightRadius: s.number,
    borderBottomLeftRadius: s.number,
    borderBottomRightRadius: s.number
  });
m.exports = c;

}
