/*!
 * module 2162
 * deps: [2,729,718]
 */
export default function __module_2162__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;
  const windowDimensionsModule = r(d[2]);
  const windowDimensions =
    windowDimensionsModule.default || windowDimensionsModule;

  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
    },
    headerTitle: {
      color: colors.secondary,
      fontSize: 20,
    },
    topSpacer: {
      height: 10,
      backgroundColor: "black",
    },
    scrollViewContainer: {
      backgroundColor: colors.primary,
      paddingBottom: 20,
    },
    filterContainer: {
      width: "100%",
      flexDirection: "row",
      backgroundColor: colors.primary,
      marginLeft: 10,
      marginTop: 10,
    },
    filterPressable: {
      flexDirection: "row",
      alignItems: "center",
    },
    filterText: {
      marginRight: 10,
    },
    radioCircle: {
      backgroundColor: "white",
      height: 20,
      width: 20,
      borderRadius: 20,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 5,
    },
    radioInnerCircle: {
      backgroundColor: "black",
      height: 12,
      width: 12,
      borderRadius: 12,
    },
    searchBarContainer: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
      borderTopWidth: 0,
      borderBottomWidth: 0,
      height: 60,
      justifyContent: "center",
    },
    searchInputContainer: {
      backgroundColor: "white",
      borderRadius: 50,
      height: 40,
    },
    switchButtonsRow: {
      width: "100%",
      flexDirection: "row",
      marginBottom: 4,
    },
    switchButton: {
      flex: 1,
      paddingVertical: 12,
      borderBottomWidth: 3,
    },
    switchText: {
      fontSize: 16,
      fontWeight: "bold",
      textAlign: "center",
    },
    creatorContainer: {
      width: "100%",
      paddingVertical: 10,
      paddingHorizontal: 20,
    },
    authorOverlay: Object.assign(
      {},
      ReactNative.StyleSheet.absoluteFillObject,
      {
        backgroundColor: "rgba(0, 0, 0, 0.6)",
      }
    ),
    authorCard: {
      marginVertical: 4,
      flexDirection: "row",
      alignItems: "center",
    },
    authorAvatar: {
      width: (windowDimensions.window.width / 400) * 120 - 16,
      aspectRatio: 1,
      marginVertical: 8,
      marginHorizontal: 16,
      borderRadius: 8,
    },
    authorInfo: {
      padding: 16,
      flex: 1,
    },
    authorName: {
      color: colors.secondary,
      fontSize: 22,
      fontWeight: "bold",
      marginVertical: 8,
    },
    authorDate: {
      color: colors.primary,
      marginVertical: 8,
    },
    authorBackgroundImage: {
      position: "absolute",
      width: windowDimensions.window.width,
      aspectRatio: 3.3333333333333335,
    },
    workCard: {
      flex: 1,
      margin: 8,
      backgroundColor: "white",
      overflow: "hidden",
    },
    workImage: {
      width: "100%",
      aspectRatio: 1,
    },
    workTitle: {
      padding: 8,
      fontSize: 16,
      fontWeight: "bold",
    },
    workAuthorName: {
      padding: 8,
      fontSize: 14,
      color: colors.secondary,
      textDecorationLine: "underline",
    },
    workPlatformName: {
      top: 8,
      right: 8,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 8,
      position: "absolute",
    },
    workPlatformNameText: {
      color: "white",
    },
    pickerContainer: {
      flexDirection: "row",
    },
    form: {
      flex: 1,
      flexDirection: "row",
      marginHorizontal: 10,
      alignItems: "center",
    },
    label: {
      marginBottom: 5,
      fontWeight: "bold",
    },
    footer: {
      width: "100%",
      alignItems: "center",
    },
    loadMoreButton: {
      padding: 10,
      backgroundColor: colors.secondary,
      borderRadius: 8,
      margin: 10,
    },
    loadMoreText: {
      color: "white",
    },
  });

  e.styles = styles;
}
