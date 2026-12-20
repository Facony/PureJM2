/*!
 * module 1904
 * deps: [2,1875]
 */
export default function __module_1904__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = r(d[0]),
  t = r(d[1]),
  l = o.StyleSheet.create({
    container: {
      marginTop: 12,
      shadowColor: t.colors.shadowColor,
      shadowOffset: {
        width: 2,
        heght: 2
      },
      shadowRadius: 40,
      shadowOpacity: .08,
      borderWidth: 2,
      borderColor: t.colors.paleGrey,
      width: '100%',
      backgroundColor: t.colors.white,
      borderRadius: 24,
      paddingHorizontal: 20,
      paddingVertical: 16
    },
    labelContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingBottom: 8
    },
    labelTextContainer: {
      backgroundColor: t.colors.paleGrey,
      borderRadius: 16
    },
    labelText: {
      fontSize: 12,
      lineHeight: 16,
      color: t.colors.greyishBrown,
      paddingHorizontal: 8,
      paddingVertical: 4,
      letterSpacing: .8
    },
    mainText: {
      fontSize: 20,
      lineHeight: 24,
      color: t.colors.black,
      paddingTop: 8,
      paddingBottom: 20
    }
  });
e.default = l;
}
