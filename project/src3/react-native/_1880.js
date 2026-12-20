/*!
 * module 1880
 * deps: [1,2,1879,1876,1877]
 */
export default function __module_1880__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = r(d[1]),
  o = r(d[2]),
  l = t(r(d[3])),
  f = t(r(d[4])),
  s = n.StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
    },
    content: {
      flex: 1,
      paddingHorizontal: 24,
      alignItems: 'center',
      justifyContent: 'center',
      paddingBottom: 24
    },
    contentText: {
      fontSize: 24,
      lineHeight: 28,
      color: l.default.black,
      alignSelf: 'flex-start',
      letterSpacing: -.2,
      paddingTop: 40,
      paddingBottom: 20
    },
    foreground: {
      flex: 1,
      paddingHorizontal: 24,
      justifyContent: 'flex-end'
    },
    background: {
      width: '100%',
      justifyContent: 'flex-end',
      backgroundColor: l.default.primaryGreen,
      height: '100%'
    },
    headerWrapper: {
      width: '100%',
      paddingHorizontal: 24,
      paddingTop: n.Platform.select({
        ios: (0, o.ifIphoneX)(50, 40),
        android: 55
      }),
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    logo: {
      height: 24,
      width: 142
    },
    message: {
      color: l.default.white,
      fontSize: f.default.getResponsiveFontSize(32),
      lineHeight: 1.2 * f.default.getResponsiveFontSize(32),
      letterSpacing: -1
    },
    messageContainer: {
      paddingTop: 24,
      paddingBottom: 24
    },
    profilePic: {
      width: f.default.responsiveWidth(18),
      height: f.default.responsiveWidth(18),
      borderRadius: f.default.responsiveWidth(4.5)
    },
    foregroundText: {
      color: l.default.white
    }
  });
e.default = s;
}
