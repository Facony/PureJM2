/*!
 * module 1906
 * deps: [2,1875]
 */
export default function __module_1906__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = r(d[0]),
  n = r(d[1]),
  o = t.StyleSheet.create({
    container: {
      width: n.constants.responsiveWidth(75),
      minHeight: 48,
      borderRadius: 24,
      backgroundColor: n.colors.paleGrey,
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
      marginBottom: 4
    },
    letter: {
      color: n.colors.black
    },
    letterContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 36,
      width: 36,
      borderRadius: 17.5,
      backgroundColor: n.colors.white,
      margin: 6
    },
    textContainer: {
      width: '80%',
      alignContent: 'center',
      justifyContent: 'center',
      paddingLeft: 7,
      paddingVertical: 5
    },
    text: {
      fontSize: 16,
      lineHeight: 24,
      color: n.colors.black
    }
  });
e.default = o;
}
