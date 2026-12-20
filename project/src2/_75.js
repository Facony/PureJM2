/*!
 * module 75
 * deps: [12,65,76,69]
 */
export default function __module_75__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  l = r(d[3]),
  u = t({}, o, {
    color: n,
    fontFamily: l.string,
    fontSize: l.number,
    fontStyle: l.oneOf(['normal', 'italic']),
    fontWeight: l.oneOf(['normal', 'bold', '100', '200', '300', '400', '500', '600', '700', '800', '900']),
    fontVariant: l.arrayOf(l.oneOf(['small-caps', 'oldstyle-nums', 'lining-nums', 'tabular-nums', 'proportional-nums'])),
    textShadowOffset: l.shape({
      width: l.number,
      height: l.number
    }),
    textShadowRadius: l.number,
    textShadowColor: n,
    letterSpacing: l.number,
    lineHeight: l.number,
    textAlign: l.oneOf(['auto', 'left', 'right', 'center', 'justify']),
    textAlignVertical: l.oneOf(['auto', 'top', 'bottom', 'center']),
    includeFontPadding: l.bool,
    textDecorationLine: l.oneOf(['none', 'underline', 'line-through', 'underline line-through']),
    textDecorationStyle: l.oneOf(['solid', 'double', 'dotted', 'dashed']),
    textDecorationColor: n,
    textTransform: l.oneOf(['none', 'capitalize', 'uppercase', 'lowercase']),
    writingDirection: l.oneOf(['auto', 'ltr', 'rtl'])
  });
m.exports = u;

}
