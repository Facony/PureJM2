/*!
 * module 996
 * deps: [1,440,2]
 */
export default function __module_996__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.defaultAOnPress = l, e.default = void 0;
var t = n(r(d[1])),
  u = r(d[2]);
function l(n, l) {
  return t.default.async(function (n) {
    for (;;) switch (n.prev = n.next) {
      case 0:
        return n.next = 2, t.default.awrap(u.Linking.canOpenURL(l));
      case 2:
        if (!n.sent) {
          n.next = 4;
          break;
        }
        return n.abrupt("return", u.Linking.openURL(l));
      case 4:
      case "end":
        return n.stop();
    }
  }, null, null, null, Promise);
}
var s = {
  img: {
    initialDimensions: {
      height: 50,
      width: 50
    },
    enableExperimentalPercentWidth: !1
  },
  a: {
    onPress: l
  },
  ol: {},
  ul: {}
};
e.default = s;
}
