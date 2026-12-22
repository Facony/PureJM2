/*!
 * module 2212
 * deps: [2,729,718]
 */
export default function __module_2212__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;
  const windowDimensions = r(d[2]).default || r(d[2]);

  // 启动/年龄确认页样式。
  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.tertiary,
      paddingTop: 0,
    },
    mainPhoto: {
      width:
        0.4 * windowDimensions.window.height < windowDimensions.window.width
          ? 0.4 * windowDimensions.window.height
          : windowDimensions.window.width,
      height:
        0.4 * windowDimensions.window.height < windowDimensions.window.width
          ? 0.4 * windowDimensions.window.height
          : windowDimensions.window.width,
    },
    paginationContainer: {
      marginTop: -30,
      marginBottom: -10,
    },
    enterButton: {
      width: 0.8 * windowDimensions.window.width,
    },
    enterButtonText: {
      fontSize: 12,
      textAlign: "center",
      backgroundColor: colors.secondary,
      opacity: 1,
      color: "white",
      padding: 15,
    },
    exchangeLinkContainer: {
      flexDirection: "row",
      justifyContent: "space-evenly",
      marginTop: 30,
      flexWrap: "wrap",
    },
    rowContainer: {
      flexDirection: "row",
      justifyContent: "space-around",
    },
    exchangeLinkText: {
      marginBottom: 10,
      width: "30%",
      backgroundColor: "white",
      paddingVertical: 5,
      borderRadius: 5,
      alignSelf: "center",
    },
    adTag: {
      backgroundColor: colors.secondary,
      padding: 10,
      position: "absolute",
      zIndex: 1,
      opacity: 0.6,
      borderRadius: 50,
    },
    adTagText: {
      color: "white",
      fontSize: 20,
    },
  });

  e.styles = styles;
}
