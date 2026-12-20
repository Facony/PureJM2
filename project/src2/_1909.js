/*!
 * module 1909
 * deps: [1,58,2,1875]
 */
export default function __module_1909__(g,r,i,a,m,e,d) {
var o = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = o(r(d[1])),
  l = r(d[2]),
  n = r(d[3]),
  c = l.StyleSheet.create((0, t.default)({}, n.screenStyles, {
    logo: {
      height: 24,
      width: 142
    },
    tabsWrapper: {
      paddingVertical: 12
    },
    tabTextContainerStyle: {
      backgroundColor: n.colors.transparent,
      borderRadius: 18
    },
    tabTextContainerActiveStyle: {
      backgroundColor: n.colors.darkMint
    },
    tabText: {
      fontSize: 16,
      lineHeight: 20,
      paddingHorizontal: 12,
      paddingVertical: 8,
      color: n.colors.white
    },
    modalStyle: {
      margin: 0
    },
    modalContentContainer: {
      flex: 1,
      backgroundColor: n.colors.white
    },
    homeScreenHeader: {
      backgroundColor: n.colors.primaryGreen
    }
  }));
e.default = c;
}
