/*!
 * module 1900
 * deps: [1,58,2,1879,1875]
 */
export default function __module_1900__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = t(r(d[1])),
  n = r(d[2]),
  l = r(d[3]),
  c = r(d[4]),
  h = n.StyleSheet.create((0, o.default)({}, c.screenStyles, {
    userModalHeader: {
      paddingTop: 'ios' === n.Platform.OS ? (0, l.ifIphoneX)(50, 30) : 18
    },
    headerPic: {
      width: 32,
      height: 32,
      borderRadius: 8
    },
    headerMenu: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    headerTitleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginLeft: -c.constants.deviceWidth / 3
    },
    headerTitle: {
      fontSize: 16,
      lineHeight: 20,
      color: c.colors.white,
      marginLeft: 12
    },
    infoContainer: {
      flexDirection: 'row',
      paddingBottom: 32
    },
    iconContainer: {
      flexDirection: 'row',
      padding: 8,
      borderRadius: 8,
      backgroundColor: c.colors.white,
      width: 56
    },
    infoText: {
      color: c.colors.white,
      fontSize: c.constants.normalizedFontSize(16),
      lineHeight: 24
    },
    icon: {
      width: 16,
      height: 16
    },
    footerContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      marginHorizontal: 24
    },
    authorPhoto: {
      width: 32,
      height: 32,
      borderRadius: 8
    },
    userModalMessageContainer: {
      paddingBottom: 8
    }
  }));
e.default = h;
}
