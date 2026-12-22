/*!
 * module 2056
 * deps: [1,2,718]
 */
export default function __module_2056__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactNative = r(d[1]);
  const windowDimensions = interopDefault(r(d[2]));
  // 章节/阅读列表样式。
  e.chapterStyle = ReactNative.StyleSheet.create({
    container: {
      flex: 1,
      flexDirection: "column",
      backgroundColor: "black",
    },
    listview: {
      height: windowDimensions.default.window.height,
    },
    item: {
      height: 50,
      flexDirection: "column",
    },
    itemContainer: {
      height: 49,
      flexDirection: "row",
      alignItems: "center",
    },
    title: {
      flex: 1,
      marginLeft: 15,
    },
    skipImg: {
      marginRight: 20,
    },
    underline: {
      height: 0.5,
      backgroundColor: "#E6E6E6",
      marginLeft: 10,
      marginRight: 10,
    },
  });
}
