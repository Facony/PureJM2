/*!
 * module 809
 * deps: [1,2,718,729]
 */
export default function __module_809__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.mainStyle = void 0);
  var o = r(d[1]),
    n = t(r(d[2])),
    l = r(d[3]),
    c = o.StyleSheet.create({
      container: {
        flex: 1,
        alignItems: "center",
        backgroundColor: l.colors.primary,
        justifyContent: "center",
      },
      header: {
        width: n.default.window.width,
        backgroundColor: "transparent",
        flexDirection: "row",
        justifyContent: "space-between",
        position: "absolute",
        zIndex: 111,
      },
      headerLogo: {
        alignSelf: "flex-start",
        width: 100,
        height: 45,
        marginLeft: 10,
      },
      headerRight: {
        flexDirection: "row",
        height: 45,
        alignItems: "center",
        marginRight: 10,
        paddingTop: 0,
      },
      headerGift: {
        alignSelf: "flex-start",
      },
      headerSearch: {
        alignSelf: "flex-start",
      },
      shadow: {
        shadowColor: "black",
        shadowOpacity: 2,
        textShadowRadius: 6,
        textShadowOffset: {
          width: 1,
          height: 3,
        },
        elevation: 4,
      },
      contentContainer: {
        marginTop: 0,
        flex: 1,
        backgroundColor: l.colors.primary,
      },
      newest: {
        backgroundColor: "white",
        paddingLeft: 15,
        paddingTop: 10,
        marginTop: 0,
        marginBottom: -10,
      },
      newestTitle: {
        fontSize: 15,
      },
      newestColumn: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
        padding: 6,
        backgroundColor: "white",
        marginVertical: 10,
      },
      mainList: {},
      categoriesList: {
        backgroundColor: l.colors.primary,
      },
      categoriesListContent: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
        padding: 6,
        backgroundColor: "white",
      },
      contentContainerDark: {
        marginTop: 0,
        flex: 1,
        backgroundColor: l.colors.primaryDark,
      },
      newestDark: {
        backgroundColor: l.colors.backgroundDark,
        paddingLeft: 15,
        paddingTop: 10,
        marginTop: 0,
        marginBottom: -10,
      },
      newestTitleDark: {
        fontSize: 15,
        color: "white",
      },
      newestColumnDark: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
        padding: 6,
        backgroundColor: l.colors.backgroundDark,
        marginVertical: 10,
      },
      mainListDark: {
        backgroundColor: l.colors.primaryDark,
      },
      categoriesListDark: {
        backgroundColor: "black",
      },
      categoriesListContentDark: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
        padding: 6,
        backgroundColor: l.colors.backgroundDark,
      },
    });
  e.mainStyle = c;
}
