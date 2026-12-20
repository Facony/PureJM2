/*!
 * module 1915
 * deps: [1,58,2,1875]
 */
export default function __module_1915__(g,r,i,a,m,e,d) {
var o = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = o(r(d[1])),
  n = r(d[2]),
  l = r(d[3]),
  c = n.StyleSheet.create((0, t.default)({}, l.screenStyles, {
    foregroundText: {
      color: l.colors.white,
      paddingHorizontal: 12
    },
    foregroundTitle: {
      height: 36,
      alignSelf: 'flex-start',
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center'
    },
    infoContainer: {
      flexDirection: 'row',
      paddingBottom: 32
    },
    iconContainer: {
      flexDirection: 'row',
      padding: 8,
      borderRadius: 8,
      backgroundColor: l.colors.white,
      width: 56
    },
    icon: {
      width: 16,
      height: 16,
      marginTop: 3
    },
    number: {
      color: l.colors.black,
      paddingLeft: 4,
      fontSize: 16,
      lineHeight: 20
    },
    footerContainer: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      marginHorizontal: 24
    },
    authorPhoto: {
      width: 32,
      height: 32,
      borderRadius: l.constants.isAndroid ? 50 : 8
    },
    authorName: {
      fontSize: 16,
      lineHeight: 20,
      color: l.colors.white,
      paddingLeft: 12
    },
    headerMenu: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    headerTitleContainer: {
      flex: 1
    },
    headerTitle: {
      paddingHorizontal: 12,
      fontSize: 16,
      lineHeight: 20,
      color: l.colors.white
    }
  }));
e.default = c;
}
