/*!
 * module 2201
 * deps: [2,729]
 */
export default function __module_2201__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;

  // 每日签到日历弹层样式。
  const styles = ReactNative.StyleSheet.create({
    mainContainer: {
      width: "100%",
      height: "100%",
      zIndex: 10,
      backgroundColor: colors.main,
      padding: 20,
      borderRadius: 8,
      overflow: "hidden",
      position: "absolute",
      display: "flex",
    },
    mainContent: {
      flex: 1,
      justifyContent: "center",
    },
    button: {
      padding: 6,
      paddingHorizontal: 35,
      borderRadius: 5,
    },
  });

  e.styles = styles;
}
