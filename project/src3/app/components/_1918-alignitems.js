/*!
 * module 1918
 * deps: [2,729]
 */
export default function __module_1918__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.memberStyle = void 0);
  var o = r(d[0]),
    t = r(d[1]),
    n = o.StyleSheet.create({
      headerPerson: {
        flex: 1,
        flexDirection: "row",
        padding: 15,
        position: "absolute",
        zIndex: 3,
      },
      headerPersonRow: {
        flexDirection: "row",
        alignItems: "center",
        marginLeft: 10,
        marginTop: 5,
      },
      headerPersonRowUsername: {
        color: "white",
        marginLeft: 15,
      },
      headerPersonRowAvatar: {
        width: 40,
        height: 40,
        borderRadius: 40,
      },
      headerInfoContainer: {
        padding: 10,
        top: 90,
      },
      headerInfo: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        minHeight: 60,
        backgroundColor: "#232323",
        borderRadius: 7,
        paddingLeft: 5,
        paddingRight: 5,
      },
      headerInfoItem: {
        alignItems: "center",
        justifyContent: "center",
        padding: 10,
      },
      headerInfoItemTitle: {
        color: t.colors.secondary,
        fontSize: 12,
      },
      headerInfoItemContent: {
        color: "white",
        paddingTop: 5,
        fontSize: 12,
      },
      infoPanel: {
        backgroundColor: "#ececec",
        flex: 1,
        paddingTop: 15,
      },
      infoRow: {
        flexDirection: "row",
        marginBottom: 1,
        backgroundColor: "white",
        paddingLeft: 5,
        paddingRight: 5,
        justifyContent: "space-between",
      },
      infoRowLeft: {
        padding: 10,
        fontSize: 14,
      },
      infoRowRight: {
        padding: 10,
        fontSize: 14,
      },
      infoRowRightButton: {
        marginLeft: 10,
      },
      infoRowRightButtonText: {
        fontSize: 14,
        padding: 10,
        color: t.colors.secondary,
      },
      settingRowRightText: {
        fontSize: 14,
        padding: 10,
        color: "#7F7F7F",
      },
      settingRow: {
        marginBottom: 20,
      },
      logoutRow: {
        backgroundColor: "white",
        justifyContent: "center",
        flexDirection: "row",
      },
      logoutItem: {
        justifyContent: "center",
        alignItems: "stretch",
        alignSelf: "stretch",
        flex: 1,
      },
      logoutText: {
        color: t.colors.secondary,
        textAlign: "center",
        padding: 15,
      },
    });
  e.memberStyle = n;
}
