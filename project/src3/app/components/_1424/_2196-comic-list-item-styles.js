/*!
 * module 2196
 * deps: [2,729,718]
 */
export default function __module_2196__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;
  const windowDimensions = r(d[2]).default || r(d[2]);

  // 漫画列表条目样式。
  const styles = ReactNative.StyleSheet.create({
    mainContainer: {
      backgroundColor: colors.main,
      width: 150,
      padding: 10,
      alignSelf: "center",
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 4,
      borderColor: "rgba(0, 0, 0, 0.1)",
    },
    confirmButton: {
      backgroundColor: colors.secondary,
      color: colors.secondary,
      paddingLeft: 20,
      paddingRight: 20,
      paddingTop: 5,
      paddingBottom: 5,
      borderRadius: 5,
      borderWidth: 1,
      borderColor: colors.secondary,
      textAlign: "center",
    },
    listitem: {
      width: 0.32 * windowDimensions.window.width,
      height: "auto",
      paddingTop: 5,
      padding: 3,
    },
    item: {
      width: "98%",
      marginTop: 5,
    },
    itemCategory: {
      position: "absolute",
      top: 10,
      right: 10,
      padding: 3,
      backgroundColor: colors.secondary,
      borderRadius: 4,
      zIndex: 99,
    },
    itemCategoryText: {
      color: "white",
      fontSize: 12,
    },
    itemImage: {
      marginTop: 5,
      width: "100%",
      height: 160,
      borderRadius: 5,
    },
    itemContent: {},
    comicName: {
      fontSize: 13,
    },
    author: {
      marginTop: 7,
      marginBottom: 7,
      fontSize: 12,
      color: "#7F7F7F",
    },
    comicNameDark: {
      fontSize: 13,
      color: colors.textPrimaryDark,
    },
  });

  e.styles = styles;
}
