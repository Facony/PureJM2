/*!
 * module 1889
 * deps: [2,1875]
 */
export default function __module_1889__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = r(d[0]),
  t = r(d[1]),
  n = o.StyleSheet.create({
    container: {
      marginTop: 12,
      shadowColor: t.colors.shadowColor,
      shadowOffset: {
        width: 2,
        heght: 2
      },
      shadowRadius: 40,
      shadowOpacity: .08,
      width: '100%',
      backgroundColor: t.colors.white,
      borderRadius: 24,
      paddingHorizontal: 20,
      paddingVertical: 16,
      borderWidth: 'android' === o.Platform.OS ? 2 : 0,
      borderColor: t.colors.paleGrey
    },
    labelContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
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
      paddingVertical: 4
    },
    iconContainer: {
      flexDirection: 'row',
      padding: 8,
      borderRadius: 8,
      shadowColor: t.colors.shadowColor,
      shadowOffset: {
        width: 0,
        heght: 2
      },
      shadowRadius: 32,
      shadowOpacity: .016,
      backgroundColor: t.colors.purplishBlue,
      width: 56,
      alignItems: 'center'
    },
    icon: {
      width: 16,
      height: 16
    },
    number: {
      color: t.colors.white,
      paddingLeft: 5,
      fontSize: 16,
      lineHeight: 20
    },
    mainText: {
      fontSize: 24,
      lineHeight: 28,
      color: t.colors.black,
      letterSpacing: -.2,
      paddingTop: 8
    },
    mainTextContainer: {},
    footerContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      paddingTop: 22
    },
    authorPhoto: {
      width: 24,
      height: 24,
      borderRadius: t.constants.isAndroid ? 50 : 8
    },
    authorName: {
      fontSize: 12,
      lineHeight: 16,
      color: t.colors.black,
      paddingLeft: 8
    },
    authorWrapper: {
      flexDirection: 'row'
    },
    authorContainer: {
      paddingRight: 40
    },
    authorBlankContainer: {
      width: '38%'
    },
    iconCardElement: {
      paddingLeft: 8
    }
  });
e.default = n;
}
