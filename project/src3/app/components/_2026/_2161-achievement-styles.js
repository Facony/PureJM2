/*!
 * module 2161
 * deps: [2,729,718]
 */
export default function __module_2161__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;
  const DimensionsModule = r(d[2]);
  const Dimensions = DimensionsModule.default || DimensionsModule;
  const ITEM_WIDTH = 0.25 * (Dimensions.window.width - 10);

  const listStyles = ReactNative.StyleSheet.create({
    listBlock: {
      backgroundColor: "white",
      flex: 1,
    },
    listTitle: {
      paddingLeft: 5,
    },
  });

  const styles = ReactNative.StyleSheet.create({
    container: {
      flex: 1,
    },
    sort: {
      marginLeft: "auto",
      marginRight: "auto",
    },
    item: {
      width: ITEM_WIDTH,
      height: 130,
      backgroundColor: "white",
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 1,
      borderStyle: "solid",
      borderColor: "rgb(236, 236, 236)",
    },
    itemUndone: {
      width: ITEM_WIDTH,
      height: 130,
      backgroundColor: "#ECECEC",
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 1,
      borderStyle: "solid",
      borderColor: "rgb(206, 204, 204)",
    },
    item_icon: {
      width: 50,
      height: 50,
    },
    item_text: {
      marginTop: 7,
      fontSize: 14,
      textAlign: "center",
      color: "#777",
    },
    undoneItem_text: {
      marginTop: 7,
      fontSize: 14,
      textAlign: "center",
      color: "#B3B3B3",
    },
    title: {
      fontSize: 15,
      textAlign: "center",
      color: "black",
    },
    activeTitle: {
      fontSize: 15,
      textAlign: "center",
      color: colors.secondary,
    },
    undoneTitle: {
      fontSize: 15,
      textAlign: "center",
      color: "#B3B3B3",
    },
    coinText: {
      fontSize: 14,
      textAlign: "center",
      color: "#777",
    },
    titleTitle: {
      fontWeight: "900",
      flex: 3,
    },
    progressText: {
      fontSize: 14,
      textAlign: "center",
      color: "#777",
      flex: 1,
    },
  });

  e.listStyles = listStyles;
  e.styles = styles;
}
