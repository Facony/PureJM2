/*!
 * module 1881
 * deps: [1,58,2,1879,1875]
 */
export default function __module_1881__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = t(r(d[1])),
  n = r(d[2]),
  l = r(d[3]),
  f = r(d[4]),
  h = n.StyleSheet.create((0, o.default)({}, f.screenStyles, {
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
      flex: 8,
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 24
    },
    headerTitle: {
      fontSize: 16,
      lineHeight: 20,
      color: f.colors.white,
      marginLeft: 12,
      marginRight: 12
    },
    infoContainer: {
      flexDirection: 'row',
      marginBottom: 16
    },
    iconContainer: {
      flexDirection: 'row',
      padding: 8,
      borderRadius: 8,
      backgroundColor: f.colors.white,
      width: 56
    },
    infoText: {
      flexGrow: 1,
      color: f.colors.white,
      fontSize: f.constants.normalizedFontSize(16),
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
      marginTop: 12,
      paddingBottom: 8
    },
    rightHeaderButton: {
      flex: 1,
      alignItems: 'flex-end'
    },
    leftHeaderButton: {
      flex: 1
    },
    foregroundTitle: {
      flexGrow: 1,
      paddingRight: 12
    }
  }));
e.default = h;
}
