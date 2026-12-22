/*!
 * module 809
 * deps: [1,2,718,729]
 */
export default function __module_809__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactNative = r(d[1]);
  const windowDimensions = interopDefault(r(d[2]));
  const colors = r(d[3]).colors;
  // 全局公共样式：容器、头部、内容区及深色模式变体。
  e.mainStyle = ReactNative.StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      backgroundColor: colors.primary,
      justifyContent: "center",
    },
    header: {
      width: windowDimensions.default.window.width,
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
      backgroundColor: colors.primary,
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
      backgroundColor: colors.primary,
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
      backgroundColor: colors.primaryDark,
    },
    newestDark: {
      backgroundColor: colors.backgroundDark,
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
      backgroundColor: colors.backgroundDark,
      marginVertical: 10,
    },
    mainListDark: {
      backgroundColor: colors.primaryDark,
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
      backgroundColor: colors.backgroundDark,
    },
  });
}
